# MarvPlotter Studio

A free, local image-to-G-code page for the **standard Creality K2**. No install, account, library download or image upload. It is independent of DrawingBot; it does not add paid algorithms to DrawingBot Free.

## Open it

Download the repository with **Code → Download ZIP**, extract it and open `studio/index.html` in a current desktop browser. The identical `CCloud/MarvPlotter_Studio.html` is a standalone copy: download it and open it directly. You do not need a server or internet connection.

1. Load a PNG/JPG/WebP, or choose **Try the built-in shapes**.
2. Choose **Outline only**, **Solid fill only**, or **Solid fill + outline**.
3. Set the drawing width and pen tip size. For solid coverage, keep fill spacing smaller than the physical tip width. Adjust threshold until the desired parts are selected; Invert swaps light/dark.
4. Click **Generate pen paths**. The preview shows the same paths that will be exported, at the selected pen width. You can show raised travel or compare the source image.
5. Click **Download .gcode**. After the normal pen-out setup and Z20 fitting, upload through **K2 MarvPlotter → Jobs → Print**.

Changing any drawing setting disables export until paths are regenerated. White holes in shapes are left unfilled. Very complex inputs are rejected instead of producing an unbounded export.

## What “solid” means

The pen lays down closely spaced parallel strokes, then optional finishing contours. A good fill depends on actual ink width, paper, fit and ink flow. The preview approximates your physical nib; it is not a guarantee of uniform contact.

This version thresholds the image into a single ink region. Colored images become one selected light/dark mask; there is no multi-pen color separation. Outline traces both boundaries of a thin stroke. It is **not a centerline tracer**, so SVG paths and wave centerlines are not preserved by importing a PNG. SVG import is not part of this first version.

## Export contract

- Existing measured absolute head canvas: **X45–240 / Y11–255** (195 × 244 mm).
- Artwork centered within this canvas. Tall images scale down to fit 244 mm height.
- **Z20 contact / Z21 lift**, 20 mm/s ink, 10 mm/s raised travel, 3 mm/s Z.
- First move lifts to Z21. File finishes lifted and waits with M400.
- G21, G90, G0, G1 and M400 only. No homing, heating, cleaning, extrusion, motor disable or printer connection.
- Requires the printer already homed with pen out, then pen fitted at Z20. No new homing after fitting. Standard K2 only.

## Verification status

The numerical engine was tested with hollow shapes and the actual Creality/Alpura source PNGs. All three styles passed the repository's static drawing validator. Tests check white-hole preservation, first/final lift, invalid settings, empty images and out-of-bounds rejection. Rendered path previews were inspected.

**Browser workflow and screenshot verification are pending.** Installed Chrome closed during automation; an isolated test-browser download was declined. No printer test has been run for Studio exports. The existing printer workflow and previous physical tests do not certify this new converter.

Run the self-contained local checks with `node tools/test_studio.cjs`. To check a downloaded drawing, use `python3 tools/validate_drawing.py your_file.gcode`.

## Path examples

These are rendered paths generated from the supplied images, not photographs of new physical drawings.

![Creality solid-fill path preview](assets/creality-paths.png)

![Alpura solid-fill path preview](assets/alpura-paths.png)
