# Original visual rebuild / no reference-image inputs

The user's final instruction is to remove the old visuals, rebuild from scratch and
take no images from references. The entire previous `game/assets/` directory was
removed before the original pipeline was run. No isolated character, reference-board
crop, old scene SVG, inventory PNG or rain image is retained in the runtime assets.
The old extraction and retouch scripts were removed. The ignored reference pack is
not used by the pipeline or delivered by the game.

Every active visual is authored from paths, color layers, physical scene geometry
and deterministic material strokes. There are no downloaded or sampled images.

| Original source | Output |
| --- | --- |
| `coastal-world.mjs` | Five 2400 × 1350 environment plates; architectural perspective, interactive furniture, water, lamps, cast shadows, foreground objects |
| `original-cast.mjs` | Courier and Elena, six arrival frames, six action poses, two portraits from those same body models |
| `original-objects.mjs` | Seven inventory icons preserving existing item IDs and the rain texture |
| `finish-paintings.py` | Deterministic pigment and short directional brush finishing, using only this pipeline's own generated rasters |

Rebuild locally:

```sh
node art-src/coastal-world.mjs
node art-src/original-cast.mjs
node art-src/original-objects.mjs
python art-src/finish-paintings.py
```

These are authoring tools only. The playable static game needs no build, image service,
external font or network access. Source SVGs in `art-src/paintings/` are evidence of
the local authored geometry. No AI image was produced: both attempted configured
image services rejected generation before this no-reference rebuild.

The technique is original textured illustration, not a claim of a commissioned or
manually brush-painted naturalistic production. Actual screenshots and test reports
record the quality and functional limits of the shipped local result.
