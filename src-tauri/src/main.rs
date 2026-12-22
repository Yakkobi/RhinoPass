// Stops Windows from opening a console window next to the app.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod clipboard;
mod window_place;

use std::path::{Path, PathBuf};
use tauri::{Manager, RunEvent, WebviewWindow};
use tauri_plugin_dialog::DialogExt;

const WORDS_FILE_NAME: &str = "RhinoPass words";
const LARGEST_IMPORT: u64 = 1_000_000;

#[tauri::command]
fn copy_text(text: String, keep_private: bool, clear_after: u64) -> Result<(), String> {
    clipboard::copy(&text, keep_private, clear_after)
}

#[tauri::command]
fn documents_folder(app: tauri::AppHandle) -> String {
    app.path()
        .document_dir()
        .or_else(|_| app.path().home_dir())
        .map(|path| path.display().to_string())
        .unwrap_or_default()
}

#[tauri::command]
async fn pick_folder(window: WebviewWindow, current: String) -> Result<Option<String>, String> {
    let mut dialog = window.dialog().file().set_parent(&window);
    if Path::new(&current).is_dir() {
        dialog = dialog.set_directory(&current);
    }
    let Some(folder) = dialog.blocking_pick_folder() else {
        return Ok(None);
    };
    match folder.into_path() {
        Ok(path) if path.is_dir() => Ok(Some(path.display().to_string())),
        _ => Err("That isn't a folder RhinoPass can save in. Pick a folder on a drive.".into()),
    }
}

#[tauri::command]
async fn export_words(
    window: WebviewWindow,
    contents: String,
    folder: String,
    ask: bool,
) -> Result<Option<String>, String> {
    let folder = PathBuf::from(folder);
    let path = if ask {
        let mut dialog = window
            .dialog()
            .file()
            .set_parent(&window)
            .set_file_name(format!("{WORDS_FILE_NAME}.json"))
            .add_filter("RhinoPass word lists", &["json"]);
        if folder.is_dir() {
            dialog = dialog.set_directory(&folder);
        }
        match dialog.blocking_save_file() {
            Some(file) => file.into_path().map_err(|e| e.to_string())?,
            None => return Ok(None),
        }
    } else {
        if !folder.is_dir() {
            return Err(format!("The export folder can't be found: {}", folder.display()));
        }
        unused_file_name(&folder)
    };
    std::fs::write(&path, contents).map_err(|e| format!("Couldn't save the file: {e}"))?;
    Ok(Some(path.display().to_string()))
}

//Picks "RhinoPass words.json", or "RhinoPass words (2).json" and so on if that is taken.
fn unused_file_name(folder: &Path) -> PathBuf {
    let mut path = folder.join(format!("{WORDS_FILE_NAME}.json"));
    let mut number = 2;
    while path.exists() {
        path = folder.join(format!("{WORDS_FILE_NAME} ({number}).json"));
        number += 1;
    }
    path
}

#[tauri::command]
async fn import_words(window: WebviewWindow, folder: String) -> Result<Option<String>, String> {
    let mut dialog = window
        .dialog()
        .file()
        .set_parent(&window)
        .add_filter("RhinoPass word lists", &["json"]);
    if Path::new(&folder).is_dir() {
        dialog = dialog.set_directory(&folder);
    }
    let Some(file) = dialog.blocking_pick_file() else {
        return Ok(None);
    };
    let path = file.into_path().map_err(|e| e.to_string())?;
    let size = std::fs::metadata(&path).map_err(|e| format!("Couldn't open the file: {e}"))?.len();
    if size > LARGEST_IMPORT {
        return Err("That file is too big to be a word list.".into());
    }
    let bytes = std::fs::read(&path).map_err(|e| format!("Couldn't open the file: {e}"))?;
    let contents = decode_text(&bytes).ok_or("That file isn't a RhinoPass word list.")?;
    Ok(Some(contents))
}

//Reads text saved as UTF-8 or UTF-16, with or without a byte order mark.
fn decode_text(bytes: &[u8]) -> Option<String> {
    match bytes {
        [0xEF, 0xBB, 0xBF, rest @ ..] => String::from_utf8(rest.to_vec()).ok(),
        [0xFF, 0xFE, rest @ ..] => decode_utf16(rest, u16::from_le_bytes),
        [0xFE, 0xFF, rest @ ..] => decode_utf16(rest, u16::from_be_bytes),
        _ => String::from_utf8(bytes.to_vec()).ok(),
    }
}

fn decode_utf16(bytes: &[u8], read: fn([u8; 2]) -> u16) -> Option<String> {
    if bytes.len() % 2 != 0 {
        return None;
    }
    let units: Vec<u16> = bytes.chunks_exact(2).map(|pair| read([pair[0], pair[1]])).collect();
    String::from_utf16(&units).ok()
}

const PROJECT_PAGE: &str = "https://github.com/Yakkobi/RhinoPass";

#[tauri::command]
fn app_version(app: tauri::AppHandle) -> String {
    app.package_info().version.to_string()
}

// Opens RhinoPass's GitHub page in the default browser. Uses the full path to rundll32, so
// a file with the same name next to RhinoPass can't run in its place.
#[tauri::command]
fn open_project_page() -> Result<(), String> {
    let windows_folder = std::env::var_os("SystemRoot").unwrap_or_else(|| "C:\\Windows".into());
    let rundll32 = Path::new(&windows_folder).join("System32").join("rundll32.exe");
    std::process::Command::new(rundll32)
        .args(["url.dll,FileProtocolHandler", PROJECT_PAGE])
        .spawn()
        .map(|_| ())
        .map_err(|e| format!("Couldn't open the page: {e}"))
}

// The portable version keeps its settings in a "RhinoPass data" folder next to it, so it
// can run from a USB drive. If that folder can't be written to, the usual place is used.
#[cfg(feature = "portable")]
fn use_folder_next_to_app() {
    if std::env::var_os("WEBVIEW2_USER_DATA_FOLDER").is_some() {
        return;
    }
    let Some(folder) = std::env::current_exe()
        .ok()
        .and_then(|exe| Some(exe.parent()?.join("RhinoPass data")))
    else {
        return;
    };
    let test_file = folder.join("write-test");
    let writable = std::fs::create_dir_all(&folder).is_ok() && std::fs::write(&test_file, b"").is_ok();
    let _ = std::fs::remove_file(&test_file);
    if writable {
        std::env::set_var("WEBVIEW2_USER_DATA_FOLDER", &folder);
    }
}

fn main() {
    #[cfg(feature = "portable")]
    use_folder_next_to_app();
    tauri::Builder::default()
        // Opening RhinoPass again brings the open window forward instead of a second copy.
        .plugin(tauri_plugin_single_instance::init(|app, _, _| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.unminimize();
                let _ = window.show();
                let _ = window.set_focus();
            }
        }))
        .setup(|app| Ok(window_place::open(app)?))
        .on_window_event(window_place::track)
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            copy_text,
            documents_folder,
            pick_folder,
            export_words,
            import_words,
            app_version,
            open_project_page
        ])
        .build(tauri::generate_context!())
        .expect("RhinoPass could not start")
        .run(|_, event| {
            // Clears a copied password that is still waiting to be cleared.
            if let RunEvent::Exit = event {
                clipboard::clear_now();
            }
        });
}
