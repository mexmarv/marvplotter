# MarvPlotter Studio

A free, local SVG/image-to-G-code page for the **standard Creality K2**. No install, account or image upload. Images are processed on your device, including on the live site. A geometry library is bundled inside the HTML. It is independent of DrawingBot; it does not add paid algorithms to DrawingBot Free.

## Open it

**[Launch MarvPlotter Studio](https://mexmarv.github.io/marvplotter/studio/)** in your browser. No HTML download is needed.

Offline alternative: Download the repository with **Code → Download ZIP**, extract it and open `studio/index.html` in a current desktop browser. The identical `CCloud/MarvPlotter_Studio.html` is a standalone copy: download it and open it directly. You do not need a server or internet connection.

1. Load a **genuine vector SVG** for crisp logos, architectural plans or car/aircraft diagrams. Or click **Try a vector floor plan**. PNG/JPG/WebP raster inputs remain available separately.
2. Choose **Lines + solid fills** to follow SVG stroked paths once and fill painted regions with parallel strokes plus finishing contours. **Outline only** traces SVG centerlines and fill boundaries without hatching; **Solid fill only** omits stroke-only lines.
3. Set the drawing width and pen tip size. For solid coverage, keep fill spacing smaller than the physical tip width. For PNG/JPG only, adjust threshold and Invert to select the dark regions. SVG bypasses raster thresholding.
4. Click **Generate pen paths**. The preview shows the same paths that will be exported, at the selected pen width. You can show raised travel or compare the source image.
5. Click **Download .gcode**. After the normal pen-out setup and Z20 fitting, upload through **K2 MarvPlotter → Jobs → Print**.

Changing any drawing setting disables export until paths are regenerated. White holes in shapes are left unfilled. Very complex inputs are rejected instead of producing an unbounded export.

## What “solid” means

The pen lays down closely spaced parallel strokes, then optional finishing contours. A good fill depends on actual ink width, paper, fit and ink flow. The preview approximates your physical nib; it is not a guarantee of uniform contact.

**SVG is the preferred source for crisp technical drawings.** It follows original stroked paths, so a thin SVG line is one pen path rather than two raster edges. Lines, rectangles, polygons, ellipses/circles, cubic/quadratic curves, arcs, transforms and separate subpaths are supported. Filled compound shapes preserve their even-odd/nonzero holes; opaque white cutouts are respected. Uniformly scaled dashed strokes keep their gaps. Curves are flattened to 0.035 mm chord tolerance.

Source colors become one physical ink color; line weights use your actual nib. Select a drawing width: the SVG is fitted to the measured canvas, **not automatically printed at architectural scale**. Filled regions use geometric hatching, not raster sampling. Up to 4,000 paths are ordered by nearest endpoint to reduce lifted travel.

**For unsupported features:** convert text to paths, expand clones/symbols and arrow markers as needed, and flatten masks/clips/effects to plain paths in your vector editor. Transparent fills, white strokes, nested SVG viewports, gradients/patterns and unequal-scale dashed strokes are rejected with an explanation. Embedded raster images and active/external resources are rejected. A PNG wrapped in an SVG is not a vector drawing.

PNG/JPG still use the raster tracer, which traces both sides of thin lines rather than reconstructing their centerlines. Use a true SVG to retain the clean geometry.

## Export contract

- Existing measured absolute head canvas: **X45–240 / Y11–255** (195 × 244 mm).
- Artwork centered within this canvas. Tall images scale down to fit 244 mm height.
- **Z20 contact / Z21 lift**, 20 mm/s ink, 10 mm/s raised travel, 3 mm/s Z.
- First move lifts to Z21. File finishes lifted and waits with M400.
- G21, G90, G0, G1 and M400 only. No homing, heating, cleaning, extrusion, motor disable or printer connection.
- Requires the printer already homed with pen out, then pen fitted at Z20. No new homing after fitting. Standard K2 only.

## Verification status

The numerical engine was tested with hollow shapes and the actual Creality/Alpura source PNGs. All three styles passed the repository's static drawing validator. Tests check white-hole preservation, first/final lift, invalid settings, empty images and out-of-bounds rejection. Rendered path previews were inspected.

**SVG importer, Web Worker, preview and export passed an end-to-end local macOS WebKit check**, using a transformed floor-plan SVG with line paths, arcs, a hole and dashed strokes. The actual preview was captured and reviewed. Text-to-path rejection was also checked. Chrome-specific verification remains unavailable; no browser download was required for this WebKit check. No printer test has been run for Studio exports. The existing printer workflow and previous physical tests do not certify this new converter.

Run the self-contained local checks with `node tools/test_studio.cjs`. To check a downloaded drawing, use `python3 tools/validate_drawing.py your_file.gcode`.

## SVG examples

- [Floor_Plan.svg](examples/Floor_Plan.svg): a small illustrative technical plan with line strokes, filled walls, a cutout and dashed centerline. It is not a construction drawing.
- [Creality_Clean_Lines.svg](examples/Creality_Clean_Lines.svg): actual clean Creality pen paths from the prepared sample, saved as vectors with a cropped viewBox.

![Actual SVG floor-plan preview in Studio](assets/svg-studio.png)

## Path examples

These are rendered paths generated from the supplied images, not photographs of new physical drawings.

![Creality solid-fill path preview](assets/creality-paths.png)

![Alpura solid-fill path preview](assets/alpura-paths.png)

## Bundled geometry

ClipperLib 6.4.2.2 / npm clipper-lib 6.4.2 is bundled for polygon clipping and offsets. Copyright notices are preserved in the HTML; see [third-party license notices](THIRD_PARTY_NOTICES.txt). No external code is loaded at runtime. SVG syntax follows the [W3C SVG path specification](https://www.w3.org/TR/SVG2/paths.html).
