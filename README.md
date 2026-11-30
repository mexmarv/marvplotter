# MarvPlotter — The Pen Plotter Adapter and Code for the K Series Creality Printers

![MarvPlotter: print the case, fit a pen, give your K2 a creative side quest](docs/assets/plotter-flow.svg)

<p align="center">
  <a href="https://mexmarv.github.io/marvplotter/studio/"><img alt="Open live MarvPlotter Studio" src="https://img.shields.io/badge/Open_Live-MarvPlotter_Studio-163F36?style=for-the-badge"></a>
  <a href="https://www.crealitycloud.com/model-detail/pen-plotter-marvplotter?profileId=6b0ccb3de43c5abe1b8c0685"><img alt="Find it on Creality Cloud" src="https://img.shields.io/badge/Creality_Cloud-Print_the_model-27AE60?style=for-the-badge"></a>
  <a href="https://github.com/mexmarv/marvplotter/tree/main/CCloud"><img alt="Get the project files" src="https://img.shields.io/badge/Download-Project_files-163F36?style=for-the-badge"></a>
  <a href="CCloud/K2_MarvPlotter_Guide.pdf"><img alt="Illustrated PDF guide" src="https://img.shields.io/badge/Read-Illustrated_guide-297E65?style=for-the-badge"></a>
</p>

**Adapt your 3D K2 printer to act as a pen plotter.**

Your printer already makes things. Now let it doodle, too. MarvPlotter is a complete replacement toolhead case with integrated pen guides, plus presets, setup commands and drawing examples. Fit a pen, load some paper, and watch your K2 take handwriting surprisingly seriously.

**Tested hardware: standard Creality K2, 260 × 260 × 260 mm.** The K Series is the project's direction; this case and these coordinates have **not** been validated on K2 Pro, K2 Plus, or other K Series models. They need their own fit and motion checks.

<table>
<tr>
<td width="50%"><img src="CCloud/media/03_Creality_Logo_Test.jpg" alt="My K2 drawing the Creality logo"><br><strong>My tests — Creality on paper.</strong></td>
<td width="50%"><img src="CCloud/media/08_Alpura_Finished.jpg" alt="My finished red Alpura pen drawing"><br><strong>My prints — the Alpura example.</strong></td>
</tr>
</table>

## Start here

