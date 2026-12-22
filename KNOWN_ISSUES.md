# Known issues

- **Windows warning on first open:** the app isn't signed, so Windows shows "Windows protected your PC" the first
  time. Choose **More info**, then **Run anyway**.
- **The portable version needs WebView2:** it comes with Windows 11 and up-to-date Windows 10. On a computer without
  it the portable version says what's missing and closes. Use the setup file there, which adds WebView2 for you.
- **"Failed to install WebView2" during setup:** Windows can be adding WebView2 by itself at the same moment. Run the
  setup file again and it carries on.
- **Installed and portable together:** only one of them can be open at a time. Opening the second one brings the
  first to the front.

Found something else? Please [open an issue](https://github.com/Yakkobi/RhinoPass/issues). Say what you did, what
happened, and which version of Windows you use.
