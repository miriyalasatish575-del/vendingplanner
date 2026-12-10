# Vendly · Vending Shelf Planner

A free 3D vending machine shelf planner for pusher (drink) shelves. Anyone can use it: no login,
no account, no API key. Everything runs in the browser.

- **3D machine**: rails, slots, shelves, products and pushers at true scale.
- **Next shelf**: put a product on a shelf and get the slot for the shelf above.
- **Fill machine**: list your drinks and bottle counts; it places the shelves and products.
- **Pick a hole**: choose the hole for a shelf yourself (tap a hole in 3D or type it), pick pusher or
  spiral and the product and lanes. That shelf stays put and the other shelves move to make room; if
  all your shelves are in already, one of them (an empty one first) goes into that hole.
- **Move a shelf**: type a new slot in the Machine now table, or tap a shelf in 3D and use
  ▲ hole up / ▼ hole down. Only that shelf moves; the Check column and the message say if its
  products or pushers now touch the shelf above, or the shelf below touches it.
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

## Landing page and effects

The page opens on a spotlit hero, then a pinned scroll story drawn with Three.js and driven by one GSAP
ScrollTrigger timeline. It shows how the machine works and what Vendly is for, in seven calm steps (no parts
flying about, the camera only glides): the door with its LED screen opens (and stays open); the side rails light up hole by hole (112 cm,
54 holes, 2.07 cm apart); the support rails clip into their holes; the pusher and spiral shelves slide in;
the gap check (the shelf above steps up hole by hole until the tallest drink fits, red to green); every lane
fills, tallest at the bottom, snacks on the spirals; the camera pulls back to the full machine. The story always
uses a full showcase machine placed with the planner's own gap maths; it never touches the user's machines.
Then comes the planner itself in `#planner` (nothing scrolls or pins inside it).

Look: near-black, graphite and brushed steel, with brass `#C8913F` and emerald `#1F4D3F` highlights;
Oswald capitals for headings and Inter for text. The Vendly logo (a vending machine with a glass front and
two bottles, in brass on a graphite tile) is drawn in SVG inside the page (symbol `#vmark`, and `MARK_PATH`
for the 3D side panel); the favicon is `assets/mark.svg`.

## Demo with voice and captions

**Watch the demo** (top bar, hero, planner header and footer) plays a narrated walkthrough of every
feature on a sample machine, in 3D: the dashboard, opening a machine, turning and zooming, the view
buttons, pulling a shelf out, hole up and down, what fits, looking at a bottle, adding and removing a
shelf in a hole, Measure, Support rails only, Next shelf, Fill machine and the fill animation, Pick a hole,
Leftovers, Measurements, Machine now, the final data sheet and the helper chat.

- The voice uses the browser's own speech (a British English voice when there is one); no audio files
  and no API. Captions show each sentence and can be turned off with CC; 🔊 turns the voice off.
- Play / pause, back and next buttons, and Escape or **Close demo** to stop.
- Your own machines are copied aside before the demo starts and put back when it closes (also if the
  tab was closed during the demo).

To turn effects down, change `FX` near the top of the script in `index.html`:

| Setting | Default | Effect |
|---|---|---|
| `pinDesktop` / `pinMobile` | 4 / 2.5 | how many screens the scroll story lasts |
| `particles` | 28 | floating dots in the hero (0 = none) |
| `shadows` | true | soft 3D shadows (always off on phones and low-power devices) |
| `glass` | true | glass front on the planner machine |
| `fillSpeed` | 1 | fill animation speed after "Work out shelves" (2 = twice as fast, 0 = off) |
| `storyBottles` | 4 | bottles per lane in the story machine |

People who turn on "reduce motion" on their device get no scrubbing or pinning: the story stages are shown
as plain stacked sections. If WebGL is not available, a flat drawing of the machine is shown instead.

## Measurements used

