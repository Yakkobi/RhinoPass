# RhinoPass

A password generator for IT and helpdesk technicians. Open it, press **Copy**, done.

**[Download RhinoPass for Windows](https://github.com/Yakkobi/RhinoPass/releases/latest/download/RhinoPass-Setup.exe)** (1.5 MB), or get the [portable version](#portable-version). Questions? See the [FAQ](FAQ.md).

- **Temporary password:** one to five words (two to start with) and a few numbers, such as `BlueTiger42`. Easy to read out over the phone. Use it once, then have it changed.
- **Secure password:** random characters, up to 64 long. It includes at least one of every type you leave on, so it fits most company password rules.

<br>

<p align="center">
  <img src="media/main.png" width="774" alt="RhinoPass showing a temporary and a secure password">
</p>

<br>

## Why RhinoPass?

Most password generators are built for people making a password for themselves. RhinoPass is built for people who hand passwords to someone else all day.

- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/made-for-phone-calls-light.png"><img src="media/why/made-for-phone-calls.png" height="24" align="absmiddle" alt="Made for phone calls"></picture>: Temporary passwords use short, everyday words, so there's no spelling out `x7#Qz` one character at a time. When you do need to, **Phonetic spelling assistance** spells it out for you: "Capital Bravo - Seven - Hash".
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/private-by-design-light.png"><img src="media/why/private-by-design.png" height="24" align="absmiddle" alt="Private by design"></picture>: Passwords are made on your own computer, by a generator that's **blocked from connecting to anything**, and they're never saved. A website can change, add trackers or get hacked between visits.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/clipboard-safe-light.png"><img src="media/why/clipboard-safe.png" height="24" align="absmiddle" alt="Clipboard-safe"></picture>: Copied passwords stay out of **Win+V** and the cloud clipboard, which a web page can't do. RhinoPass can also clear the clipboard for you after a set time.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/fully-customizable-light.png"><img src="media/why/fully-customizable.png" height="24" align="absmiddle" alt="Fully customizable"></picture>: Every word it can use is yours to change. Add or remove words, **make your own sections**, put them in the order you like and switch any of them on or off. Share it all with your team as a file, and restore the defaults whenever you want.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/fits-picky-rules-light.png"><img src="media/why/fits-picky-rules.png" height="24" align="absmiddle" alt="Fits picky rules"></picture>: Choose exactly which symbols to use, skip look-alike characters such as I, l and 1, or make the password start with a letter. If a rule still isn't met, click into the password and type the fix.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/works-offline-light.png"><img src="media/why/works-offline.png" height="24" align="absmiddle" alt="Works offline"></picture>: A generator website needs a connection just to load. RhinoPass needs **no internet at all**, which is handy when the network is the thing you're fixing.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/blazingly-fast-light.png"><img src="media/why/blazingly-fast.png" height="24" align="absmiddle" alt="Blazingly fast"></picture>: RhinoPass opens from the Start menu in a fraction of a second, with a password of each kind ready to copy. Its core is written in [Rust](https://www.rust-lang.org), a **low-level language** that turns into machine code, like C.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/featherweight-light.png"><img src="media/why/featherweight.png" height="24" align="absmiddle" alt="Featherweight"></picture>: The download is **1.5 MB** and it takes up less than 4 MB once installed. **0% processor use** when it's idle, and nothing keeps running after you close it.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/easy-to-install-light.png"><img src="media/why/easy-to-install.png" height="24" align="absmiddle" alt="Easy to install"></picture>: One small setup file, a few clicks and **no administrator rights**. Or don't install it, and carry the portable version on a USB drive.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/cryptographically-secure-light.png"><img src="media/why/cryptographically-secure.png" height="24" align="absmiddle" alt="Cryptographically secure"></picture>: Passwords come from a random number generator **made for security**, never from something predictable like the time. A label shows how strong a secure password is as you change it. You can still make one that's a single character long, because why not.
- <picture><source media="(prefers-color-scheme: light)" srcset="media/why/zero-bloat-light.png"><img src="media/why/zero-bloat.png" height="24" align="absmiddle" alt="Zero bloat"></picture>: It only makes passwords. No account, no ads, no vault and no upgrade button.

| | RhinoPass | Generator websites | Password managers |
|---|:---:|:---:|:---:|
| Easy to say out loud | Yes | Some | Often |
| Both kinds on one screen | Yes | Rarely | Rarely |
| Choose every word it uses | Yes | Rarely | Rarely |
| Works offline | Yes | No | Usually |
| Keeps copied passwords out of Win+V | Yes | No | Some |
| Needs an account | No | No | Usually |
| Can&nbsp;contain&nbsp;ads&nbsp;or&nbsp;trackers | No | Sometimes | Rarely |
| Stores your passwords | No | It shouldn't | Yes |

If you need somewhere to keep passwords, use a password manager. RhinoPass works well next to one.

<br>

## Screenshots

<h3 align="center">Phonetic spelling</h3>
<p align="center">Spells a password out so you can read it over the phone. <b>Large view</b> numbers every character too.</p>
<p align="center">
  <img src="media/phonetic.gif" width="774" alt="Turning on phonetic spelling, then opening Large view with every character numbered and spelled out">
</p>

<br>

<h3 align="center">Edit Word List</h3>
<p align="center">Add the words you like and remove the ones you don't.</p>
<p align="center">
  <img src="media/word-list.gif" width="774" alt="Adding the word Meerkat to the animals and removing Goose">
</p>

<br>

<h3 align="center">Your own sections</h3>
<p align="center">Make a section, fill it with your words, and drag it to where you want it. Switch off the ones you don't need.</p>
<p align="center">
  <img src="media/sections.gif" width="774" alt="Making a section called Other, turning off the other sections except Colors, and dragging Other above Colors">
</p>

<br>

<h3 align="center">Copy, replace and edit</h3>
<p align="center">Copy a password, make a new one, bring back an earlier one, or click into it and type a fix.</p>
<p align="center">
  <img src="media/basics.gif" width="774" alt="Pressing Copy, New password and Previous, then typing a fix into a secure password">
</p>

<br>

<h3 align="center">Options</h3>
<p align="center">Change an option and the password changes with it. <b>More options</b> has even more to adjust.</p>
<p align="center">
  <img src="media/options.gif" width="774" alt="Changing the number of words, the length and the symbols">
</p>

<br>

<h3 align="center">Settings</h3>
<p align="center">Clipboard privacy, zoom, keyboard shortcuts, sharing word lists and starting over.</p>
<p align="center">
  <img src="media/settings.png" width="774" alt="The Settings screen">
</p>

<br>

## Install

RhinoPass runs on Windows 10 and 11.

1. Download [RhinoPass-Setup.exe](https://github.com/Yakkobi/RhinoPass/releases/latest/download/RhinoPass-Setup.exe).
2. Open it and follow the steps. You don't need administrator rights.
3. RhinoPass opens when setup finishes. After that, find it in the Start menu.

Windows may say "Windows protected your PC", because the app is new and isn't signed. Choose **More info**, then **Run anyway**.

To remove it, open **Settings > Apps > Installed apps** and uninstall RhinoPass.

### Portable version

Don't want to install anything? Download [RhinoPass-Portable.exe](https://github.com/Yakkobi/RhinoPass/releases/latest/download/RhinoPass-Portable.exe) and open it from any folder or a USB drive. It keeps its settings in a **RhinoPass data** folder next to it. To remove it, delete both.

The portable version needs Microsoft Edge WebView2, which comes with Windows 11 and up-to-date Windows 10. If it's missing, RhinoPass tells you. Use the setup file instead, which adds WebView2 for you.

<br>

## Keyboard shortcuts

| Keys | What they do |
|---|---|
| <kbd>Ctrl</kbd> <kbd>1</kbd> | Copy the temporary password |
| <kbd>Ctrl</kbd> <kbd>2</kbd> | Copy the secure password |
| <kbd>Ctrl</kbd> <kbd>N</kbd> | New passwords |
| <kbd>Ctrl</kbd> <kbd>Z</kbd> | Bring back the previous passwords (when you're not typing in one) |
| <kbd>Ctrl</kbd> <kbd>E</kbd> | Edit Word List |
| <kbd>Ctrl</kbd> <kbd>,</kbd> | Open or close Settings |
| <kbd>Ctrl</kbd> <kbd>+</kbd> and <kbd>Ctrl</kbd> <kbd>-</kbd> | Zoom in or out (or hold Ctrl and turn the mouse wheel) |
| <kbd>Ctrl</kbd> <kbd>0</kbd> | Normal size |
| <kbd>Esc</kbd> | Go back |

<br>

## Your data

RhinoPass never saves passwords. It only remembers your options, your word lists and where its window was. The installed version keeps them in `%LOCALAPPDATA%\io.github.yakkobi.rhinopass`, and the portable version keeps them in its **RhinoPass data** folder. Nothing is sent anywhere, and there are no accounts, ads, trackers or update checks.

<br>

## Known issues

- Windows warns you the first time, because RhinoPass isn't signed.
- The portable version needs WebView2, which up-to-date Windows already has.
- The installed and portable versions can't be open at the same time.

See [KNOWN_ISSUES.md](KNOWN_ISSUES.md) for the full list and how to report a problem.

<br>

## More

- [FAQ](FAQ.md)
- [Changelog](CHANGELOG.md)
- [Credits](CREDITS.md)

<br>

## License

Copyright 2026 Yakkobi. All rights reserved.

You're welcome to download RhinoPass and use it for free, at home or at work, and to share the unchanged app with others. The source code is here so you can see what the app does. You may not copy, change or share the code, sell the app, or publish your own version of it without permission. See [LICENSE](LICENSE).
