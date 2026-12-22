// Copies passwords, and can keep them out of clipboard history and clear them later.

#[cfg(windows)]
mod windows {
    use clipboard_win::{raw, Clipboard};
    use std::sync::Mutex;
    use std::time::Duration;

    // The clipboard's change number right after RhinoPass copied a password that should
    // be cleared later. If the number changes, something else was copied since then.
    static WAITING_TO_CLEAR: Mutex<Option<u32>> = Mutex::new(None);

    fn change_number() -> u32 {
        raw::seq_num().map_or(0, |number| number.get())
    }

    pub fn copy(text: &str, keep_private: bool, clear_after: u64) -> Result<(), String> {
        {
            let _open = Clipboard::new_attempts(10).map_err(|e| e.to_string())?;
            raw::set_string(text).map_err(|e| e.to_string())?;
            if keep_private {
                if let Err(error) = mark_private() {
                    // Don't leave the password on the clipboard without the protection.
                    let _ = raw::empty();
                    return Err(error);
                }
            }
        }

        let copied = change_number();
        *WAITING_TO_CLEAR.lock().unwrap() = (clear_after > 0).then_some(copied);
        if clear_after > 0 {
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_secs(clear_after));
                let mut waiting = WAITING_TO_CLEAR.lock().unwrap();
                if *waiting == Some(copied) {
                    clear_if_unchanged(copied);
                    *waiting = None;
                }
            });
        }
        Ok(())
    }

    // Formats that tell Windows to leave the copy out of clipboard history and cloud
    // sync, and tell clipboard tools to ignore it.
    fn mark_private() -> Result<(), String> {
        for (name, value) in [
            ("ExcludeClipboardContentFromMonitorProcessing", 0u32),
            ("CanIncludeInClipboardHistory", 0),
            ("CanUploadToCloudClipboard", 0),
        ] {
            let format = raw::register_format(name).ok_or("Couldn't set up clipboard privacy")?;
            raw::set_without_clear(format.get(), &value.to_le_bytes()).map_err(|e| e.to_string())?;
        }
        Ok(())
    }

    fn clear_if_unchanged(copied: u32) {
        if change_number() == copied {
            if let Ok(_open) = Clipboard::new_attempts(10) {
                let _ = raw::empty();
            }
        }
    }

    pub fn clear_now() {
        if let Some(copied) = WAITING_TO_CLEAR.lock().unwrap().take() {
            clear_if_unchanged(copied);
        }
    }
}

#[cfg(windows)]
pub use windows::{clear_now, copy};

#[cfg(not(windows))]
pub fn copy(_text: &str, _keep_private: bool, _clear_after: u64) -> Result<(), String> {
    Err("Copying is only set up for Windows.".into())
}

#[cfg(not(windows))]
pub fn clear_now() {}
