# Little Outings

A mood-based outing picker for parents of children aged 2 to 10. It works in any town: Cyprus has a hand-picked list, and everywhere else real places come live from OpenStreetMap. It is a plain web app with no build step and no server: upload the files and it runs.

## Put it online with GitHub Pages (free)

1. Sign in at github.com and create a new **public** repository, for example `pame`.
2. On the repository page choose **Add file > Upload files**, drag in everything from this folder (keep the `icons` folder as a folder), and commit.
3. Open **Settings > Pages**. Under "Build and deployment" set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then save.
4. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/pame/`.
5. Optional: to use your own web address, enter it under **Settings > Pages > Custom domain** and add the DNS record GitHub shows you.

On a phone, open the address and choose "Add to Home Screen" to install it like an app.

## Files

| File | What it is |
|---|---|
| `index.html` | The page and its styling |
| `app.js` | The app logic |
| `data.js` | All places and ideas. This is the only file to edit when a venue or price changes |
| `manifest.webmanifest`, `icons/` | Lets phones install it as an app |
| `sw.js` | Makes it work offline |

## Updating places and prices

Open `data.js`. Each place is one line; the comment at the top explains the columns. The second-to-last number on a line is `1` when the price came from an official or tourist-board listing and `0` when it is an estimate (shown in the app as "about"). After editing, change `DATA_CHECKED` at the top, and raise the version number in `sw.js` (for example `pame-v2` to `pame-v3`) so phones fetch the new data.

## Honest limits

- Places tagged "Live map" come from OpenStreetMap, which volunteers maintain: coverage varies by town, and their costs are typical figures for that kind of place, not the venue's price.
- Prices marked "about" are estimates and should be confirmed before you promote the app.
- Coordinates are approximate and distances are straight-line, not driving distance.
- The app is in English only.
- Saved places and the monthly budget stay on each person's own device.
