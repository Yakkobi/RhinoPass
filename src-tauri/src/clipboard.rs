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
        // Held until the end, so a timer that runs out in the middle waits for its turn.
        let mut waiting = WAITING_TO_CLEAR.lock().unwrap();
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
        *waiting = (clear_after > 0).then_some(copied);
        if clear_after > 0 {
            std::thread::spawn(move || {
                std::thread::sleep(Duration::from_secs(clear_after));
                // Tries again if another program is using the clipboard right now.
                while !clear_if_waiting(copied) {
                    std::thread::sleep(Duration::from_millis(250));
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

    // Clears a copied password when its time is up, unless a newer one took its place.
    // Returns false if it has to be tried again.
    fn clear_if_waiting(copied: u32) -> bool {
        let mut waiting = WAITING_TO_CLEAR.lock().unwrap();
        if *waiting == Some(copied) {
            if !clear_if_unchanged(copied) {
                return false;
            }
            *waiting = None;
        }
        true
    }

    // Opens the clipboard before checking it, so nothing else can be copied in between.
    // Returns false if another program is using the clipboard.
    fn clear_if_unchanged(copied: u32) -> bool {
        let Ok(_open) = Clipboard::new_attempts(10) else {
            return change_number() != copied;
        };
        change_number() != copied || raw::empty().is_ok()
    }

    pub fn clear_now() {
        if let Some(copied) = WAITING_TO_CLEAR.lock().unwrap().take() {
            // RhinoPass is closing, so it can only try for a moment.
            let _ = (0..10).any(|_| clear_if_unchanged(copied));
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
