# MarvPlotter — Pen Plotter Adapter for Creality K Series

![Print. Fit. Draw.](assets/plotter-flow.svg)

**[Open MarvPlotter — files, setup and Studio](https://mexmarv.github.io/marvplotter/)** · **[Go straight to Studio](https://mexmarv.github.io/marvplotter/studio/)** · **[Read the PDF](instructions/K2_MarvPlotter_Guide.pdf)**

A printable replacement case, a pen and a new creative job for your printer. **Standard K2 tested**; other K Series models need their own mechanical and motion checks.

## Use it

1. **Print the complete case:** [3MF](models/K2_MarvPlotter.3mf) · [STL](models/K2_MarvPlotter.stl). Fit 5 × 3 mm disc magnets, two large-head M3 screws and a suitable pen such as STABILO 0.5 mm. Check magnet polarity and barrel fit.
2. **Prepare once, with the pen out:** home and fit the pen at Z20 using the [setup guide](https://mexmarv.github.io/marvplotter/instructions/). If already homed and fitted, skip preparation. Never run homing or setup with the pen installed.
3. **Draw:** open [Studio](https://mexmarv.github.io/marvplotter/studio/), load SVG/PNG, generate paths, then export `.gcode`. Upload through **Creality Print → K2 MarvPlotter → Jobs → Print**.

**Drawing jobs do not calibrate, home, heat, clean or extrude.** They lift to Z21.4, draw at the fitted Z20 height, and finish with the bed at Z120, about 10 cm below contact, for paper removal. The separate [pen-out setup file](gcode/setup/01_Calibrate_NO_PEN.gcode) is preparation only and uses stock homing routines; do not use it as a drawing.

## Remove the paper, then draw again

At the end of each new drawing the pen lifts to **Z21.4** (1.4 mm clearance), then the bed lowers to **Z120**, about **100 mm below the fitted contact level**. The head does not park in XY. Wait for completion before reaching in; the final lowering takes about 33 seconds at the gentle 3 mm/s Z speed.

For another sheet of the same thickness, **you do not need setup again** if the printer stayed powered, **XYZ still show homed**, the pen clamp has not moved, and no axis lost position. Secure the paper and run the next updated drawing: its first move returns to Z21.4, then it travels and draws. **Do not press Home with the pen installed.**

**After Cancel, check again:** the K2 cleared XYZ homing in my Hilochic test. If no longer homed, remove the pen, rerun setup and refit. Never home with the pen installed.

If the printer restarted, motors were disabled by idle timeout, an emergency stop/reference loss occurred, the pen/paper thickness changed, or you cannot confirm the reference: **remove the pen, run pen-out setup and fit again**. Nothing in these files disables motors or changes idle-timeout settings. See [Klipper idle-timeout behavior](https://www.klipper3d.org/Config_Reference.html#idle_timeout).

The fitting location is now **X239 / Y25 / Z20**, moving it **19 mm toward the back** from Y6 for easier access to the cover and pen. The revised fitting setup and 1.4 mm lift were used for the successful Hilochic tests. Let the final bed-removal move finish before reaching in.

## Download just what you need

| Files | Purpose |
| :--- | :--- |
| [`models/`](models) | Reference 3MF and matching STL |
| [`instructions/`](instructions) | Illustrated HTML guide and PDF |
| [`gcode/`](gcode) | Creality and Alpura drawing samples, plus separately labeled pen-out setup |
| [`presets/drawingbot/`](presets/drawingbot) | Two importable JSON presets for DrawingBot Free |
| [`samples/`](samples) | Clean Creality SVG, vector floor plan and PNG examples |
| [`studio/`](studio) | Live drawing converter and path preview; runs in your browser |

The website offers direct file downloads. **Code → Download ZIP** downloads this same concise project. Cloud marketing copy, duplicate TXT/JPEG exports, raw projects, work logs and test tooling are kept out of the public repository.

## Speed and export settings

- **Studio: 20 mm/s default; 30 and 50 mm/s options**, for drawing AND lifted XY travel. `F1200` / `F1800` / `F3000` respectively.
- **DrawingBot preset: 50 mm/s** (`F3000`) for both XY modes. Hilochic physically worked at 30 mm/s from Studio and at 50 mm/s from DrawingBot Free Sketch Lines on my standard K2. Supplied Creality/Alpura sample G-code remains at 20 mm/s. Start slower with a different pen.
- Z moves stay at **3 mm/s** (`F180`) for the **1.4 mm lift**: contact Z20, lifted Z21.4.
- Canvas: **195 × 244 mm**, absolute head bounds **X45–240 / Y11–255**. Pen is left of the nozzle; keep the paper in the guide's measured position.

### DrawingBot Free: import the updated presets

Import [Drawing Area](presets/drawingbot/K2_Drawing_Area.json) as `K2_MarvPlotter_195x244`, and [G-code settings](presets/drawingbot/K2_MarvPlotter.json) as `K2_MarvPlotter_Z20_50mm`. **Re-import this revision and select Z20_50mm: XY speed is 50 mm/s, lift remains Z21.4 and final removal remains Z120. Re-export old jobs; already-uploaded files do not change automatically.**

Use Original Sizing **off**; mm; 195 × 244; zero padding; Scale to fit. Export offsets are X45/Y11; Center Zero Point is off. Saved projects can override defaults: confirm this preset at export.

| G-code field | Required contents |
| :--- | :--- |
| Start | `G21`, `G90`, `G0 Z21.4 F180`, `G0 F3000` |
| Pen Down | `G0 Z20 F180`, `G1 F3000` |
| Pen Up | `G0 Z21.4 F180`, `G0 F3000` |
| End | `G0 Z21.4 F180`, `G0 Z120 F180`, `M400` |
| Layer Start / End | Empty |

DrawingBot's generic default start includes `G28`; **our preset replaces it**. Select the actual K2 preset, not the generic defaults. Do not add `START_PRINT`, `END_PRINT`, homing or calibration to drawing headers. If presets arrive from Creality Cloud as `.txt`, rename them to `.json` before import. Cloud command files (setup, Creality and Alpura) arriving as `.txt` must instead be renamed to `.gcode` before Jobs upload.

To repeat the tested PNG workflow: **File → Import Image → Sketch Lines → one active pen → Start → Export per/drawing → GCode File**. Select `K2_MarvPlotter_Z20_50mm` in **Confirm GCode Settings**, then upload through **Creality Print → K2 MarvPlotter → Jobs → Print** after setup/refitting. Special → Original Grayscale provides a single pen. For a centered 120 mm-wide PNG in the unchanged 195 × 244 area, set all four padding values to 37.5 mm. Save with one `.gcode` extension.

## Crisp lines and fills

Use a true **SVG** for architectural plans and car/aircraft diagrams. Studio follows vector centerlines and fills painted shapes while preserving holes. Convert text, markers and effects to plain paths as needed. PNG tracing cannot recover original vector centerlines. All colors use one physical pen; set the drawing width explicitly rather than assuming architectural scale.

[Floor-plan SVG](samples/Floor_Plan.svg) · [Clean Creality SVG](samples/Creality_Clean_Lines.svg) · [Creality drawing G-code](gcode/02_Creality_Filled.gcode) · [Alpura drawing G-code](gcode/05_Alpura.gcode)

<table><tr><td width="50%"><img src="assets/media/03_Creality_Logo_Test.jpg" alt="My Creality test"><br>My tests — Creality.</td><td width="50%"><img src="assets/media/08_Alpura_Finished.jpg" alt="My Alpura print"><br>My prints — Alpura.</td></tr></table>

## Share what you make

I've followed Creality since its early days, experimenting with printers, lasers and the occasional “surely this can work.” This is another creative tool for the community. Try it, share a drawing, and contribute improvements or measurements for other models through issues and pull requests.

[Creality Cloud model](https://www.crealitycloud.com/model-detail/pen-plotter-marvplotter?profileId=6b0ccb3de43c5abe1b8c0685) · [DrawingBot Free](https://drawingbotv3.com/free-downloads/) · [Geometry library notices](studio/THIRD_PARTY_NOTICES.txt)

No firmware or electronics modifications are part of this workflow. The rigid holder has no automatic pressure compensation. Studio/browser/export checks do not certify a physical plot or another printer model. 3MF geometry is unchanged.
