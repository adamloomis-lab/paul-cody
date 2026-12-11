# Design: the show bill

## Brief

- **Subject:** Paul Cody and The Erie Riders, country, folk and southern rock from Northeast Ohio.
- **Audience:** fans looking for the next show and the album; venue owners and event bookers checking his track record.
- **Job:** get people to shows, get the album heard, get the band booked.
- **Stack:** the existing one (Vite, React 19, Tailwind v4, wouter, Framer Motion for the lightbox only). Motion is CSS, so every page works pre-rendered and without JavaScript.

## Concept card

```
Idea:        Every page is a letterpress handbill nailed to a barn-board wall.
Metaphor:    A small-town print shop's show bills, posted on the side of a barn.
Signature:   The Live page is a wall of handbills. Upcoming shows hang fresh;
             every show already played stays up with a PLAYED stamp.
Emotion:     Walking up to the venue wall on a Saturday night.
Motion verb: Press. Bills are slapped onto the wall, stamps come down, buttons
             ink from the bottom and push into the sheet.
Screenshot:  The "Wanted: you at my shows" bill beside the next-show bill.
```

**Anchor (why it cannot be moved to another act):**

1. Paul made his own "WANTED: you at my shows" poster. The site's hero is that poster, set in type.
2. Every photo of him is shot against weathered barn boards. The wall is his wall.
3. His rule for the Live page is that no show is ever deleted, so venue owners can see the record. A wall where old bills stay up is that rule made visible.

Concepts weighed and set aside: the Erie Riders as a posse with a trail map of Northeast Ohio (kept only as the roster of portrait bills on the Band page), and the double album's four sides as the site's structure.

## Palette

| Role | Hex | Use |
|---|---|---|
| Board | `#2b1e15` | The wall, the ground of every page |
| Beam | `#150e09` | Header and footer |
| Paper | `#eadcbf` | Bills (deep `#d8c69f` for played shows, newsprint `#efe8d8` for clippings) |
| Ink | `#1b1410` | Type on paper (soft `#54463a` for secondary lines) |
| Rust | `#b5482a` | Stamps and the main button (deep `#93361b` for small rust type on paper) |
| Cream | `#f2e7d0` | Lettering painted on the boards |
| Amber | `#e9a877` | Accent lettering on the boards, keyboard focus |

Rust text on the dark boards fails contrast, so accents on wood are amber and accents on paper are deep rust.

## Type

- **Besley** (Clarendon slab, variable 400 to 900, plus italic): headlines in Black caps, and all body text.
- **League Gothic** (condensed wood gothic): dates, labels, nav, buttons.
- **Rye** (ornate): the word "Wanted" and the 404 only. Paul's own poster uses this kind of face.

All three are self-hosted woff2 in `public/fonts`. Bills are set like broadsides: stacked lines that change face and size, separated by double rules.

## Grid and rhythm

12 columns, 1240 px max, 20 to 32 px gutters. Bills hang off level by under 2 degrees and never share a tilt with their neighbour. Sections alternate between paper (bills) and lettering painted straight on the boards, so no two neighbours use the same layout family.

## Shape

Square corners everywhere. Paper has no radius; buttons are wood blocks with a hard offset shadow.

## Motion

One ease, `cubic-bezier(0.2, 0.9, 0.25, 1)`.

- **Slap:** a bill lands 9% large and 3.5 degrees crooked, then settles (0.55 s, 70 ms stagger).
- **Sway:** bills on a single nail drift half a degree either way, slowly, at rest. This is the idle state.
- **Press:** buttons ink from the bottom up and move 2 px into their shadow; active bottoms out.
- **Lift:** a bill that is a link straightens and comes 5 px off the boards.
- **Stamp:** PLAYED and NEXT UP come down from 1.9x.

Under reduced motion nothing animates and every bill is simply in place.

## Composition

```
HOME
+--------------------------------------------------------------+
| beam: logo            BAND LIVE MUSIC ...            socials |
+--------------------------------------------------------------+
|  +----------------+      painted on the boards:              |
|  |    WANTED      |      "Country. Folk. Southern rock."     |
|  | you at my shows|      +-----------+   +--------------+    |
|  |   [ photo ]    |      | NEXT SHOW |   | NOMINEE      |    |
|  |   PAUL CODY    |      | date      |   | Best Country |    |
|  | & Erie Riders  |      | venue     |   | Vote         |    |
|  | [Hear] [Dates] |      +-----------+   +--------------+    |
|  +----------------+                                          |
+--------------------------------------------------------------+
| awards flyer pinned up, with the vote button                 |
| record sleeve with the disc sliding out | OUT NOW bill       |
| THE SOUND: a wide broadside, names set as wood type          |
| NOW SHOWING: the video in a frame, caption tag               |
| IN THE PRESS: five newsprint clippings at odd angles         |
| the cornfield title film                                     |
+--------------------------------------------------------------+

LIVE
  painted heading
  [ NEXT UP, large bill ] [ bill ] [ bill ]
  [ bill ] [ bill ]
  Previously played: smaller, darker bills, each stamped PLAYED
  Booking bill | Paul's own Wanted poster
```

## Owner requests kept

- The awards nomination sits at the top of the home page (Paul, Dec 3 2026). It is a bill in the first screen and the full flyer directly below.
- The hero photo is the shot Paul asked for (green guitar against the planks), now printed on the Wanted bill.
- The cornfield title film stays just above the footer.
- No show is ever removed from the Live page.

## Genericness test

A generic "western band site" lands on a dark page, a rope border, a sepia hero and a star icon. Changed here: no ropes, stars, horseshoes or cactus; the western feel comes only from print-shop type, real paper and his barn wall. The hero is a typeset bill, not a photo with a headline over it.
