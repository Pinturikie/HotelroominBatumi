# Hotel room in Batumi

A one-page website for renting a hotel room in Batumi, Georgia. It is plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages or any static host as is.

```
index.html   page content (text, sections, image references)
styles.css   design (colours, fonts, layout)
script.js    settings (email, phone, prices) and page behaviour
images/      photos (currently placeholders)
```

## Preview it locally

Open `index.html` in a browser, or run a small server from this folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Publish with GitHub Pages

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/HotelroominBatumi/`.

## Change your contact details and prices

Open `script.js` and edit the `CONFIG` block at the top:

```js
const CONFIG = {
  email: "you@example.com",        // booking requests are sent here
  phone: "+995 000 00 00 00",
  whatsapp: "995000000000",        // digits only, with country code
  address: "Street name 00, Batumi, Georgia",
  currency: "GEL",
  priceLow: 90,                    // per night, November to April
  priceHigh: 150,                  // per night, May to October
  highSeasonMonths: [5, 6, 7, 8, 9, 10],
  weeklyDiscount: 15,              // % off for stays of 7+ nights
};
```

These values are filled into the page automatically (contact section, pricing cards, address and the booking price estimate). If you change the season months, also update the "November to April" / "May to October" text in `index.html`.

## Replace the photos

The `images/` folder holds placeholder pictures. To use your own:

1. Put your photos in `images/`, for example `hero.jpg`, `room-1.jpg` … `room-6.jpg`.
   Landscape photos work best. Aim for about 1600 px wide for `hero` and 1200 px for the others, and keep each file under ~400 KB (compress at https://squoosh.app if needed).
2. In `index.html`, change each `src="images/....svg"` to your new file name, e.g. `src="images/hero.jpg"`.
3. Update the `alt="..."` text next to each photo so it describes the picture (this helps search engines and screen readers).
4. Delete the old `.svg` placeholders.

| File | Where it appears |
|---|---|
| `hero` | Big background photo at the top |
| `room-1` | Next to the room description |
| `room-2` … `room-6` | Photo gallery (click to enlarge) |

To add more gallery photos, copy one of the `<button class="gallery-item">` lines in the gallery section. Add the class `wide` to make a photo span two columns.

## Change the text

All visible text is in `index.html`, grouped by comments such as `<!-- ========== ROOM DETAILS ========== -->`. Edit the words between the tags. Useful places:

- **Title in the browser tab and Google results:** the `<title>` and `<meta name="description">` near the top.
- **Hero facts** (guests, size, distance to beach): the `hero-facts` list.
- **Room details** (bed, floor, check-in times): the `details` list.
- **Amenities:** add or remove `<li>` items in the `amenities` list.
- **Distances:** the `distances` list in the location section.

## Change the map

The map is an OpenStreetMap embed in the location section. To point it at your building:

1. Go to https://www.openstreetmap.org and find your address.
2. Click **Share** (the arrow icon on the right), choose **HTML**, tick **Include marker**, and copy the code.
3. Replace the `src="..."` of the `<iframe>` in `index.html` with the `src` from the copied code.

## Change the colours

The colour palette is at the top of `styles.css`, under `:root` (`--sea`, `--coral`, `--sand` and so on). Changing a value there updates the whole site.

## How booking requests work

The booking form does not need a server. When a guest presses **Send booking request**, their email app opens with a message to your `CONFIG.email` address, already filled in with their dates, name, guest count and the estimated price.

If you would rather receive requests without the guest's email app, you can connect a free form service such as Formspree: create a form there, then set the form's `action` to the URL they give you, add `method="POST"`, and remove the `submit` handler at the bottom of `script.js`.
