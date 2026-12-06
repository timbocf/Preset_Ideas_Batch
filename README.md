# Preset Ideas Batch

A one-time batch script for [Draw Things](https://drawthings.ai).

Press Run and it works through a list of 48 prompts — one image per
prompt — using whatever model and settings are currently loaded in
Draw Things. No interface, no menus. The seed is set to random (-1)
so every image gets a fresh seed.

The prompts are built from a set of preset ideas, grouped in the
script by category:

- **Art styles** (10) — 1960s pulp sci-fi, 1970s fashion editorial,
  Art Nouveau, 1990s cyberpunk anime, film noir, and more
- **Outfits** (9) — roller-disco, space-age mod, 1980s aerobics,
  grunge, Victorian traveling dress, and more
- **Subjects** (7) — Nordic fashion model, retro rockabilly, Gothic
  Victorian, freckled redhead, and more
- **Actions** (10) — story-driven poses: the diner counter, the
  broken-down motorcycle, the windswept rooftop, and more
- **Environments** (6) — midnight laundromat, desert roadside motel,
  abandoned greenhouse, retro spaceship lounge, 1980s arcade,
  surreal indoor pool
- **Photographic concepts** (6) — paparazzi candid, vintage Polaroid,
  direct flash, security camera, behind-the-scenes film still,
  and more

## Use

1. Copy `Preset_Ideas_Batch.js` into Draw Things (Scripts).
2. Load the model and settings you want to use.
3. Run the script. Progress is printed to the console as
   "Generating N of 48: …" for each prompt.

To change what it generates, edit the `thePrompts` list — each entry
is `{ label, prompt }`, and the label is only used for the console
log.
