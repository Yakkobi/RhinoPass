// Opens the window where it was last time, at the same size, or centered on the main
// screen the first time. Working this out before the window is made means it shows
// straight away in the right place.

use serde::{Deserialize, Serialize};
use std::ffi::c_void;
use std::path::PathBuf;
use std::sync::Mutex;
use tauri::{
    App, AppHandle, Manager, Monitor, PhysicalPosition, WebviewWindowBuilder, Window, WindowEvent,
};

// Room for the title bar and borders, in the same units as the window size.
const FRAME_WIDTH: f64 = 16.0;
const FRAME_HEIGHT: f64 = 48.0;
// Windows puts an invisible resize border around each side of a window.
const SIDE_BORDER: f64 = 8.0;
const FILE_NAME: &str = "window.json";

// x and y are the window's top left corner in screen pixels, which tell screens with
// different scales apart. Width and height are the inside size in Windows' scaled units,
// so the window keeps its size if the display scale changes.
#[derive(Clone, Copy, Serialize, Deserialize)]
struct Place {
    x: f64,
    y: f64,
    width: f64,
    height: f64,
    maximized: bool,
}

#[link(name = "user32")]
extern "system" {
    fn IsIconic(window: *mut c_void) -> i32;
    fn IsZoomed(window: *mut c_void) -> i32;
}

// Whether the window is minimized and whether it's maximized, asked of Windows itself:
// Tauri's own answer can lag behind while the window is still moving into place.
fn window_state(window: &Window) -> Option<(bool, bool)> {
    let handle = window.hwnd().ok()?.0 as *mut c_void;
    unsafe { Some((IsIconic(handle) != 0, IsZoomed(handle) != 0)) }
}

// The last size and position while the window wasn't maximized or minimized, and
// whether it's maximized now.
static LAST_PLACE: Mutex<Option<Place>> = Mutex::new(None);

// Kept with the rest of RhinoPass's data, which can be moved with WEBVIEW2_USER_DATA_FOLDER.
fn place_file(app: &AppHandle) -> Option<PathBuf> {
    let folder = match std::env::var_os("WEBVIEW2_USER_DATA_FOLDER") {
        Some(folder) if !folder.is_empty() => PathBuf::from(folder),
        _ => app.path().app_local_data_dir().ok()?,
    };
    Some(folder.join(FILE_NAME))
}

fn read_place(app: &AppHandle) -> Option<Place> {
    let text = std::fs::read_to_string(place_file(app)?).ok()?;
    let place: Place = serde_json::from_str(&text).ok()?;
    let numbers = [place.x, place.y, place.width, place.height];
    numbers.iter().all(|n| n.is_finite()).then_some(place)
}

// A screen's space without the taskbar: left, top, width, height.
fn free_space(monitor: &Monitor) -> (f64, f64, f64, f64) {
    let scale = monitor.scale_factor();
    let area = monitor.work_area();
    (
        f64::from(area.position.x) / scale,
        f64::from(area.position.y) / scale,
        f64::from(area.size.width) / scale,
        f64::from(area.size.height) / scale,
    )
}

// Keeps a number between two others, even if they're the wrong way round.
fn keep_between(value: f64, low: f64, high: f64) -> f64 {
    value.min(high).max(low)
}

