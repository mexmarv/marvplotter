# Release validation and physical-test scope

## Hardware and workflow

Standard Creality K2, nominal 260 × 260 × 260 mm. K2 Pro/Plus and other K Series models are not certified by this release.

The tested path is DrawingBot Free export → Creality Print Other/Octo-Klipper device named K2 MarvPlotter → embedded Fluidd Jobs → Print. The native Creality Local Files route previously injected normal printer preparation, so it is not the plotting route used here.

## Physical evidence

- Separate XY then Z pen-out homing and front-right Z20 fitting setup completed through the named connection. Setup finishes rather than pausing for insertion.
- Owner confirmed the corrected Alpura DrawingBot Free export drew successfully after Z20 fitting.
- Earlier circle, Creality-logo and boundary trials are shown in the photos/video. They span development settings; photos do not certify every delivered file, speed or paper position.
- Some contact-check circles show gaps. The holder is rigid, not pressure compensated; flat paper, light fitting and ink flow remain important.
- The clean 60 mm Creality file is statically checked at 20 mm/s and Z20/Z21. Its header retains the narrower physical-test statement from development. Do not interpret that as an additional physical run of this exact file.

## Local packaging checks

- Main 3MF byte hash preserved: `4ea39b3f24cb2b7d892f22200e88cc79535cccab9f532dbecaa094f66445b39a`.
- Supplied additional `K2_MarvPlotter_20Infill.3mf` copied unchanged; not independently print-validated for this GitHub release.
- `.txt` command files preserved, with byte-identical `.gcode` copies added for upload.
- Portable Alpura project copy replaces local source-image paths with `Alpura.png` and local import/export directories with `.`. Verify both presets and relink the included PNG if prompted.
- Illustrated PDF rendered and visually checked during guide production. HTML local links and all 12 full-resolution JPEG conversions checked.
- Movement-only drawing files checked using `tools/validate_drawing.py`. This rejects unknown commands, wrong heights, unsupported words, XY travel outside the measured canvas, excessive feeds and missing initial lift.
- No printer connection, homing, heating, movement, settings edit or physical print was performed while packaging for GitHub.

## Limits

The 195 × 244 mm canvas derives from owner-positioned pen-tip corner checks, reduced by 5 mm per edge. Absolute head limits are X45–240 / Y11–255. No independent nozzle-to-pen datum was measured; do not add another offset.

Z20 is a pen-fitting reference, not a universal physical tip height. Bed-mesh compensation can change reported physical Z. Fit against the actual paper, keep cable clearance, and keep the pen out during homing or ordinary printer routines.

Use the PDF/HTML for the complete sequence. The static validator cannot verify paper placement, pen pressure, cable clearance, firmware-added actions or the printer's current state.

## Creality Cloud preset filename correction

Both DrawingBot presets are also supplied as byte-identical `.txt` files for Creality Cloud uploads. The PDF, HTML and README explain renaming them to `.json` before import, showing filename extensions and avoiding `.json.txt`. GitHub users may import the original `.json` files directly. No preset settings or motion commands changed.

## Printer command download extensions

The PDF/HTML quick start, pen setup and upload instructions now explicitly require renaming Cloud downloads `01_Calibrate_NO_PEN.txt` to `01_Calibrate_NO_PEN.gcode` and `02_Creality_Filled.txt` to `02_Creality_Filled.gcode` before K2 MarvPlotter → Jobs → Print. The README shows both mappings and filename-extension visibility steps. Command bytes and manufacturing projects remain unchanged.

## MarvPlotter Studio SVG update

Studio now follows SVG centerlines and geometrically fills painted regions, retaining holes, white cutouts, transforms, curve subpaths and uniform-scale dashes. SVG import, worker processing, path preview, unsupported-text rejection and export passed a local macOS WebKit integration check; exported plan G-code passed the existing validator. Generated code keeps Z20/Z21, 20 mm/s ink and measured XY bounds. No new physical plot or printer connection was performed. PDF/HTML and Cloud copy describe the SVG-first workflow with DrawingBot retained as a raster alternative.
