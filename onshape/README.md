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
9. **Export** per part as STL or 3MF ([exporting files](https://cad.onshape.com/help/Content/File/exporting_files.htm)). Export in millimetres.

FeatureScript ([docs](https://cad.onshape.com/FsDoc/)) is Onshape's own language for custom features. Use it only when the same parametric shape will be reused across documents (a "snap clip" or "wheel guard" feature). Variables and configurations cover one-off parts.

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

Use the REST API for repeatable chores, such as exporting every configuration as STL after a change. Do not automate design work through it; the UI is faster.

- **Never script a browser login with your password.** Create API keys yourself in Onshape under My Account > Developer. Individual accounts get at most two active keys, and a key only works on the stack it was created on ([API keys](https://onshape-public.github.io/docs/auth/apikeys)).
- **Keep keys out of chats and repos.** Store them in a local file such as `onshape-api.local.json` (this repository ignores `*.local.json` and `*.local.txt`), or in environment variables.
- Base URL: `https://cad.onshape.com/api/v<N>`; URLs name a document, a workspace/version/microversion and an element: `/d/{did}/w/{wid}/e/{eid}` ([quick start](https://onshape-public.github.io/docs/api-intro/quickstart)).
- Synchronous STL export answers **307**; follow the redirect yourself and send the auth header again ([import and export](https://onshape-public.github.io/docs/api-adv/translation)).

### Export script

[`export-stl.mjs`](export-stl.mjs) exports a Part Studio as binary STL in millimetres, once per configuration. Node 18+, no dependencies.

```bash
export ONSHAPE_KEYS_FILE=~/onshape-api.local.json   # {"accessKey": "...", "secretKey": "..."}
node onshape/export-stl.mjs "https://cad.onshape.com/documents/<did>/w/<wid>/e/<eid>" out/
node onshape/export-stl.mjs "<url>" out/ --config "<paramId>=0.3+mm" --config "<paramId>=0.4+mm"
```

On Windows PowerShell use `$env:ONSHAPE_KEYS_FILE = "C:\path\onshape-api.local.json"`.

The `--config` string is Onshape's configuration string: `<parameter id>=<value>`, several joined with `;`. Parameter ids are not the display names; list them with `GET /api/v6/partstudios/d/{did}/w/{wid}/e/{eid}/configuration`. The script is untested against a live account; check the first export in a slicer.