pub fn open(app: &App) -> tauri::Result<()> {
    let Some(config) = app.config().app.windows.first().cloned() else {
        return Ok(());
    };
    let min_width = config.min_width.unwrap_or(0.0);
    let min_height = config.min_height.unwrap_or(0.0);
    // The browser arguments in tauri.conf.json stop WebView2 from contacting Microsoft for its
    // own settings, and from looking up any address at all.
    let mut window = WebviewWindowBuilder::from_config(app, &config)?;

    // The saved place, if the screen its title bar was on is still connected.
    let saved = read_place(app.handle()).and_then(|place| {
        let screen = app.available_monitors().ok()?.into_iter().find(|monitor| {
            let scale = monitor.scale_factor();
            let area = monitor.work_area();
            let (left, top) = (f64::from(area.position.x), f64::from(area.position.y));
            let right = left + f64::from(area.size.width);
            let bottom = top + f64::from(area.size.height);
            let (x, y) = (place.x + place.width * scale / 2.0, place.y + 16.0 * scale);
            x >= left && x < right && y >= top && y < bottom
        })?;
        Some((place, screen))
    });

    let mut exact_place = None;
    if let Some((place, screen)) = saved {
        let scale = screen.scale_factor();
        let (left, top, room_width, room_height) = free_space(&screen);
        let width = keep_between(place.width, min_width, room_width - FRAME_WIDTH);
        let height = keep_between(place.height, min_height, room_height - FRAME_HEIGHT);
        let x = keep_between(
            place.x / scale,
            left - SIDE_BORDER,
            left + room_width - width - SIDE_BORDER,
        );
        let y = keep_between(place.y / scale, top, top + room_height - height - FRAME_HEIGHT);
        window = window
            .inner_size(width, height)
            .position(x, y)
            .maximized(place.maximized);
        if !place.maximized {
            exact_place = Some(PhysicalPosition::new(
                (x * scale).round() as i32,
                (y * scale).round() as i32,
            ));
        }
    } else if let Some(screen) = app.primary_monitor()? {
        let (left, top, room_width, room_height) = free_space(&screen);
        let room_width = room_width - FRAME_WIDTH;
        let room_height = room_height - FRAME_HEIGHT;
        let width = config.width.min(room_width).max(min_width);
        let height = config.height.min(room_height).max(min_height);
        let x = left + ((room_width - width) / 2.0).max(0.0);
        let y = top + ((room_height - height) / 2.0).max(0.0);
        window = window.inner_size(width, height).position(x, y);
    } else {
        window = window.center();
    }
    let window = window.build()?;
    // Tauri works out which screen a position is on by itself, and with screens at
    // different scales it can choose another one. If so, put the window back exactly.
    if let Some(place) = exact_place {
        let moved = window
            .outer_position()
            .is_ok_and(|now| (now.x - place.x).abs() > 2 || (now.y - place.y).abs() > 2);
        if moved {
            let _ = window.set_position(place);
        }
    }
    Ok(())
}

// Follows the window's size and position, and saves them when it closes.
pub fn track(window: &Window, event: &WindowEvent) {
    match event {
        WindowEvent::Moved(_) | WindowEvent::Resized(_) => remember(window),
        WindowEvent::CloseRequested { .. } => save(window),
        _ => {}
    }
}

fn remember(window: &Window) {
    let Some((minimized, maximized)) = window_state(window) else {
        return;
    };
    if minimized {
        return;
    }
    if maximized {
        if let Some(place) = LAST_PLACE.lock().unwrap_or_else(|error| error.into_inner()).as_mut() {
            place.maximized = true;
        }
        return;
    }
    let (Ok(scale), Ok(position), Ok(size)) =
        (window.scale_factor(), window.outer_position(), window.inner_size())
    else {
        return;
    };
    let size = size.to_logical::<f64>(scale);
    if size.width < 1.0 || size.height < 1.0 {
        return;
    }
    let place = Place {
        x: f64::from(position.x),
        y: f64::from(position.y),
        width: size.width,
        height: size.height,
        maximized: false,
    };
    *LAST_PLACE.lock().unwrap_or_else(|error| error.into_inner()) = Some(place);
}

fn save(window: &Window) {
    remember(window);
    let last = *LAST_PLACE.lock().unwrap_or_else(|error| error.into_inner());
    let Some(place) = last else {
        return;
    };
    let Some(file) = place_file(window.app_handle()) else {
        return;
    };
    if let Some(folder) = file.parent() {
        let _ = std::fs::create_dir_all(folder);
    }
    if let Ok(text) = serde_json::to_string(&place) {
        let _ = std::fs::write(file, text);
    }
}
