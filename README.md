# Guitar tuner

A guitar tuner that runs in the browser, installs like an app and works offline. Pluck a string and turn the peg until the whole page changes from red to green.

- Finds the string by itself, or tap a peg to lock one
- Nine tunings (standard, drop D, DADGAD, open G and more) plus a chromatic mode
- Plays reference notes for tuning by ear
- Adjustable A4 reference, 430 to 450 Hz
- No accounts, ads or tracking. Sound is measured on the device and never recorded or sent anywhere

## Install it on your phone

**iPhone and iPad**

1. Open the tuner's link in Safari.
2. Tap Share, then **Add to Home Screen**.
3. Open it once from the new icon while you are still online, and allow the microphone.

**Android**

1. Open the link in Chrome.
2. Tap **Install**, or choose **Add to Home screen** from the menu.
3. Open it and allow the microphone.

After that it works without internet. The phone may ask for the microphone again from time to time.

## Publish your own copy

Any static host with https works. There is no build step.

**GitHub Pages:** push this repository to GitHub, then go to Settings → Pages, choose "Deploy from a branch", and select `main` and `/ (root)`.

Https matters: browsers block the microphone and offline storage on plain http pages. Sending `index.html` as a file does not work on iPhone for the same reason.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Browsers treat `localhost` as secure, so the microphone works there too.

## How it works

| File | Purpose |
|---|---|
| `index.html` | The whole tuner: layout, drawing, pitch detection and reference notes |
| `sw.js` | Service worker that stores the files on the device for offline use |
| `manifest.webmanifest` | Name, colours and icons for the installed app |
| `icons/` | App icons, rendered from `icon.svg` |
| `fonts/` | The Gabarito font, bundled so nothing loads from other servers |

Pitch detection uses a normalised square difference function, based on the McLeod pitch method. See `detect()` in `index.html`.

**Releasing changes:** installed copies open from the device and update in the background, so users see a new version the second time they open the app online. If you add or rename a file, update the `FILES` list in `sw.js` and raise the number in `CACHE`.

**Changing the icon:** edit `icons/icon.svg`, then render it again with [librsvg](https://gitlab.gnome.org/GNOME/librsvg):

```sh
rsvg-convert -w 192 -h 192 icons/icon.svg -o icons/icon-192.png
rsvg-convert -w 512 -h 512 icons/icon.svg -o icons/icon-512.png
rsvg-convert -w 180 -h 180 icons/icon.svg -o icons/apple-touch-icon.png
```

## License

Copyright (C) 2026 Florian Walbroel

This program is free software: you can redistribute it and/or modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes without any warranty.

The Gabarito font in `fonts/` is not covered by the GPL. It is licensed separately under the [SIL Open Font License](fonts/OFL.txt).
