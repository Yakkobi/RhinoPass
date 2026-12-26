# Changelog

## 1.1.1 (December 26, 2026)

### Privacy

- RhinoPass now makes **no connections at all**. Before, the Microsoft browser engine it runs on asked Microsoft for its
  own settings when the app opened. Your passwords were never part of that.

### Words and numbers

- Removed **19 default words** that could turn into something offensive next to another word or when read out loud. Word
  lists you've changed stay as they are.
- New temporary passwords skip a few numbers that can be offensive, such as 69. You can still type any number you like
  into a password.

### Fixed

- **Clear a copied password after** works even if another program is using the clipboard at that moment. Before, the
  password could stay on the clipboard.
- **Edit Word List** fits in the window at every zoom level, and a long section name no longer covers the words next to it.
- <kbd>F5</kbd> and <kbd>Ctrl</kbd> <kbd>R</kbd> no longer replace the passwords on screen, and <kbd>F3</kbd> no longer
  stops you from typing.
- Shortcuts follow the letters printed on your keyboard, so <kbd>Ctrl</kbd> <kbd>Z</kbd> also works on German, French and
  other keyboards.

## 1.1.0 (December 22, 2026)

### Word lists

- **Make your own sections** in Edit Word List, such as "Other", and fill them with your own words.
- **Put the sections in any order** by dragging them or with the arrows. Words in a password follow that order.
- **Turn a section on or off** at any time without losing its words.
- A line at the top shows what your passwords are made of, with an example.
- Exported files include your sections, their order and which are on. RhinoPass 1.0 can still read the four original
  lists in them.

Passwords stay the same as before until you change something here.

## 1.0.0 (December 22, 2026)

First full release. RhinoPass is now a Windows desktop app.

### Passwords

- **Temporary passwords** with one to five words and a few numbers, such as `BlueTiger42`. Choose the capital letters,
  the numbers at the end or the current year, a character between words, a symbol at the end, and swaps such as one or
  every A for @.
- **Secure passwords** up to 64 characters, with at least one of every type you leave on. Choose exactly which symbols
  to use, skip look-alike characters, or make it start with a letter.
- Make 1, 5 or 10 passwords at once.
- **Click into a password to type in it.** It has its own undo, and the strength label follows your changes.
- **Previous** and <kbd>Ctrl</kbd> <kbd>Z</kbd> bring back a password you replaced by mistake.
- **Large view** shows a password big, with every character numbered.
- **Phonetic spelling assistance** spells a password out, such as "Capital Bravo - Seven - Hash".

### Word lists

- **Edit Word List** to add or remove words in the four lists (colors, adjectives, animals and other nouns).
- Export your word lists to a file and import them on another computer.
- Restore the default words whenever you want.

### Settings

- Copied passwords stay out of Windows clipboard history, and can be cleared from the clipboard after a set time.
- Zoom from 70% to 150%.
- Reset all settings in one click.
- An About section with the version and a link to this page.

### The app

- One small installer that doesn't need administrator rights, and a portable version that runs without installing.
- Opens in a fraction of a second and works with no internet connection.
- Remembers your options, your word lists and where its window was.
- Opening it again brings the open window forward instead of starting a second copy.
- Works with screen readers: new passwords and copying are read out loud, and every button says what it does.
