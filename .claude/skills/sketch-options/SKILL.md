---
name: sketch-options
description: Draw the options of a UI, animation or interaction choice as separate screens on one options page under sketches/ for Tu to review, instead of asking him questions. Use whenever a look, motion, timing, layout, tap or screen-flow choice has two or more sensible options. Not for rules, numbers or code structure.
---

# Drawing options on an options page

Tu decides UI, animation and interaction by looking, not by reading a question. The precedent is the
map 1 looks page (`sketches/evenings/looks.html`, 2026-11-17): the options side by side over the same
scene, and he picked C. Do that instead of asking.

## Steps

1. **One screen per option, one page.** Make a single self-contained HTML file under `sketches/`
   (for example `sketches/<topic>/options.html`). Each option is its own phone-sized screen, labelled with a
   letter and one line saying what differs. If the thing exists today, option A is today's look.
   Every option shows the **same scene**, so only the option varies. Take values from the sketch's
   code, not memory.
2. **Motion.** An animation option is a looping CSS animation and must also read with animation off:
   the base style is a still of its key moment. Keep a page to 6 options or fewer so they fit side
   by side.
3. **Check it.** Open the page with the `browser-check` skill at phone size and look at it before
   publishing.
4. **Check what the sketch link holds.** The link shows one page at a time. If it holds a sketch Tu
   has not played yet, do not publish over it: tell him, and ask whether to wait or to publish a
   second page. `STATE.md` says which sketch is unplayed.
5. **Publish** to the sketch link as `CLAUDE.md`, "Publishing sketches", says, read the live page
   back, then reply in one line, for example "Options page: A–D, four slam finishes, published.
   Pick one, or a mix." Then stop. Do not build or pick one yourself.
6. **After the pick:** build the chosen option into the sketch if asked, and offer to log the
   decision per the DECISION protocol.

If you stop before publishing, say plainly that the link does not show the options yet.
