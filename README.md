# Birthday Surprise 💗

Pure HTML + CSS + JavaScript. No build step, no frameworks.

## Run it
1. Open the `birthday-surprise` folder in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
   (Double-clicking `index.html` also works.)

Fonts (Fraunces, Caveat, Quicksand) load from Google Fonts, so the first load needs internet.
Without internet the site still works with fallback fonts.

## What to edit
| What | Where |
|---|---|
| Name, birth date, animal list, game messages, letter, secret gift text | top of `js/script.js` (between `EDIT ME` and `END OF EDIT ME`) |
| Photo captions | `<figcaption>` of each photo in `index.html` (section "memories") |
| Photos | replace files in `assets/images/` (keep the same names) |
| Song | replace `assets/music/birthday-song.mp3` |
| Colors | CSS variables at the top of `css/style.css` |

## Test the countdown without waiting
Add `?now=` to the address:
- `index.html?now=2026-12-04T23:59:50` → watch it reach zero and celebrate
- `index.html?now=2026-12-05T10:00:00` → birthday mode
- `index.html?now=2026-12-06T10:00:00` → counts to next year

## Notes
- Music only starts after the "Open Your Surprise" button is pressed.
- Game 2 is now "Guess the Cute Animal". Add or change animals in `ANIMALS` in `script.js` (emoji, English name, clue, fun fact). Wrong choices are picked automatically.
- The secret gift unlocks after both mini games are finished once.
