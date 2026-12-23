<p align="center"><img src="icons/logo.webp" width="340" alt="Free Tuna logo: a grinning tuna playing an electric guitar with a clip-on tuner on its headstock"></p>

# Free Tuna - A Guitar Tuner

### ▶ [Open the tuner: manewing.github.io/free-tuna](https://manewing.github.io/free-tuna/)

A free tuner for **guitar, bass and ukulele** that runs in the browser, installs like an app and works offline. Pluck a string and turn the peg until the whole page changes from red to green.

[![Three phone screens: a red page showing the D string 24 cents too low, a green page showing it in tune, and the illustrated install guide](docs/screenshots.png)](https://manewing.github.io/free-tuna/)

- Finds the string by itself, or tap a peg to lock one
- Common tunings for each instrument, such as drop D, DADGAD, open G and low G ukulele, plus a chromatic mode
- Plays reference notes for tuning by ear
- Adjustable A4 reference, 430 to 450 Hz
- No accounts, ads or tracking. Sound is measured on the device and never recorded or sent anywhere

![Three phone screens: the bass with four pegs in a row, the ukulele with two pegs on each side, and the guitar in dark mode](docs/instruments.png)

## Install it on your phone

Open **<https://manewing.github.io/free-tuna/>**. On the first visit, the tuner shows these steps with pictures for your device. Tick **Do not show again** to hide them, and tap **Install** at the top to bring them back.

**iPhone and iPad**

1. In Safari, tap **⋯** next to the address, then **Share**. On older versions, Share is already in the bar.
2. Scroll down and tap **Add to Home Screen**.
3. Leave **Open as Web App** on and tap **Add**.
4. Open Free Tuna from the new icon while you are still online, and allow the microphone.

**Android**

1. In Chrome, tap **Install now** in the guide. If it is not there, tap **⋮**, then **Add to Home screen**, then **Install**.
2. Open Free Tuna while you are still online, and allow the microphone.

**Computer**

- Chrome or Edge: click the install icon at the end of the address bar.
- Safari on a Mac: choose File → **Add to Dock**.
- Firefox: bookmark the page. It also works offline after the first visit.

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
| `icons/` | The logo, and the app icons rendered from it |
| `docs/` | Screenshots for this page |
| `fonts/` | The Gabarito font, bundled so nothing loads from other servers |

Pitch detection uses a normalised square difference function, based on the McLeod pitch method. See `detect()` in `index.html`.

**Adding an instrument or tuning:** edit the `INSTRUMENTS` list in `index.html`. Notes are MIDI numbers, so 40 is the guitar's low E.

**Releasing changes:** installed copies open from the device and update in the background, so users see a new version the second time they open the app online. If you add or rename a file, update the `FILES` list in `sw.js` and raise the number in `CACHE`.

**Changing the logo:** replace `icons/free-tuna-logo.png` and adjust the crop in `icons/icon-source.svg`. Then render the files again with [librsvg](https://gitlab.gnome.org/GNOME/librsvg) and [cwebp](https://developers.google.com/speed/webp/docs/cwebp). The picture in link previews, `icons/social.jpg`, is made by hand.

```sh
rsvg-convert -w 192 -h 192 icons/icon-source.svg -o icons/icon-192.png
rsvg-convert -w 512 -h 512 icons/icon-source.svg -o icons/icon-512.png
rsvg-convert -w 180 -h 180 icons/icon-source.svg -o icons/apple-touch-icon.png
rsvg-convert -w 64 -h 64 icons/icon-source.svg -o icons/favicon.png
cwebp -resize 560 560 -q 76 -alpha_q 80 icons/free-tuna-logo.png -o icons/logo.webp

# icon.svg is the favicon: the same picture embedded in an SVG
cwebp -resize 256 256 -q 82 icons/icon-512.png -o favicon.webp
printf '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><image width="256" height="256" href="data:image/webp;base64,%s"/></svg>\n' "$(base64 < favicon.webp | tr -d '\n')" > icons/icon.svg
rm favicon.webp
```

## License

Copyright (C) 2026 Florian Walbroel

This program is free software: you can redistribute it and/or modify it under the terms of the [GNU General Public License](LICENSE) as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes without any warranty.

The Gabarito font in `fonts/` is not covered by the GPL. It is licensed separately under the [SIL Open Font License](fonts/OFL.txt).
