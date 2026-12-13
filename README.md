# KILNBOUND · 窑缚

Run `node serve.ts` on Node 22.18+ and open http://127.0.0.1:8080/ . No packages or build step. The entire game lives inside `game/`. Run the rule suite with `node --test tests/*.mjs`.

Click Gate to begin. Click a foe to target it, or drag a card to that foe. Hover to see the consequences before playing. Blue arrows point to the Kilnwright, gold arrows to affected foes. Mixed cards show both. Pure resource changes illuminate the meters instead. Click or press 1–9 to play; Tab changes target. E resolves the intents. M opens the map, D/X show draw and discard, ? opens rules and Esc returns. A seed in the URL fixes the initial relic, shuffles and offers. Restart rolls a new seed.

Every journey crosses seven chambers out of ten. Draw five with three Sparks; heat persists between turns. A fired bonus checks heat *before* playing. At ten, the burst bypasses Guard, leaves three Burn and resets heat to three. Any Glaze prevents the six-HP crack. Enemies tick Burn before executing their displayed intent. A run lost to cracking stays lost even if the burst clears the room.

## Local artwork

The development server enumerates PNG, JPG and WebP filenames under `game/assets/` on reload. `game/assets/catalog.js` is the static inventory for deployment (13 illustrations). When preparing a static release with new artwork, include the corresponding filenames in this inventory as well. When no illustration is available the game draws its own paper silhouettes and names the missing files. No remote asset probes.

## Evidence

`shots.json` records the four real Chrome frames. Actions are zero-based: `rN` choose room, `pI:J` play slot I at foe J, `e` end turn, `cN` choose an offer or upgrade (`c-1` skip/rest). Wait until the stage is no longer busy between actions. The combat delays are measured from input, map and ending delays from arrival. No shot mode or scene overrides. The entrypoint validates the four original 1024×640 Chrome JPEGs before copying the source and producing the official dossier. `MAKEFUN_OUTPUT_DIR=out1 node main.ts` writes to a local directory.