**[Open MarvPlotter Studio](https://mexmarv.github.io/marvplotter/studio/)** · **[Get the project files](https://github.com/mexmarv/marvplotter/tree/main/CCloud)** · **[Read the illustrated PDF](CCloud/K2_MarvPlotter_Guide.pdf)** · **[Get the model on Creality Cloud](https://www.crealitycloud.com/model-detail/pen-plotter-marvplotter?profileId=6b0ccb3de43c5abe1b8c0685)**

The **CCloud** directory contains the ready-to-use files. To download everything, use **Code → Download ZIP** at the top of this repository, then open the `CCloud` folder. Keep it together. Open `START_HERE.html` locally, or read the PDF directly here on GitHub. The HTML includes the screenshots, working links and drawing video.

<p align="center"><a href="CCloud/K2_MarvPlotter_Guide.pdf"><img src="docs/assets/guide-preview.png" alt="The illustrated MarvPlotter field guide" width="440"></a></p>

## What you need

| Part | What to use |
| :--- | :--- |
| Printed case | **Print the whole replacement toolhead case**, including its integrated pen guides. Start with [the manufacturing 3MF](CCloud/K2_MarvPlotter.3mf); [matching STL](CCloud/K2_MarvPlotter.stl) included. |
| Case magnets | **5 × 3 mm disc magnets**: 5 mm diameter, 3 mm thick. These let the case snap on like the original extruder case. Check polarity before securing them in the pockets. |
| Clamp screws | **Two M3 screws with large heads** for easy tightening. M3 × 6 mm is a starting length; check engagement against your actual pen. |
| Pen | Start with a **STABILO 0.5 mm pen**. Check barrel fit in the nominal 12.5 mm guides and clamp gently. |
| Paper | Smooth, flat paper and tape outside the drawing area. Use identical paper thickness for fitting and drawing. |
| Software | [DrawingBotV3 Free](https://drawingbotv3.com/free-downloads/) and [Creality Print](https://www.creality.com/download). |

No electronics surgery or custom firmware is part of this workflow. The holder is rigid: **no spring or automatic pressure compensation**. Light contact matters. We're holding a pen, not assembling a submarine.

## New: crisp SVG line following and solid fills

**[MarvPlotter Studio](studio/README.md)** is a free standalone page: load a **vector SVG** → follow original lines and fill shapes → preview → export movement-only K2 G-code. PNG/JPG raster tracing remains available. **[Open it live](https://mexmarv.github.io/marvplotter/studio/)**—no HTML download required. You can still download the repository and open `studio/index.html` offline. A single-file copy is included as [`CCloud/MarvPlotter_Studio.html`](CCloud/MarvPlotter_Studio.html).

For architectural plans, car/aircraft diagrams and logos, choose **Lines + solid fills**: SVG stroked paths stay single pen lines, while filled shapes get dense geometric hatching with holes preserved. Curves, arcs, transforms and uniformly scaled dashes are supported. Try the built-in vector floor plan or [clean Creality SVG](studio/examples/Creality_Clean_Lines.svg). Convert text and unsupported effects to paths before import. Set the output width explicitly; architectural scale is not automatic. It uses the same measured canvas and Z20/Z21 export contract.

**SVG geometry, importer, preview and export passed a local macOS WebKit check and the G-code validator. Physical plotting of the new converter remains pending.** See [Studio verification and limitations](studio/README.md#verification-status). The established DrawingBot workflow below remains available.

## The workflow: print → fit → draw

> **Pen out for all homing, leveling and setup.** Insert it only after the setup job finishes, the head stops and cooldown completes. Once fitted, do not home again or start an ordinary 3D print.

### 1. Print the complete case

Open `K2_MarvPlotter.3mf` in Creality Print and use its saved manufacturing setup for the standard K2. Print the full case, remove supports, fit the **5 × 3 mm magnets**, and install it with the pen removed. Check magnet polarity first.

An additional [`K2_MarvPlotter_20Infill.3mf`](CCloud/K2_MarvPlotter_20Infill.3mf) is included as a supplied alternative manufacturing project. The main 3MF is the reference used by the guide; the alternative has not been independently print-validated here.

### 2. Add “K2 MarvPlotter” in Creality Print

Put the computer and printer on the same local network.

1. Open **Device → Manual Add → Other** and select **Octo/Klipper**.
2. Use your own K2 address: `YOUR-K2-IP:7125` for the host, and `http://YOUR-K2-IP:4408` for Device UI.
3. Preserve any authentication your printer requires. Test the connection and save it.
4. Use the pencil beside **Other** to rename it **K2 MarvPlotter**.
5. Open **K2 MarvPlotter → Details → Jobs**. This is Fluidd inside Creality Print.

This uses the services already available on the tested machine. It is **not** a new FDM slicer profile. Use this Jobs route for drawing: the native Creality device's **Local Files → Print** route previously triggered normal printer preparation, including heating and cleaning.

### 3. Run pen-out setup, then fit the pen

**Creality Cloud supplies these command files as `.txt`. Rename them before uploading through K2 MarvPlotter → Jobs → Print:**

| Creality Cloud download | Rename to before Jobs upload |
| :--- | :--- |
| [`01_Calibrate_NO_PEN.txt`](CCloud/01_Calibrate_NO_PEN.txt) | `01_Calibrate_NO_PEN.gcode` |
| [`02_Creality_Filled.txt`](CCloud/02_Creality_Filled.txt) | `02_Creality_Filled.gcode` |

Show filename extensions, then **replace `.txt` with `.gcode`**. Do not append it or leave `.gcode.txt`, and do not change the command contents. On Windows: **File Explorer → View → Show → File name extensions**. On Mac: **Finder → Settings → Advanced → Show all filename extensions**. The GitHub `.gcode` copies are ready to upload directly.

These are printer command files. The two DrawingBot preset `.txt` files described below must instead be renamed to **`.json`** and imported into DrawingBot.


1. If needed, run normal **Auto Leveling from the LCD** with pen and paper removed and the build plate installed. No leveling G-code is supplied.
2. With pen removed, plate clear and hands out, upload [`01_Calibrate_NO_PEN.gcode`](CCloud/01_Calibrate_NO_PEN.gcode) through **K2 MarvPlotter → Jobs**. Click the file and choose **Print**.
3. The file homes **XY, then Z**, switches heaters off, waits until nozzle and bed are no hotter than **40°C**, and parks front-right at the fitting height. Stock Z homing may clean or heat during this pen-out phase.
4. Wait for the job to **finish**. It does not pause for insertion.
5. Put one sacrificial sheet directly on the bed at the fitting point. Fit the pen so it **just touches**, without bending the nib. Tighten the M3 screws gently and check cable clearance above the pen.
6. Hands out: increase LCD **Z by 1 mm**. On K2, this lowers the bed and clears the pen. Once stopped, replace the sacrificial sheet with clean paper of identical thickness, positioned as shown in the guide.

The fitting height is **Z20**, and drawing files lift to **Z21**. This places the bed 15 mm lower than the earlier Z5 development setup, so the pen can sit lower and clear the moving cable. **Do not use old Z5 drawing files.**

### 4. Try Creality, then create with Alpura

For a prepared clean first drawing, rename `02_Creality_Filled.txt` to `02_Creality_Filled.gcode` if downloaded from Creality Cloud, then upload [`02_Creality_Filled.gcode`](CCloud/02_Creality_Filled.gcode): a 60 mm Creality logo with dense fill and finishing outlines.

For the complete **DrawingBot Free PNG → G-code** example, use Alpura:

**Downloaded from Creality Cloud? Rename the preset files first.** Cloud copies use `.txt`; DrawingBot imports the same contents as `.json`:

| Creality Cloud download | Rename to before importing |
| :--- | :--- |
| [`K2_Drawing_Area.txt`](CCloud/K2_Drawing_Area.txt) | `K2_Drawing_Area.json` |
| [`K2_MarvPlotter.txt`](CCloud/K2_MarvPlotter.txt) | `K2_MarvPlotter.json` |

Show filename extensions before renaming: **Windows File Explorer → View → Show → File name extensions**, or **Mac Finder → Settings → Advanced → Show all filename extensions**. Replace `.txt` with `.json`; do not leave `.json.txt`. Do not edit the contents. If you downloaded the `.json` originals from GitHub, use them directly.


1. Import [`K2_Drawing_Area.json`](CCloud/K2_Drawing_Area.json) under **Drawing Area → Presets → Import Preset**. Select **K2_MarvPlotter_195x244**.
2. Confirm **Use Original Sizing OFF**, units **mm**, **195 × 244**, zero padding and **Scale to fit**. Check the current project even if defaults are set.
3. In **File → Preferences → Export Settings → GCode → Presets**, import [`K2_MarvPlotter.json`](CCloud/K2_MarvPlotter.json). Select **K2_MarvPlotter_Z20_20mm**.
4. Import [`Alpura.png`](CCloud/Alpura.png), or open [`Alpura.drawingbotv3`](CCloud/Alpura.drawingbotv3). Relink the supplied PNG if prompted.
5. Use **Sketch Lines**, keep only **100 Black** active, click **Start**, and wait for processing.
6. Choose **File → Export per/drawing → GCode File**, saving as `.gcode`.
7. Confirm the **Z20_20mm** export preset, **X Offset 45**, **Y Offset 11**, Center Zero Point **off**, contact **Z20** and lift **Z21**.

The corrected [`05_Alpura.gcode`](CCloud/05_Alpura.gcode) is also included, about **128 × 129 mm** and roughly **30 minutes** at 20 mm/s. The project copy uses portable image paths; always verify both presets after opening it.

**Free produces sketch paths from PNG/JPG.** The clean Creality G-code is a separately prepared sample. Importing `Creality_Logo.png` with Sketch Lines does not guarantee the same crisp fill; SVG path import/SVG Converter required Premium in the checked version.

<table>
<tr>
<td width="50%"><img src="CCloud/media/07_Alpura_Drawing.jpg" alt="My Alpura test in progress on the K2"><br>My tests — drawing the example.</td>
<td width="50%"><img src="CCloud/media/06_Alpura_Pen_Detail.jpg" alt="Close-up of the pen drawing Alpura"><br>My tests — the pen at work.</td>
</tr>
</table>

### 5. Upload your G-code and draw

With the printer already homed, pen fitted at Z20, paper secured, cable clear and hands out:

**Creality Print → Device → K2 MarvPlotter → Details → Jobs → Upload (+) → click file → Print.**

The drawing lifts first, travels, lowers for each stroke and finishes lifted. No further slicing, CFS selection, homing or start macro is needed on the tested route.

[Watch my drawing test](CCloud/media/K2_MarvPlotter_Drawing.mp4) · [See all upload-ready JPEG photos](CCloud/JPEG_Photos)

## Your drawing canvas

| Setting | Value |
| :--- | :--- |
| Measured inset canvas | **195 × 244 mm** / 19.5 × 24.4 cm |
| Absolute head bounds | **X45–240 / Y11–255** |
| Pen position | **Left of the nozzle**, facing the printer |
| Paper position | **Left side**, in the measured placement shown in the guide |
| Contact / lift | **Z20 / Z21**, 1 mm lift |
| Drawing / travel / Z speed | **20 / 10 / 3 mm/s** |
| DrawingBot pen width | Start at **0.5 mm**, matching the nib |

The owner-positioned pen-tip corner checks measured **205 × 254 mm**. A further **5 mm inset per edge** gives the final canvas. These head bounds already account for this mount through the physical checks: **do not add a guessed nozzle-to-pen offset**. Another mount or paper position needs new boundary checks.

US Letter paper is 215.9 × 279.4 mm, longer than the 260 mm bed. Trim depth if necessary to keep it flat. Tape must stay outside the paths.

## What's in the kit?

| Location | Contents |
| :--- | :--- |
| [`CCloud/`](CCloud) | Complete upload-ready files, presets and samples |
| [PDF guide](CCloud/K2_MarvPlotter_Guide.pdf) | Illustrated setup, screenshots, commands and my test photos |
| [HTML guide](CCloud/START_HERE.html) | Download and open locally with the media folder |
| [`CCloud/media/`](CCloud/media) | Selected listing photos and real drawing video |
| [`CCloud/JPEG_Photos/`](CCloud/JPEG_Photos) | All 12 supplied HEIC photos converted to JPEG |
| [Cloud description](CCloud/CREALITY_CLOUD_DESCRIPTION.txt) | Copy/paste text originally written for Creality Cloud |
| [`tools/validate_drawing.py`](tools/validate_drawing.py) | Local static check for this movement-only drawing format; it does not connect to a printer |
| [Validation notes](docs/VALIDATION.md) | What was checked, physically tested and still needs care |

The setup and Creality drawing `.txt` downloads must be renamed to the exact **`.gcode`** filenames above before uploading through **K2 MarvPlotter → Jobs → Print**. GitHub also includes ready-to-use `.gcode` copies. The 3MF files are manufacturing projects, not drawing paths.

## A few things that matter

- Remove the pen before homing, leveling, cleaning, recovery or normal 3D printing.
- Stock **Pause / Resume / Cancel** can invoke normal printer routines. They are not pen-fitting controls. Follow the guide's recovery advice for unexpected movement or heating.
- Restarting, losing axis reference, changing pen height or changing paper thickness means another **pen-out** setup and fit.
- Rigid mounting cannot fix wrinkled paper, inconsistent ink flow or uneven pressure. Start small and fit lightly.
- This workflow was checked with **Creality Print 7.3.3.6461**, **DrawingBotV3 Free 1.6.25 Stable** and **Fluidd 1.30.0-f3e4ac3** on this standard K2. Other firmware and models need their own checks.

## Why I made it

I've followed Creality since its early days. Printers, lasers, and the occasional “surely this can work” experiment have always been part of the fun. This project is my way of giving something back: another creative tool, using hardware many of us already have.

**Print it. Try it. Share what you make.** Found a better pen, a spring-loaded holder idea or a cleaner export workflow? [Open an issue](https://github.com/mexmarv/marvplotter/issues) or [contribute a change](CONTRIBUTING.md). Help document other K Series models with actual measurements and tests.

And Creality team, if you're reading: I'd love to see you refine this idea and add a dedicated pen-plotter mode. That's an invitation, not an announced feature or official collaboration.

— **Marvin / [mexmarv](https://github.com/mexmarv)**

---

[Creality Cloud model](https://www.crealitycloud.com/model-detail/pen-plotter-marvplotter?profileId=6b0ccb3de43c5abe1b8c0685) · [DrawingBot Free](https://drawingbotv3.com/free-downloads/) · [Creality Print](https://www.creality.com/download) · [DrawingBot export documentation](https://docs.drawingbotv3.com/en/latest/exportsettings.html)

Community project; no official Creality, DrawingBot or Alpura endorsement. Third-party names and artwork belong to their respective owners. Use artwork you own or have permission to reproduce.
