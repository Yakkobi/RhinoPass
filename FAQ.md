# FAQ

## Does RhinoPass save or send my passwords?

No. Passwords are made inside the app and are only kept in memory while it's open, so **Previous** can bring one
back. The part that makes them is blocked from connecting to anything. RhinoPass only saves your options, your word
lists and where its window was.

## How random are the passwords?

Every random choice comes from the cryptographic random number generator in Microsoft Edge WebView2, the web
engine the app runs on (`crypto.getRandomValues`). It never uses a predictable source such as the time.

## How strong is a temporary password?

Not very, on purpose. With the default settings there are about 1.8 million possible temporary passwords, so they're
meant for one sign-in followed by a password change. Each extra word makes it much stronger: three words and two
numbers give about 43 million. For an account that stays, use a secure password: 12 characters with every type on
is already strong.

## Windows says "Windows protected your PC". Is that safe?

Windows shows that for new apps that aren't signed with a paid certificate. Choose **More info**, then **Run anyway**.
You only have to do it once.

## Do I need administrator rights?

No. RhinoPass installs just for your user account, which helps on locked-down work computers.

## Should I use the installer or the portable version?

They're the same app. The installer adds RhinoPass to the Start menu and Installed apps. The portable version is a
single file you can run from any folder or a USB drive, and it keeps its settings in a **RhinoPass data** folder
next to it.

## Why can't I open RhinoPass twice?

Opening it again brings the window that's already open to the front. That includes the installed and portable
versions, which count as the same app.

## Can I use my own words?

Yes. Open **Edit Word List** to add or remove words, or press **Add a section** to make a list of your own. Words can
be 2 to 15 letters, A to Z.

To use the same words on every computer in your team, use **Export word lists** in Settings, then **Import word
lists** on the other computers.

## Can I choose which words come first?

Yes. In **Edit Word List**, drag a section by its dots, or use its arrows. Words appear in the same order as the
sections, and a switch turns a section off without deleting its words. For example, with only **Other** and **Colors** on,
in that order, you get passwords like `PizzaBlue42`.

- With more sections than words, the first sections share a place, so each password uses one of them.
- With fewer sections than words, the first section is used more than once.
- With one word, it comes from the last section.
- **Animals** and **Nouns** share a place while they're next to each other, so a password ends with one of them.

The line at the top of **Edit Word List** always shows what you'll get, with an example.

## Why doesn't a copied password show up in clipboard history (Win+V)?

RhinoPass keeps copied passwords out of clipboard history and the cloud clipboard. To change that, turn off
**Keep copied passwords out of clipboard history** in Settings.

## A password I copied disappeared from the clipboard. Why?

**Clear a copied password after** in Settings is set to a time. RhinoPass only clears its own password, never
something you copied afterwards.

## How do I put everything back to how it started?

In Settings, under **Start over**, use **Reset all settings** for the options and **Restore the default word lists**
for the words. Restoring also deletes sections you made yourself.

## Does it need the internet?

No. It works fully offline.

## Does it work on Mac or Linux?

Not at the moment. RhinoPass is made for Windows 10 and 11.

## How do I update it?

Download the new setup file and open it. Your options and word lists stay as they are.

## How do I remove it completely?

Open **Settings > Apps > Installed apps** and uninstall RhinoPass. To delete your options and word lists too, tick
**Delete the application data** in the uninstaller. For the portable version, delete the file and its
**RhinoPass data** folder.
