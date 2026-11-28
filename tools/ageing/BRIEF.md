# The age ladder: redrawing a cut

Ned approved (28 Nov 2026) a ladder of five rungs for the squire and his family. Every cut that shows one of them is redrawn so that he or she looks the rung's age. The cut is not composed afresh: the old cut is handed to Magnific as an `image` reference and only the family is changed, so the scene still fits its prose and the balloon still finds its mouth.

## Rungs

| rung | years | squire | Henrietta | Kitty | Edmund |
|---|---|---|---|---|---|
| 1 | 1795 to 1797 | 42 | 40 | 17 | 19 |
| 2 | 1798 to 1802 | 47 | 45 | 22 | 24 |
| 3 | 1803 to 1807 | 52 | 50 | 27 | 29 |
| 4 | 1808 to 1812 | 57 | 55 | 32 | 34 |
| 5 | 1813 to 1815 | 62 | 60 | 37 | 39 |

A cut whose years (first to last it can appear) touch one rung or two neighbouring rungs is drawn once, at the rung of its middle year, and filed as rung 0 (the plain name). A cut that spreads over three rungs or more is drawn once for every rung it touches, filed `@1` to `@5`, and the rung of its middle year is copied to the plain name with `age.py base`.

## How each looks (woodcut wording; the cuts are black line, so say build, hair and dress, not colours)

**The squire** is "you" in the prose. Always seen from behind or turned away, his face hidden. Never a wig, never a hat on his head indoors; out of doors his hat is in his hand or is a low round hat with his hair showing below it.
1. a slim, upright, elegant gentleman of forty-two seen from behind, face hidden, bare-headed, no wig, his own dark hair tied back in a queue with a black ribbon bow, a plain long coat with a darker collar and cuffs, pale breeches and top boots
2. the same gentleman at forty-seven seen from behind, face hidden, still well made but a little thicker at the waist, bare-headed, no wig, dark hair tied back in a queue with a black ribbon bow, a plain long coat with a darker collar and cuffs, pale breeches and top boots
3. a thickset gentleman of fifty-two seen from behind, face hidden, bare-headed, no wig, no queue, short cropped grey hair, a round belly straining the buttons of a plain coat with a darker collar and cuffs, breeches and top boots
4. a stout gentleman of fifty-seven seen from behind, face hidden, bare-headed, no wig, short grey hair with a round bald patch on the crown, broad in the back and seat, a plain coat with a darker collar and cuffs, breeches and top boots, a walking stick in his hand
5. a portly old gentleman of sixty-two seen from behind, face hidden, a little stooped, bare-headed, no wig, a bald crown with a fringe of white hair, a wide plain coat with a darker collar and cuffs, leaning on a walking stick

**Henrietta**, his wife: a gentlewoman, rosy-cheeked, matronly, comfortable, good-humoured; silk, never an apron, never a servant; no tall wig, no hoop.
1. aged forty, plump and handsome with a round pleasant face, dark curls under a small lace cap, a plain silk gown with a white muslin fichu
2. aged forty-five, a little rounder, a round pleasant face, dark curls threaded with grey under a lace cap, a high-waisted silk gown
3. aged fifty, stout and comfortable, a round pleasant face, grey curls under a lace cap, a patterned shawl over a silk gown
4. aged fifty-five, stouter, a round pleasant face, silver curls under a silk turban cap, spectacles, a high-waisted silk gown and a shawl
5. aged sixty, a round rosy old lady, white curls under a large lace cap, a shawl over a dark silk gown, a stick with a silver top

**Kitty**, the daughter: always pretty, dark curls, bright eyes, a lively clever look. Her dress follows her marriage where the prose says it (Mrs Pinch of Clifton is rich and fine; Mrs Oakes the curate's wife is plain and neat; Mrs Vane follows a Militia captain).
1. a slender pretty girl of seventeen, loose dark curls tied with a ribbon, a plain white muslin gown with a sash
2. a very pretty young woman of twenty-two, dark curls pinned up, a high-waisted white gown and a short spencer jacket
3. a handsome young woman of twenty-seven, dark curls under a straw bonnet, a pelisse
4. a graceful woman of thirty-two, a little fuller in figure, dark curls dressed high under a small lace cap, a shawl
5. a good-looking, composed woman of thirty-seven, dark curls under a bonnet with a feather, a long pelisse and gloves

**Edmund**, the son: always very handsome, tall, well made, thick hair, a straight nose, a firm chin, an easy open look. His calling's dress goes over this where the prose gives it (Army, Navy, Militia, the Church, a farmer, a prisoner): keep whatever uniform or gown the old cut gives him, right for the year.
1. a tall, slim, very handsome youth of nineteen with thick tousled hair
2. a very handsome young man of twenty-four, hair cropped short in the fashion of 1800
3. a broad-shouldered, very handsome man of twenty-nine with short side-whiskers
4. a fine-looking man of thirty-four, a little weathered by sun and wind, short side-whiskers
5. a handsome man of thirty-nine, a little heavier, a touch of grey at the temples

**Tippoo** the pug (only where a pug is in the cut): rung 3, a very fat pug; rung 4 and 5, a very fat old pug, grey about the muzzle.

## The prompt

`mcp__Magnific__images_generate`, `aspectRatio` "3:2", `resolution` "1k", `references` `[{"type":"image","identifier":<the old cut's upload id>}]`, no other reference:

> Redraw this same woodcut: the same place, the same furniture and objects, the same figures in the same places and the same poses, the same black cross-hatched line on cream paper. Change only how these people look. [Say which figure, by where it stands and what it is doing, then the rung's words.] Everybody else exactly as before. Faces plain, mouths shut. No border, no frame, no lettering, no writing, no numerals, no caption.

Say which figure is which by position ("the gentleman at the left by the fire", "the young officer in the doorway"). Where the old cut draws the squire full-face or in profile, say "turned away so that he is seen from behind". Where he is seated at a desk or on a horse, keep him so. Leave every other person as drawn.

## What to leave alone

A cut with none of the family in it. A crowd or battle in which nobody is marked out as Edmund. Do not add anyone to a cut.

## Checking

Composition kept; nobody gained or lost; no new writing, frame or notice; no grinning; the squire's face hidden; hair and build right for the rung; Kitty pretty, Edmund handsome, Henrietta rosy and matronly, not a servant. One second go with firmer words; if that fails too, leave the old cut and say so.

## Scale (Ned, 28 Nov)

Ned has seen plates where some grown people are drawn tiny beside others of ordinary size. End every prompt with: "Every grown person is drawn to one scale, of ordinary human height for where they stand; no one is a dwarf or a miniature beside the others." Before filing, look for an adult who is half the height of a neighbour on the same ground. If the old cut had the fault, say in the prompt which figure is to be drawn at full size. A redraw that still has it is not filed.
