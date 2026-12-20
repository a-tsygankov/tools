# Onshape for printable parts

How to design 3D-printable parts in [Onshape](https://cad.onshape.com/) so they stay easy to change, print right the first time, and can be exported by script. Written while designing bite-proof wheel guards for the Tiri Parrot robot, but nothing here is specific to that project.

## Account and plan

- The Free plan has the full CAD feature set, but **every document is public** to all Onshape users ([Plans FAQ](https://cad.onshape.com/help/Content/plansfaqs.htm)). Never put anything private in a Free-plan document: no serial numbers, addresses, or photos of your home with identifying details.
- Help: [help home](https://cad.onshape.com/help/Content/Home/home.htm), [Learning Center](https://learn.onshape.com/), [forum](https://forum.onshape.com/discussions). The forum is the fastest place to ask "how do I model X".

## Document layout

One document per physical thing (for example "robot wheel guards"), with:

| Tab | Holds |
| --- | --- |
| Part Studio `Parts` | All printed parts, driven by variables |
| Part Studio `Reference` (optional) | Ghost geometry of the thing you fit onto, traced from photos and measurements |
| Assembly `Fit check` | Parts placed on the reference, for interference checks |
| Variable Studio (optional) | Shared variables if several Part Studios use them |

Keep the reference geometry in its own Part Studio (or hide it) so exports contain only printable parts.

## Modelling workflow

1. **Measure first.** Calipers, in millimetres, each value written down. Photograph the object from the side and top with a ruler in frame.
2. **Variables before sketches.** Add a Variable feature for every measured or tunable number (`#wheelD`, `#gap`, `#clear`, `#wall`). Sketch dimensions then use `#name`. A new measurement then updates every part.
3. **Trace from photos.** In a sketch, use [Insert image](https://cad.onshape.com/help/ko_KR/Content/Sketch/insert_image.htm), scale it with the ruler in the photo, and trace the outline you need to fit around.
4. **Model the clearance, not the hole.** Offset fitted surfaces by `#clear` from the reference geometry instead of typing absolute sizes.
5. **Mirror** left/right parts about a mid-plane instead of drawing them twice.
6. **Fillet late.** Add fillets as the last features; they break most often when earlier geometry changes.
7. **Check.** Use Section view to measure wall thickness and clearances. In an Assembly, run [interference detection](https://cad.onshape.com/help/Content/View/interference_detection.htm) between your part and the reference.
8. **Configurations for fit tests.** Add a configuration input for clearance (for example 0.2 / 0.3 / 0.4 mm for sliding fits) and print the variants side by side.
9. **Export** as 3MF by default (see [Export formats](#export-formats)). Export in millimetres.

FeatureScript ([docs](https://cad.onshape.com/FsDoc/)) is Onshape's own language for custom features. Use it only when the same parametric shape will be reused across documents (a "snap clip" or "wheel guard" feature). Variables and configurations cover one-off parts.

## Export formats

Prefer **3MF** for printing. Use STL only when a tool cannot read 3MF.

| Format | Use for | Notes |
| --- | --- | --- |
| 3MF | Default for slicers (PrusaSlicer, Bambu Studio, OrcaSlicer, Cura) | Zipped XML; keeps units, several parts and their placement in one file, colours and materials; smaller than STL |
| STL | Old slicers, online printing services that ask for it | Triangles only, no units: a part exported in mm can open 25.4x too small or large if the slicer assumes inches |
| STEP | Sending the design to another CAD tool or a machinist | Exact solids, not a mesh; editable; some slicers can mesh it on import |
| OBJ / AMF | Rarely | OBJ for rendering with textures; AMF is a legacy format slicers are dropping |

Onshape lists 3MF as an export format for Part Studios, parts and Assemblies ([supported formats](https://cad.onshape.com/help/Content/File/supported_file_formats.htm)).

### Export 3MF from the UI

1. In the Part Studio, right-click a part in the Parts list (or multi-select several, or right-click the Part Studio tab to export all parts) and choose **Export**.
2. **Format:** 3MF.
3. **Resolution:** Fine for curved or small parts; Medium is fine for large flat parts.
4. **Units:** Millimeter.
5. To get one file per part, tick the option to export parts as individual files. Leaving it off gives one file, which keeps their relative placement, which slicers show as separate objects on the plate.
6. Export, then open the file in the slicer and check the size before slicing.

Steps follow Onshape's [STL vs 3MF tech tip](https://www.onshape.com/en/resource-center/tech-tips/stl-vs-3mf-files-additive-manufacturing) and [exporting files](https://cad.onshape.com/help/Content/File/exporting_files.htm). Some [forum threads](https://forum.onshape.com/discussion/31815/problems-with-3mf-export) report faulty 3MF exports; if a slicer shows holes or flipped faces, export STL for that part and report it.

### Slicer tips for 3MF

- After slicing, **save the slicer project as 3MF** too. It stores the plate layout, print settings and modifiers, so a reprint uses the same setup. Keep it next to the Onshape link.
- When the design changes, re-export from Onshape and use the slicer's reload or replace-model command so settings stay.

## Design rules for FDM printing

| Rule | Value | Why |
| --- | --- | --- |
| Minimum wall | 4 perimeters (~1.6 mm at 0.4 mm nozzle) | Strength; whole perimeters avoid gap fill |
| Sliding fit clearance | 0.3 mm per side | Start here, tune with configurations |
| Press fit interference | 0.1 to 0.2 mm | Printer-dependent; test first |
| TPU stretch fit | 0.3 to 0.5 mm undersize | TPU stretches; PETG does not |
| Overhangs | 45 degrees or less, or chamfer instead of fillet on the underside | Prints without supports |
| Holes for screws | Model +0.2 mm; horizontal holes as teardrops | Holes print small; teardrops avoid sag |
| Outer edges | Fillet 1 mm or more | Comfort, no splinters, fewer layer splits |
| Material for pet-facing parts | PETG or TPU, never PLA | PLA snaps into sharp shards |

## API and keys

Use the REST API for repeatable chores, such as exporting every configuration as 3MF after a change. Do not automate design work through it; the UI is faster.

- **Never script a browser login with your password.** Create API keys yourself in Onshape under My Account > Developer. Individual accounts get at most two active keys, and a key only works on the stack it was created on ([API keys](https://onshape-public.github.io/docs/auth/apikeys)).
- **Keep keys out of chats and repos.** Store them in a local file such as `onshape-api.local.json` (this repository ignores `*.local.json` and `*.local.txt`), or in environment variables.
- Base URL: `https://cad.onshape.com/api/v<N>`; URLs name a document, a workspace/version/microversion and an element: `/d/{did}/w/{wid}/e/{eid}` ([quick start](https://onshape-public.github.io/docs/api-intro/quickstart)).
- Synchronous STL export answers **307**; follow the redirect yourself and send the auth header again ([import and export](https://onshape-public.github.io/docs/api-adv/translation)).
- 3MF has no synchronous endpoint. Start a translation with `POST /partstudios/d/{did}/w/{wid}/e/{eid}/translations` and a body like `{"formatName": "3MF", "storeInDocument": false, "translate": true}`, poll `GET /translations/{id}` until `requestState` is `DONE`, then download `GET /documents/d/{did}/externaldata/{resultExternalDataIds[0]}`. The exact format name comes from `GET /translations/translationformats`.

### Export script

[`export-mesh.mjs`](export-mesh.mjs) exports a Part Studio as STL (default) or 3MF, once per configuration. Node 18+, no dependencies.

```bash
export ONSHAPE_KEYS_FILE=~/onshape-api.local.json   # {"accessKey": "...", "secretKey": "..."}
node onshape/export-mesh.mjs "https://cad.onshape.com/documents/<did>/w/<wid>/e/<eid>" out/ --format 3mf
node onshape/export-mesh.mjs "<url>" out/ --format 3mf --config "<paramId>=0.3+mm" --config "<paramId>=0.4+mm"
node onshape/export-mesh.mjs "<url>" out/                       # binary STL in mm
```

On Windows PowerShell use `$env:ONSHAPE_KEYS_FILE = "C:\path\onshape-api.local.json"`.

The `--config` string is Onshape's configuration string: `<parameter id>=<value>`, several joined with `;`. Parameter ids are not the display names; list them with `GET /api/v6/partstudios/d/{did}/w/{wid}/e/{eid}/configuration`. The script is untested against a live account, and the 3MF format name is taken from the API's naming pattern; if the translation fails, the error says how to list the real names. Check the first export in a slicer.
