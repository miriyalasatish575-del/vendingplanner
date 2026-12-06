# Vending Shelf Planner

A free 3D vending machine shelf planner for pusher (drink) shelves. Anyone can use it: no login,
no account, no API key. Everything runs in the browser.

- **3D machine**: rails, slots, shelves, products and pushers at true scale.
- **Next shelf**: put a product on a shelf and get the slot for the shelf above.
- **Fill machine**: list your drinks and bottle counts; it places the shelves and products.
- **Leftovers**: find where a leftover product fits.
- **Measurements**: all machine measurements, editable.
- **Helper chat** (button in the corner): answers short questions like "20 Coke 12 cm, where?"
  or "Can 7 shelves fit?". It is built into the page, not an AI service, so it is free.

`machine-measurements.pdf` is a printable sheet of the machine's measurements.

## Put it online for free (GitHub Pages)

1. Open the repository on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   branch **main**, folder **/ (root)**, and press **Save**.
3. After a minute the page shows the link, for example
   `https://miriyalasatish575-del.github.io/vendingplanner/`. Share that link.

Every push to `main` updates the live site.

## Measurements used

Rail 112 cm with 54 slots (2.074 cm per slot), slot to shelf floor 2.5 cm, shelf hangs 2.3 cm below
its slot, pusher 10 cm, space above product 1.5 cm, 10 lanes of about 6.7 cm, lane depth 45 cm
(assumed). Change them in the Measurements tab.