Rail 112 cm with 54 slots (2.074 cm per slot). The 4.8 cm support rail sits just under its hole
(the hole stays visible). The shelf floor is 3.8 cm below the support rail top, so the 11 cm pusher
(total height) ends 7.2 cm above the rail top. Drinks stand on a lane bed 1 cm above the shelf floor,
so the pusher top is 10 cm above where a drink stands. An empty pusher shelf needs 7 slots (14.5 cm)
to the next shelf; a 12 cm Coke needs 8. The lowest shelf goes in hole 3 (lower, the rail would hang past the end of the side rail)
and the highest in hole 50, so at most 7 pusher shelves fit. Space above product 1.5 cm, 9 lanes of
about 6.7 cm on a pusher shelf (10 spirals on a spiral shelf), lane depth 45 cm (assumed). Spiral support rail 7 cm, spiral shelf 13 cm from the rail
bottom, snacks stand on a floor 2 cm above the rail bottom (11 cm below the shelf top). Spiral shelves
go at the top of the machine and the pusher shelves fill the space below; one spiral holds 10 packets.
Change the pusher values in the Measurements tab.

## Machines

The dashboard first asks for a name (a person or company, no email or password). Each machine is kept under
that name and the dashboard shows only that name's machines; **Change name** switches, and the names already used on
the device are listed to pick from. Machines made before names existed go to the first name typed. The page opens on a dashboard of machines. Add a machine, answer the questions (pushers, spirals or
both; how many holes on each side rail and how many shelves of each; then for each pusher shelf the
one drink it holds and for each spiral shelf the one snack it holds, with their heights) and the plan
opens. One product fills a whole shelf. A machine with fewer holes keeps the same 2.074 cm hole spacing, so its
rail is shorter. Machines are saved in the browser on that device.

**Add machine** opens one screen with three ways to start: 1 answer the questions above, 2 build it shelf by shelf,
3 import a file or photo. **Build it shelf by shelf**: list the shelves from the bottom up, each
one pusher or spiral with its product and height, in the order you want them. The app works out the
hole for every shelf, either spreading the spare holes between the shelves or packing them from the
bottom, and opens it in 3D.

**Import a file or photo** builds a machine from a file: Excel (.xlsx, .xls), CSV or
PDF. The app finds the product list (brand, product, size, dimensions, shelf type, price, lanes, per
lane) and, if the file has one, the planogram grid (one row per shelf, one cell per lane). Heights come
from the dimensions, for example "53 mm dia x 165 mm" gives 16.5 cm. The check screen lists every
product, marks any without a height so you can type it in, and lets you keep the shelves as drawn in
the planogram or have the app work them out from the product list. Then "Work out the holes" uses the
same gap maths as Build a machine and opens the machine in 3D, with the brand, size and price on the
final data sheet. Excel and PDF reading use SheetJS and pdf.js, loaded only when you import.

A **photo or screenshot** works too. The photo is read on the device with Tesseract OCR; nothing is uploaded and
no key is needed. The OCR files (about 11 MB) are in `ocr/` on this site, so they load without a CDN, and only when
a photo is imported. Big phone photos are shrunk to about 8 million pixels first. Each line of prices (£3.49 £3.49 …) becomes a shelf and each price one lane. The names come from
the text above it, the pitch from the line of whole numbers below, and "Spiral" or "Pusher" nearby sets the shelf
type. A photo of a product list is read by its header row. Names read from a photo can be corrected and heights
typed on the check screen. Zoom in before taking a screenshot, because small text reads badly.

**Share · QR code** (next to Final data sheet) puts the whole machine, compressed, inside a link and shows it as a
QR code, with Copy link, Send and WhatsApp. Opening the link asks for a name if the device has none, then adds the
machine to that name's list. Nothing is uploaded; the QR code library is in `assets/qrcode.js` (MIT).

**Download Excel** on the final data sheet makes an .xlsx with two tabs: *Data sheet* (every shelf and product with
brand, size, dimensions, height, lanes, per lane, qty, price and value) and *Planogram* (one row per shelf, top
first, one cell per lane, with price, qty, type and hole). Importing that file builds the same machine again.

`machine-drawing.pdf` is the mechanical drawing and `pusher-height-drawing.pdf` shows the support
rail and pusher heights from the side.
