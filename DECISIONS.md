# Decision Log — Casual Roguelike Autobattler

> **What this file is:** an append-only history of decisions and their rationale.
> **Rules:** never edit or delete an existing entry; only add new ones. Newest at the top.
> **When to read it:** only to answer a "why did we decide X?" question — grep it, don't read top-to-bottom. The current state lives in [STATE.md](STATE.md), not here.
> **Appending:** use the `decision-log` skill — it carries the format, the word budget, and the rules that keep entries grep-safe.
> **Archive boundary:** entries below the `ARCHIVE` rule predate the 2026-07-18 pivot and describe a superseded game design (hex grid, elevation, deploy zones, timed ultimate, fog-of-war, 5-heroes-plus-bench). Read them as history, not live rationale.
> **Before trusting a hit:** check the dropped-systems list below, then search the hit entry's title; a later entry's **Replaces** may have overturned it.
> **Tags:** `[game]` is what the player gets (rules, numbers, units, UI, art). `[workflow]` is how we work (context files, skills, logging, process). List one kind with `^## .*\[workflow\]`.
>
> Entry format: `## [YYYY-MM-DD] [game|workflow] Title` → **Decision** / **Why** / **Replaces**.
>
> **Dropped systems** (a hit on one of these is history, not live rationale; the list is not exhaustive, and unlike entries it is edited in place):
> - The pillars A to D, removed 2026-12-18: [the removing entry](#2026-12-18-game-the-pillars-are-removed-the-verified-list-is-rebuilt-from-the-map-lines-and-what-is-true-about-tu). Older entries that cite a pillar are history.
> - The whole roguelike autobattler prototype (squads, chains, runes, armies, runs, the design canvas), dropped 2026-12-18: [the dropping entry](#2026-12-18-game-the-roguelike-autobattler-prototype-is-dropped-the-map-discovery-sketches-are-the-project). Every entry below that rests on it is history.
> - Merge heroes, dropped 2026-10-23: [the dropping entry](#2026-10-23-game-merge-heroes-are-dropped-variety-that-arrives-late-and-by-luck-is-not-a-new-hero-or-weapon). It overturns the entries of 2026-10-19, 2026-10-20 and 2026-10-21 that rest on merge heroes.
> - Six named heroes and the 5-fight run, replaced 2026-09-23: [three roles and a 20-round run](#2026-09-23-game-three-roles-and-a-20-round-run-replace-six-named-heroes-and-a-5-fight-run).
> - The cross-run Collection, dropped 2026-10-02: [entry](#2026-10-02-game-the-cross-run-collection-is-dropped).
> - Flinch, cut 2026-09-19: [entry](#2026-09-19-game-flinch-is-cut-built-measured-found-nearly-inert).
> - CLOCK and WOUNDED, removed 2026-08-27: [entry](#2026-08-27-game-clock-and-wounded-removed-entirely--a-progress-keyed-tax-cannot-be-a-burst-tax).
> - Fatigue pips, replaced by eyes 2026-10-14: [entry](#2026-10-14-game-fatigue-is-shown-as-eyes-on-the-body-not-as-pips).
> - The shield screen, dropped 2026-10-15: [entry](#2026-10-15-game-the-fight-screen-shows-only-what-the-fight-needs-and-the-shield-screen-is-dropped).
> - The post-win round summary screen, dropped 2026-10-16: [entry](#2026-10-16-game-the-post-win-round-summary-screen-is-dropped).

---

## [2026-12-18] [workflow] Work now lives on main; the dev/merge-heroes branch is deleted

- **Decision:**
  - `main` is now the one branch; it was fast-forwarded to the tip of `dev/merge-heroes`, so no history was rewritten.
  - `dev/merge-heroes` is deleted, locally and on GitHub.
  - Other old branches (`dev/parallel`, `claude/term-explainers-frame9`) are untouched.
- **Why:**
  - Tu: "remove the branch and push again. I want it to be main now."
  - The prototype that `main` carried is dropped (DECISIONS 2026-12-18), so nothing on `main` needs protecting.
- **Replaces:**
  - Settles "merging to `main` is not decided" in STATE.
  - The GitHub Pages deploy file went with the prototype; the already-deployed page is not removed by this.

## [2026-12-18] [game] The pillars are removed; the verified list is rebuilt from the map lines and what is true about Tu

- **Decision:**
  - All four pillars are removed from `BETS.html`: the fight moment, my choices, coming back, and the parked pick-up-and-play.
  - The verified list becomes one flat list, and bets no longer carry a pillar tag.
  - New pillars come later, proposed from what Tu felt playing the companions and fight sketches; adding them is Tu's call.
  - Overturned verified lines: the big payoff is rare; spectacle only when the payoff is real; every HP loss has a visible actor and cause; RNG alone fails "claim as mine"; a real decision brings new options; watching with no real choice reads as idle.
  - Removed with parked pillar D: "A term is explained where the player first meets it" and "a first-time player reads the game unprompted".
  - Kept, unchanged: the five map lines, and what is true about Tu (chance alone stops holding him; a solved build stays solved; runs or no runs; a fun fight moment alone; he stays while new things are left to find).
- **Why:**
  - Tu: "Remove these pillar. With the new genre it seems I need to re-build from scratches."
  - Tu chose all four pillars, new ones later from play, and dropping the six old lines too.
  - The pillars came from the dropped prototype (DECISIONS 2026-12-18).
- **Replaces:**
  - Overturns the pillar entries and the six verified lines above; the "Dropped systems" list in the header names this entry.

## [2026-12-18] [workflow] Look, motion and tap options are drawn as a page on the sketch link; the design canvas, CHEATSHEET and REFERENCE are retired

- **Decision:**
  - The "draw, don't ask" rule stays, but options are drawn as one page of side-by-side screens under `sketches/`, published to the sketch link, like the map 1 looks page.
  - The design canvas, `CHEATSHEET.md` and `REFERENCE.md` are retired with the prototype; so are the skills that kept them current.
  - An options page never overwrites a sketch Tu has not played yet.
- **Why:**
  - Tu picked "On the sketch page" when asked where options should be drawn.
  - The canvas held only prototype screens.
  - The sketch link holds one page at a time, and the companions sketch there is still unplayed.
- **Replaces:**
  - The canvas parts of the 2026-10-16 "draw, don't ask" setup; the rule itself stays.

## [2026-12-18] [game] The roguelike autobattler prototype is dropped; the map-discovery sketches are the project

- **Decision:**
  - Tu officially gives up the roguelike autobattler prototype.
  - The map-discovery sketches under `sketches/` become the main work.
  - The prototype's code, design canvas, cheatsheet, reference file, archive and logs are deleted; git history keeps them.
  - Overturned verified lines (they rest on chains, runes, runs and armies): lead moment in plain runs, rune synergy, runes with skills, long chains, naming a chain's cause, best squad can lose, a run grows, a run never ends unchangeable, army re-skin, army runes, lasting progress between runs.
  - Kept verified lines, because they hold for any game: the big payoff is rare, spectacle needs a real payoff, every HP loss has a visible cause, RNG alone fails "mine", a real decision brings new options, watching with no choice reads as idle, and the Pillar C and map lines.
  - Prototype bets, tuning targets and parked run lines are removed from `BETS.html`.
- **Why:**
  - Tu: "Drop all works relate to the old prototype. I officially give up that idea."
  - Tu: "Now I want to focus on the map discovery idea on the sketches. Make that the main one."
  - Tu chose to keep the general lessons after the overturned lines were listed to him.
  - Fits the seed and the real-time fight he controls (DECISIONS 2026-12-18).
- **Replaces:**
  - Overturns the prototype entries listed above; the "Dropped systems" list in the header names this entry.
  - Settles "the prototype is kept but not built on" in STATE.

## [2026-12-18] [game] New bet, second in the test order: a real-time fight I control makes the map more fun to come back to

- **Decision:**
  - New bet under pillar A: a real-time fight I control, where I can dodge what I see coming, makes the map more fun to come back to.
  - The other way: no fight; the map is only discovery and puzzles.
  - It ranks second, after the companions bet, which is built and needs only one play.
- **Why:**
  - Tu said yes to Claude's proposed line and spot: "yes it should".
  - It rests on the two fight entries below: Tu controls his fighter like Hades, and the fun is dodging in real time.
- **Replaces:**
  - Nothing.

## [2026-12-18] [workflow] The seed sits right under the Objective in BETS.html, held fixed for 1 month

- **Decision:**
  - The seed gets its own line in `BETS.html`, right under the Objective.
  - It is held fixed for 1 month, until 2027-01-18; until then, every bet and sketch serves it and none reopens it.
- **Why:**
  - Tu picked Claude's proposed spot: "Yes right under objective."
  - Tu set the length: "Just state 1 month".
  - The sourced research of 2026-12-18: the makers of Tu's masterpieces kept one seed while every detail changed.
- **Replaces:**
  - Nothing.

## [2026-12-18] [game] A fight is fun when I control the situation in real time and can dodge; one button is enough

- **Decision:**
  - The fun of a fight is controlling the situation in real time: if I see a hit coming, I can get out of the way.
  - A simple input is enough: running around with one-button fighting, like Archero, is good.
  - This is how a fast fight fits the Setup's "simple and relaxing": simple to control, not slow.
- **Why:**
  - Tu: "Running around with 1 button fight like Archero also goods."
  - Tu: "What makes the fight fun may lies in a feeling that I can control the situation in real time."
  - Tu: not like "I know it would hit me but I have no way to dodge it" in a turn-based game.
- **Replaces:**
  - Settles the open question in the fight entry below about fitting the Setup line.

## [2026-12-18] [game] I control my fighter myself, like Hades; the camera is neither full 3D nor flat side-on

- **Decision:**
  - Tu controls the fighter himself, like Hades, not creatures that fight on their own.
  - Full 3D like Zelda is too much: Tu is not a 3D fan.
  - Pure side-on 2D like Hollow Knight feels too stuck for the maps, lacking depth.
  - Not settled: how much 3D or 2D the view uses; it is balanced while making the game, case by case.
- **Why:**
  - Tu: "Yes just like Hades. Being like Zelda is a bit too much as I'm not really a 3D fan."
  - Tu: "But pure 2D like Hollow knight feel a bit too stuck for the maps, lacks of depth maybe."
  - Tu: "I need to balance the 3D or 2D view things while making the game depend on the situation."
- **Replaces:**
  - Settles the open question in the fight entry below about what "free" means.

## [2026-12-18] [game] The fight on the map is fast and as free as possible, not turn-based or card-based

- **Decision:**
  - Besides discovery, the thing Tu wants to do on the map is fight.
  - The fight is fast and as free as possible.
  - Turn-based and card fights are out: they are slow and limit how you fight.
  - Not settled: whether "free" means Tu controls the fighter himself, or his creatures fight on their own as in an autobattler.
  - Not settled: how a fast fight fits the Setup line "simple and relaxing, asks for little attention on a tired evening".
- **Why:**
  - Tu: "The rest is what else should I do on that map. I always prefer a fight, a fast pace and as free as possbile one."
  - Tu: "Not really a fan of turn base or card game because it slows and how you fight is limited."
  - It fits his 2026-12-16 Botworld note: Pokemon's turn-based fight gets boring, and as a child he wondered if Pokemon fighting freely would be cooler.
- **Replaces:**
  - Nothing yet; the "no fights for now" of 2026-11-04 stands until a fight is chosen as the next thing to build.

## [2026-12-18] [game] The seed is map discovery: reaching a place I know is there through a series of smart moves, free on every terrain

- **Decision:**
  - Tu picks map discovery as the seed of his masterpiece: the one idea held while everything else may change.
  - The feeling: a place I know is there, and the joy of unlocking it through a series of smart moves.
  - Going freely over every kind of terrain is part of the seed.
  - Its root is older than this project: a map Tu has been obsessed with since childhood.
  - Still open: what else the player does on the map (see the fight entry above).
  - Not settled: where the seed sits in `BETS.html`, and how long it is held fixed.
- **Why:**
  - Sourced research on Tu's seven masterpieces (2026-12-18): each was found through years of small steps, but around one seed, often vague, that stayed while details changed.
  - Tu: "Then I get more confidence about the sketches."
  - Tu: "I'm always obsess with a map from my childhood, imagining on any place in that map, going freely on every terrain."
  - Tu: "The joy of unlocking a place I know it's there by making a series of smart moves makes me feel good."
  - It agrees with the four verified map lines in `BETS.html` (pillar C).
- **Replaces:**
  - Qualifies [2026-11-17 "improving one idea step by step doesn't give one"](#2026-11-17-workflow-tus-lost-belief-comes-from-having-no-picture-of-the-whole-masterpiece-improving-one-idea-step-by-step-doesnt-give-one): step-by-step work can lead somewhere once one seed is held; what was missing was the seed.

## [2026-12-18] [game] The first bet is dropped after one fair play; a new creature must mean a new way to play, not just new content

- **Decision:**
  - The bet "seeing things I don't have yet, and roughly what they could be, pulls me back" is dropped, not retried.
  - The test was fair: the hint showed and nothing hid it, and it did not pass.
  - It taught a standard, now a verified line under pillar C: a hint of more content makes Tu curious about the next map but does not bring him back; a new thing must play differently.
  - A new bet replaces it, first in the test order (Claude's proposed spot; Tu moves it if he wants): a new creature means a new way to play, not just new content, and the same obstacle can be passed several ways.
  - It is tested by `sketches/companions/`.
- **Why:**
  - Bets are played once and dropped when they fail a fair test; "two more tries" in the entry below was wrong, tries belong to tuning targets.
  - Tu: "It just introduce more content for the new map. And the play might still the same."
- **Replaces:**
  - The line "it gets two more tries" in the entry "First bet, try 1 played" below.
  - The first bet in `BETS.html`.

## [2026-12-18] [game] A creature's ability is used as "same obstacle, many solutions", on the map only; built as a new throwaway sketch

- **Decision:**
  - Several creatures can get past the same obstacle, each in its own way; Tu chooses who goes with him.
  - Tu picked this over fights deciding which creature is cooler, and over walking abilities used everywhere.
  - It stays on the map with no fights, so "no fights for now" (2026-11-04) stands.
  - It is built as a new sketch, `sketches/companions/`; the evenings sketch is left as it is.
  - Tu starts by picking one of three companions; each way through a wall leaves something different behind.
- **Why:**
  - Map sketch 5 added five walking moves and Tu found it plain; "adding more moves is not scalable" (2026-11-04).
  - Tu's examples, a Pokemon's different ability and Hades' weapons, are abilities he can compare by using them.
  - Tu picked the option marked recommended when asked where an ability should be used.
- **Replaces:**
  - Nothing.

## [2026-12-18] [game] First bet, try 1 played: curious about map 2, but "the plainest way"; the concept itself must show there is more to play

- **Decision:**
  - The first bet is played once and does not pass; it gets two more tries.
  - The hint made Tu curious about map 2 and look forward to it, so the fair test held.
  - It is not enough: it only promises more content for a new map, and the play might stay the same.
  - What would pass: the concept itself shows there is more to try, and a new thing plays differently, as Pokemon abilities and Hades weapons do.
  - Nobody has to say there will be new weapons; looking at the game he should believe it is fun and different from what he has.
- **Why:**
  - Tu: "It's like the plainest way of doing that. But it just introduce more content for the new map."
  - Tu: "The play might still the same which I would get bored after just a few time trying."
  - Tu: "The Pokemon is not just a new pokemon. It's ability is different, and I really want to catch one to try their new abilities."
  - Tu: "The sole concept of the game already tell me that there would be more to try."
- **Replaces:**
  - Nothing; it reports the play of the build from the entry "For this test Claude picks the way that would surprise Tu most".

## [2026-12-17] [workflow] For this test Claude picks the way that would surprise Tu most and builds it; no options are drawn

- **Decision:**
  - For the "things I don't have yet" bet, Claude weighs the ways, picks the one most likely to surprise Tu, and builds it into map 1.
  - No options are drawn on the canvas for this one.
  - This is a one-off; the canvas rule for other look, motion and tap choices stands.
- **Why:**
  - Tu: "don't draw me option to pick. Assess the best options that could surprise me, base on what you've known about me and build one for map 1".
  - Showing the options first would give the surprise away, and surprise is what the bet tests.
- **Replaces:**
  - Nothing; it sets aside the "draw, don't ask" rule for this one test.

## [2026-12-17] [game] New first bet: seeing things I don't have yet, and roughly what they could be, pulls me back the next evening

- **Decision:**
  - New bet under pillar C, first in the test order (Claude's proposed spot; Tu said "add it").
  - The bet: seeing things I don't have yet, and roughly what they could be, pulls me back the next evening.
  - The other way: everything stays hidden, so each find is a pure surprise.
  - It differs from the verified line "Tu stays while real new things are left to find": that line says new things must exist; this one says the game must show him they exist before he finds them.
  - The test is map 1 of the evenings sketch with something unseen shown before its end.
- **Why:**
  - Tu picked the cause "the game shows nothing still to come" (DECISIONS 2026-12-17, entry below).
  - Tu: "It provide in my mind a model of things I could expect to have if continue to play, so I would try to see what it is."
- **Replaces:**
  - Nothing.

## [2026-12-17] [game] "Not good enough" is "Is that all it has?" at the end of map 1; the cause is that the game shows nothing still to come

- **Decision:**
  - The gap: map 1 is fun and Tu pushed to finish it, but at the end he thought "Is that all it has?"
  - He expected maps 2 onward to be the same idea with new puzzles that would run out.
  - Of three causes, Tu picked: the game shows nothing beyond what he has already met.
  - Not picked: the game has only one idea; he was being pessimistic and map 2 would feel new.
  - A simple core idea is fine; what brings him back is a picture in his head of things still to get.
  - Map 1's end screen shows only the followers he already has (`sketches/evenings/index.html`).
- **Why:**
  - Tu: "the moment I completed it I also feel the not good enough. I thought 'Is that all it have?'"
  - Tu: "As in Pokemon, I know that the concept is catching pokemon, train them and take them to a fight."
  - Tu: "But each kind of pokemon, the long list of hidden one, their power, the unseen map makes me want to continue another night."
  - Tu: "It provide in my mind a model of things I could expect to have if continue to play, so I would try to see what it is."
- **Replaces:**
  - Nothing; it names the "not good enough" of 2026-12-16.

## [2026-12-16] [game] What pulled Tu in each yes video: a promised story with unknown gameplay, two things in one game, a fight he doubts works

- **Decision:**
  - The picture of the masterpiece starts from three pulls, one per yes game, in Tu's own words.
  - Sky: the music and the movie-like opening, familiar from Ghibli, promise a good story.
  - Sky: what is left is curiosity about the gameplay; plain gameplay would let it down.
  - Oceanhorn: seeing a fight and a puzzle solved in the same game; either alone is "just an average game".
  - Botworld Adventure: the autobattler fight, not the Pokemon theme; he asks "does this really work?"
- **Why:**
  - Tu on Sky: "If the gameplay is plain, then it's nothing like a visual novel."
  - Tu on Oceanhorn: "Each of them when standing alone is just an average game. But combine them in one makes me feel interesting and want to try."
  - Tu on Botworld: Pokemon's turn-based fight is familiar but gets boring, with limited interaction and variance.
  - Tu on Botworld: an autobattler fight is more varied yet simple enough for mobile, "a good idea".
  - Tu on Botworld: as a child he wondered if Pokemon fighting freely, as in the anime, would be cooler.
- **Replaces:**
  - Nothing; this is the "what made him say yes" step of the 2026-11-17 plan.

## [2026-12-16] [game] Store-video reactions: yes to Sky, Oceanhorn and Botworld Adventure; no to the other five

- **Decision:**
  - Yes: Sky: Children of the Light, Oceanhorn, Botworld Adventure.
  - No: Stardew Valley, Alba: A Wildlife Adventure, Monument Valley, Slay the Spire, Townscaper.
  - Added from memory: Rune Factory 4, a game he was deep into about 20 years ago.
  - Why he came back to Rune Factory 4 daily is vague now; it goes to the moments collection.
- **Why:**
  - Sky: the opening makes him curious about the world and the character, like Hollow Knight; the music sounds like Ghibli.
  - Oceanhorn: he likes puzzle mixed with fighting; "truly Zelda-like".
  - Botworld Adventure: a Pokemon-like game with autobattler combat; he wants to see how far the idea gets.
  - Stardew Valley: too slow, the art is outdated with spiky 8-bit motion, and it reads as a Harvest Moon clone; he would play it only if the gameplay were extremely excellent.
  - Alba: the art is too childish, wildlife does not interest him, the gameplay looks nothing special.
  - Monument Valley and Slay the Spire: he has played them and nothing is left to explore, so those two "no" answers are not a taste no.
  - Slay the Spire also: the art is too simple and cards are not his preferred way to interact.
  - Townscaper: light and interesting, but the video suggests nothing more than that.
  - Rune Factory 4 beat Harvest Moon for him: smoother art, music "as good as Pokemon", and more combat than farming.
- **Replaces:**
  - Nothing; this is the answer step of the 2026-11-17 plan.

## [2026-12-16] [game] Map building pauses; more map or more kinds of puzzle will not fix "not good enough"

- **Decision:**
  - Map 2 of the evenings sketch is not built for now; the sketch waits as it is.
  - A bigger map or more kinds of puzzle is not the fix for the sketches feeling not good enough.
  - Tu goes back to finding what he wants before the next sketch is built.
- **Why:**
  - Tu: "I've already played test the game before. And it still feels not good enough."
  - Tu: "My guts feeling tell me that expand the map more or create more kind of puzzle can't help."
  - Tu: "That's why I'm returning to find what I want now".
- **Replaces:**
  - Nothing is overturned: the verified map lines stay, and the evenings tuning target stays open but paused, its third try unplayed.

## [2026-11-17] [workflow] The picture of the whole masterpiece starts from real games Tu reacts to, not from written guesses

- **Decision:**
  - Tu watches the store page video of each game below on his phone, about 2 minutes each, in a later session.
  - For each he answers only "Would I want to play this tonight? yes / no", with no reasons and no judging whether it fits the project.
  - He adds any other game that comes to mind while watching.
  - The list: Stardew Valley, Alba: A Wildlife Adventure, Monument Valley, Sky: Children of the Light, Oceanhorn, Botworld Adventure, Slay the Spire, Townscaper.
  - For each "yes", Claude then asks what in the video made him say yes; the picture of the masterpiece starts as "like this game, but with…".
- **Why:**
  - Claude's three written first-evening guesses (a seasonal valley, a hero's road, an island brought back to life) gave nothing: "Nothing trigger me. I have a hard time even imagine the game you are describing" (MISTAKES 2026-11-17 #2).
  - Tu can picture a real game at once; reacting is easier than imagining.
  - Tu: "log that in decision and state. I will do that in another sesion"
- **Replaces:**
  - The three written guesses as a way to picture the whole.

## [2026-11-17] [workflow] Tu's lost belief comes from having no picture of the whole masterpiece; improving one idea step by step doesn't give one

- **Decision:**
  - Of three possible causes, Tu picked: he can't picture the whole masterpiece yet, so no step feels like getting closer.
  - Picking one idea and improving it bit by bit was meant to lead there; the more rounds he does, the less he believes it will.
  - The other two causes (this round only fixed what was broken; his plays spent finding Claude's mistakes) were not picked.
- **Why:**
  - Tu: "2, I can't picture the whole masterpiece yet."
  - Tu: "I initially thought picking an idea and work on improving it can gradually get me there. But the more I do it, the more I feel less confident. It feel like I'm forever tuning on a thing that doesn't work"
- **Replaces:**
  - Nothing yet; how to get a picture of the whole is not decided.

## [2026-11-17] [game] A seed is drawn with a little bud coming out of it

- **Decision:**
  - The seed on the map shows a tiny bud growing out of it, so it reads as something that can grow.
  - The plain golden seed and the acorn are both dropped.
- **Why:**
  - Tu on the small plain seed: "the seed looks like a golden egg."
  - Tu on the acorn: "it makes me feel like it can not grow at all. How about a seed with a little bud coming out of it?"
- **Replaces:**
  - Nothing logged; the earlier seed drawings were never decisions.

## [2026-11-17] [game] Things on the map keep their real-life sizes next to each other

- **Decision:**
  - A bush is drawn clearly smaller than a grown tree, and a seed much smaller than a bush.
  - The rope post is no taller than a tree.
- **Why:**
  - Tu: "Right now the size doesn't look realistic. A bush has the same size with a grown up tree as well as a seed on the ground."
- **Replaces:**
  - The sizes in the look C entry below; the standing-up look and shadow stay.

## [2026-11-17] [game] Things to use stand up out of their square with a shadow; no name labels on the map

- **Decision:**
  - Tu picked look C for all three on the map 1 looks page: the bushes, the seed and the pulled-up bridge stand up out of their square with a shadow, like the lone tree.
  - The bridge crossing gets a dirt path on both banks that stops at the river, and the bridge is drawn tilted up, tied by a rope to the post.
  - No name label on the map (look D), not even the first time a thing is seen.
- **Why:**
  - Tu: "A 3D-like with shadow can describe an object more accurately than a pure flat image."
  - Tu: "Adding text is too obvious and can make user pay more attention to that object than they need which also ruin the puzzle solving exp."
- **Replaces:**
  - The flat in-square looks of brambles, seed, rope post and pulled-up bridge in the evenings sketch.

## [2026-11-17] [game] Everything I can use looks like what it is, so I can guess what it does

- **Decision:**
  - This joins the verified list under pillar C as a quality standard every map is checked against.
  - Proof: the reworked map 1, where unrecognisable things turned every solve into luck or ruling things out.
- **Why:**
  - Tu: "In Zelda BotW, it's all well-designed in look so I know which one is which."
  - Tu picked "Yes, add it".
- **Replaces:**
  - Nothing.

## [2026-11-17] [game] The third try is map 1 again, with new pictures

- **Decision:**
  - The last try of the 5-evenings tuning target is the same map 1 layout and puzzles, with things redrawn to look like what they are.
  - Map 2 is not built until this try is played.
- **Why:**
  - Tu picked "Map 1 again" over a new map 2, knowing he already knows map 1's answers.
- **Replaces:**
  - Nothing.

## [2026-11-17] [game] The missing smart moment is mostly the pictures; the third try waits until Tu can tell what each thing is

- **Decision:**
  - The main cause of no smart moment on the reworked map 1 is that the things to use did not look like what they are.
  - The rules themselves made sense to Tu once he was told what each thing was; fire burning bushes is easy to understand.
  - The tree looked like a tree; the brambles, seed, rope post and pulled-up bridge did not.
  - The third try of the 5-evenings tuning target comes only after each thing to use can be recognised by looking.
- **Why:**
  - Tu: "mostly A, fire burned the bushes is understanable. But I don't even know it's a bushed. With a tree I have no problem."
  - Tu: "If you describe what it is, then what I have done seems make sense to me but that's the sequence. We would try again after I know what it is."
- **Replaces:**
  - Nothing.

## [2026-11-17] [game] Reworked map 1 played: something new, but no next-map pull and no smart moment, because things don't look like what they are

- **Decision:**
  - Tu played the reworked map 1 once, to the end: something new, yes; wanted the next map, no; smart moment, no.
  - This is try 2 of 3 for the tuning target "A new map each evening, about 10 minutes, still has something new on evening 5".
  - Tu solved every puzzle, but by luck or by ruling things out, not by understanding; that gives no smart moment.
  - The brambles, the seed, the pulled-up bridge and the rope post did not look like what they are, even after he finished.
  - A beaver chewing a tree and a bridge appearing did not match what Tu knows a beaver does.
- **Map 1's hidden rules (Claude's pick, kept secret until now):**
  - Thornmouse: burn the brambles in front of its nest.
  - Highhorn: rain on the seed under the east cliff grows a tree; chew it and it leans on the cliff to climb.
  - Cliffowl: burn the brambles under the middle cliff, then chew the lone tree there so it leans on the cliff.
  - Lilyfrog: chew the lone tree into a log path, blow the cloud onto the seed so it grows, chew that tree into a second path.
  - Embermoth: chew the tree by the river into logs on land, light them, and the wind carries sparks over the water to burn the rope post; the bridge drops.
  - Moonstag: burn the brambles, rain the seed past the bridge into a tree, chew it down across the water.
- **Why:**
  - Tu: "I feel how I discover the answer is only luck or because the game restrict where I should pay attention to the mimnimum."
  - Tu: "In Zelda BotW, it's all well-designed in look so I know which one is which."
  - Tu: "if it got any harder then I couldn't imagine anything."
- **Replaces:**
  - Nothing.

## [2026-11-10] [game] Map 1 is reworked and replayed fresh before map 2; about 10 minutes a map is fine

- **Decision:**
  - Map 1 gets a new layout and new puzzles, and Tu's map 1 save is cleared; he replays it one evening before map 2 is built.
  - Helper cards say only how a helper looks, never what it does; Tu works that out by watching.
  - Every rare one needs two things used together: two helpers, or a helper plus the wind.
  - Nothing grows on water; rain only grows things on land, like a seed or a sprout.
  - The stuck sign circles over the den, not over the thing to act on.
  - About 10 minutes a map is fine; the 20-minute aim is dropped.
  - The tuning target's third question becomes "Did I have a 'that's smart' moment?".
  - The new puzzles are Claude's pick and stay secret until Tu has played.
- **Why:**
  - Tu picked all three reasons for the missing smart moment: nothing to work out, one thing at one spot, a rule that felt made up.
  - Tu: "Improve that first before moving to the next map."
  - Tu: "probably still around 10 min but that's fine. I think the length is ok."
  - Tu already knows map 1's answers, so a fix on the same layout can't be replayed fairly.
- **Replaces:**
  - "Each map is big and interesting enough for about 20 minutes" and "Map 1 needs about two and a half times map 8's content" in the 2026-11-10 five-maps entry.

## [2026-11-10] [game] Map 1 of the evenings sketch: new things and wanted the next map, but no smart moment

- **Decision:**
  - Tu played map 1 once, to the end: something new, yes; wanted the next map, yes; about 10 minutes.
  - No "that's smart" moment; the only hard part was the lily path across the pond.
  - Waiting for the wind to blow the cloud the right way felt good.
  - Rain opening a bud already on the water did not feel real; rain on a seed on land would.
- **Map 1's hidden rules (Claude's pick, kept secret until now):**
  - Emberfox sets dry brambles next to it alight; with wind, fire runs downwind and sparks jump one square to the next dry thing.
  - Gnawly chews down a lone tree you walk into; it falls away from you as a log, or leans on a cliff to climb.
  - Drizzle rains on the square you just left; with wind it is blown two squares downwind; rain grows sprouts into vines, buds into pads, stumps back into trees.
  - Highhorn: a chewed tree leaning on the cliff. Cliffowl: the cloud blown over a sprout up on the cliff.
  - Lilyfrog: the cloud blown over the lily buds, one at a time. Embermoth: sparks carried over the river to burn the rope post and drop the bridge.
  - Moonstag: past the bridge, a tree chewed down into the water as a log path.
- **Why:**
  - Tu: "1. Yes. 2. Yes. 3. No probably still around 10 min but that's fine."
  - Tu: "spilling water on some pink thing already on water and its grow sounds not really real. Water something like a seed on the land is ok."
- **Replaces:**
  - Nothing.

## [2026-11-10] [game] Five maps, one per evening, about 20 minutes each; creatures you catch follow you and act by their own rule

- **Decision:**
  - The 5-sittings target is five different maps, one per evening, not one map played five times.
  - Each map is big and interesting enough for about 20 minutes.
  - Creatures you catch follow you, act by their own rule (as the map 8 ram did), and carry over to the next map.
  - Each map adds its own world thing that works by a rule you guess by watching, a little like weather.
  - Maps are built one at a time: Tu plays one, then the next is built.
  - Map 1 needs about two and a half times map 8's content; Tu finished map 8 in under 10 minutes.
  - As with map 8, Claude picks each map's rules and keeps them secret until Tu has played.
- **Why:**
  - Tu: "Let's go with 2. Add a little of 1 but I don't want the same map. Should be different map with new thing."
  - Tu: "Maybe 5 sittings worth 1 map and each map should be large and interesting enough make me stay for about 20 min."
  - Both of Tu's map 8 smart moments came from working out what the ram does.
  - A new map alone is not enough (2026-11-04); here each map also brings new ways to reach places and finds worth having.
- **Replaces:**
  - The tuning target line "The map holds at least 5 sittings before nothing new is left" in `BETS.html`.

## [2026-11-10] [game] The 5-sittings map target is worked on next, ahead of "less to keep in my head"

- **Decision:**
  - The next work is the tuning target "The map holds at least 5 sittings before nothing new is left".
  - It goes ahead of the bet "Less to keep in my head makes it more relaxing, not duller", whose written test needs the prototype.
  - The bets written for the prototype (picks, fights, armies) keep their place in `BETS.html` but wait.
- **Why:**
  - Tu: "Let's do number 2."
  - The map is the direction that has passed its bets; the prototype is no longer built on (2026-11-02).
  - "Less to keep in my head" has no test that fits a sketch or a game Tu plays yet.
- **Replaces:**
  - Nothing; the order of the bets list is unchanged, only what is worked on next.

## [2026-11-10] [game] The idea bet passes on map 8's replay: a find is fun when using it needs an idea I didn't have before

- **Decision:**
  - Tu replayed the fixed map 8 once, to the end: two "that's smart" moments, never stuck long enough to stop enjoying it.
  - That meets the Pass line, so the bet moves to the verified list under pillar C.
  - Tu: it felt "a little bit better" than plain; still a little plain is not a fail of this bet.
- **Map 8's hidden rules (Claude's pick, kept secret until now):**
  - The ram charges at Tu from anywhere it can see him, and splinters wood it runs into.
  - The ram follows the same height rule as Tu: no charge, hit or break across a height change without a ramp.
  - The sea comes in and goes out over the sand flats; a plank on the flats rides up on a high sea.
  - The carry helper picks up planks and puts them down, at your feet or across narrow water; the glide helper glides down from anywhere high.
  - Burrlamb (in the pen): ride a plank up on the sea beside the ridge, or let the ram splinter the crates on the stairs.
  - Isleowl (on the island): glide off a plank that rode up, or glide off the ridge.
  - Lanternray (in the wreck): only the ram breaking the boat's side, only while the sea is out.
- **Why:**
  - Tu's moment 1: "I discovered that the goat still look at my direction and charge even when he was out of sight."
  - Tu's moment 2: "I could go far behind the wooden box to make him hit one of the box to break it and got me inside."
  - Both are guesses about how the world works, then tested: the Zelda shape from the 2026-11-07 entry.
- **Replaces:**
  - Nothing; it closes the idea bet the 2026-11-07 entries kept open.

## [2026-11-07] [game] Map 8's first sitting was not a fair test; heights get one rule for everyone, and the bet's third try is replayed on the fixed map

- **Decision:**
  - Tu played map 8 once: one "that's smart" moment, but stuck long enough to stop enjoying it.
  - Tu says the stuck part was unfair, so the sitting does not count as a pass or a fail.
  - The idea bet stays open; the replay on the fixed map 8 is still try 3, not a fourth try.
  - Heights follow one rule for everyone: you, the ram, planks and crates all change height only by a ramp.
  - Anything that is up looks up the same way as the hill: light top edge, dark face, shadow.
  - The old wreck is drawn and worded as a wooden boat, so "the ram breaks wood" has something on screen behind it.
  - The ram's charge always shows what it runs over and what it splinters.
  - Map 8's hidden rules stay unlogged, because Tu replays it.
- **Why:**
  - Tu: "I cannot go from the ground to the wooden plate when the tide is up, that's ok. But why does the goat can?"
  - Tu: "Overall the height layer design is very confusing which make the puzzle overy complicated in a bad way. I feel like it was unfair to me."
  - Tu: "How could I know the aggresive goat can break the things (I don't even know what it is) on the sea."
  - Found in the code: the ram checked "is Tu there?" before it checked height, so it butted him across an edge.
  - The check script never tried the ram across a height change (MISTAKES 2026-11-07 #2). It does now.
  - BETS rule: a bug or something Tu could not see does not count as a fail.
- **Replaces:**
  - Nothing; it adds to the entry below, whose plan the sitting followed.

## [2026-11-07] [game] Map 8's world rules are Claude's pick and stay hidden from Tu; a rare find needs a guess about the map, used with a move

- **Decision:**
  - Claude picks map sketch 8's world rules and puzzles without asking Tu, and keeps them secret from him until he plays.
  - The plan carries the rules below a spoiler line; Tu does not read it.
  - The idea bet's fair test changes from "a new use of a move I hold" to "a guess about how something on the map works, used with a move I hold".
  - Map 8 combines a new move with things in the world, so a place can be solved more than one way.
  - The rules and answers are logged after Tu plays, not before.
- **Why:**
  - Tu: "Yes. You can just do it normally in your plan and don't ask me. I won't read it."
  - Tu: "Yes. But you can combine both, a new move and things to use in the env to build vary solutions."
  - In his Zelda moments the answer came from things in the world, not from a move (entry below).
  - Showing an answer before play spoiled the map 7 dam (MISTAKES 2026-11-04 #6).
- **Replaces:**
  - The idea bet's old "Fair test when" line in `BETS.html`.

## [2026-11-07] [game] Tu's Zelda moments pin the smart moment: the world works by rules you guess from what you see, then test

- **Decision:**
  - Both of Tu's smart moments come from Zelda Breath of the Wild, and both are about the weather.
  - Storm: lightning killed him again and again until he guessed his metal sword and shield drew it; wooden ones kept him safe.
  - In the storm his first guess was wrong: he thought he needed a special item or ability to pass.
  - Cold: the cold drained his health; fire kept him warm.
  - In the cold he carried a lit torch from one fire and lit straw and sticks along the way, until he had explored the whole mountain.
  - Tu's read: in most games the world is a still background; here he can use it, so he watches it, guesses how it works and tests the guess.
  - Getting his own guess right is what felt smart.
  - Map sketch 8, the last try of the idea bet, copies this kind of moment.
- **Why:**
  - Tu: "I think after all the smart lie in normally in other games environment is just like some background image, static and plain."
  - Tu: "But in these game, we can interact with them, and use them to achieve our objective."
  - Tu: "We have to observe and analyze the env carefully and experiment with our assumption. The moment I got the right answer, it felt satisfying and smart."
  - The entry below said try 3 waits until "like Zelda" is pinned to a real moment Tu remembers.
- **Replaces:**
  - Nothing; it pins down "like Zelda" from the entry below.

## [2026-11-04] [game] Map sketch 7 is still plain and easy; Tu says the smart moment is moves working with the world, like Zelda

- **Decision:**
  - Map sketch 7 counts as try 2 of 3 for the bet "a find is fun when using it needs an idea I didn't have before".
  - Result: no "that's smart" moment, never stuck, still plain.
  - The dam find was spoiled before play, so it does not count.
  - The other two rare finds were fair and easy, so the idea the bet needs never happened.
  - Tu's read: the smart moment comes from a move working with the world in a clever way to solve a puzzle, like Zelda.
  - Try 3 is the last try; it waits until "like Zelda" is pinned to a real moment Tu remembers.
- **Why:**
  - Tu: "No. The only smart one is pushing boulder to the river but I knew that before."
  - Tu: "I think making action interact smartly with environment to solve puzzle is the one. This sounds like Zelda."
  - Tu: "Still easy."
  - The map 7 looks page had played the boulder-into-stream answer on a loop (MISTAKES 2026-11-04 #6).
- **Replaces:**
  - Nothing.

## [2026-11-04] [game] In map 7 high ground stands up and dims the ground below, a boulder moves one square per push, and the stuck sign is a real bird

- **Decision:**
  - High ground shows a rock wall under each edge and throws a shadow.
  - While you stand up high, everything below goes dim.
  - A boulder moves one square each time you walk into it, and you step in behind it.
  - Keep walking to keep it moving; turning it means walking round to another side.
  - It stops wherever you stop, and drops into a crack, river or pond only when you push it in.
  - The rolling boulder of map 6 is dropped.
  - The stuck sign is a white bird that flaps in circles, with its shadow on the ground.
- **Why:**
  - Tu picked look D for high ground on the map 7 looks page.
  - Tu on the boulder: "the boulder should be moved naturally 1 grid at a time when player push them until they reach the right place."
  - Tu said the bird was ok.
  - In map 6 the boulder flew into fog and Tu never saw the dam (entry below).
- **Replaces:**
  - The rolling boulder in the map-6 entries below, for map 7 on.

## [2026-11-04] [game] Map sketch 6 was not a fair test of the idea bet; try 2 is a new map with three kinds of lock

- **Decision:**
  - Map sketch 6 counts as try 1 of 3 for the bet "a find is fun when using it needs an idea I didn't have before".
  - It was not a fair test: four things hid the ideas.
  - The shoved boulder flew off too fast, into fog, so Tu never saw it dam the river.
  - Gemgrub needed a slant glide, and nothing before it ever needed or showed a slant move.
  - The stuck sign did not read as a bird.
  - High ground looked flat, so vines and gliding felt weak.
  - Embertail is a real result: three moves in a row, each next one obvious, felt plain even fully seen.
  - Try 2 is a new map sketch 7 that fixes both: every move's effect is seen as it happens, and no rare find is a row of obvious steps.
  - Its rare finds use three kinds of lock: same move, new job; one move ends where another starts; the obvious way is a dead end.
  - "Fewer helpers, more uses" was offered and not picked.
  - In map 7 a glide goes straight only, and a glide may come down in fast water, which then carries you.
- **Why:**
  - Tu's answers after one sitting: all 14 found, no "that's smart" moment, never stuck too long, still plain.
  - Tu on Gemgrub: "a trick I could never have guessed. The game never allow me to move by diagonal before."
  - Tu on the dam: "it happened so fast I didn't even know what it is."
  - Tu on Embertail: "its consecutively and there's a clear choice of what to do next so it still feel obvious."
  - Tu on height: "I sometime mistook it for just a normal place on the same high."
  - Replaying map 6 tests nothing now; Tu knows its answers.
  - Tu picked "fix both" and the three lock kinds, then approved the map 7 plan.
- **Replaces:**
  - The slant glide line in the controls entry below, for map 7 on.

## [2026-11-04] [game] Map sketches move by thumb stick on the phone and arrow keys on a computer, not by tapping far squares

- **Decision:**
  - You move one square at a time while you hold a thumb stick (it shows up where your thumb lands, like Archero) or the arrow keys / WASD.
  - Tapping the map no longer moves you; buttons, the book and the found card still work by tap.
  - Every move happens because you walked into something: fast water, a boulder, a cliff from its soft soil, a hole.
  - A glide: from up high, keep pushing at the edge for a moment, and you fly that way as far as a glide goes, landing on the last spot you can stand on.
  - A glide can go at a slant, but only when neither straight step is open.
  - A burrow: walk into a hole and come up out of the seen hole that lies most the way you were walking.
  - The lone rock's lookout counts as high ground; you get off it by the vine or by gliding.
  - After a glide, a ride, a burrow, a find or a rare one, you stop until you let go.
- **Why:**
  - Tu found tap-to-move hard to follow: you dive into a hole you never stood on, and you tap glide or cliff spots you can see no way to.
  - Tu asked for a thumb stick on the phone and arrow keys on a computer; he approved the plan with these rules.
  - The controls must not hide the idea the current bet tests.
  - `check-map6.js` passed on the new rules on 2026-11-04: every creature reachable, each rare one still needs its idea, every glide, ride and burrow lets you get back.
- **Replaces:**
  - The tap-to-move part of the entry below.

## [2026-11-04] [game] Map sketch 6 tests finds that need an idea; new first bet and a 5-sitting target

- **Decision:**
  - New bet under pillar C, first in the test order: a find is fun when using it needs an idea I didn't have before.
  - Its other way: finding it is the fun, and using it is easy.
  - New tuning target under pillar C, first in the tuning order: the map holds at least 5 sittings before nothing new is left.
  - The bet is tested first, in one sitting of `sketches/map-6`; the 5-sitting map comes only if it passes.
  - Map-6 has five helpers (push, vine, glide, swim, burrow); sniff, light and riding as a helper are dropped.
  - In map-6 fast water carries you with no helper, a boulder rolls away from you when tapped, and a dammed river dries below the dam.
  - Tapping far away never pushes a boulder or grows a vine for you.
  - A small sign shows at an unsolved spot when Tu has found nothing for a while; it never names the move.
- **Why:**
  - Tu said "ok" to the bet, the tuning target and their order, then approved the map-6 plan.
  - The plain feeling came from moves that are only used where they are obviously for (entry below).
  - A route that pushes boulders on its own would do the thinking for Tu.
- **Replaces:**
  - Nothing.

## [2026-11-04] [game] The map sketches feel plain because getting a move is too easy a puzzle; aim for at least 5 sittings

- **Decision:**
  - The plain feeling comes from how a move is found and used: walk there, take it, use it.
  - It is an easy puzzle with no surprise and no "that's smart, I didn't think of it" moment.
  - The game does not need to last forever.
  - For now it should hold Tu for at least 5 sittings before nothing new is left.
- **Why:**
  - Tu: "I think what make it plain is finding a move. You just go there, take it, and use it. It's like a puzzle but very easy."
  - Tu: "No surprise, no 'wow this is smart, I didn't think of it before'."
  - Tu: "I don't need the game last forever, for now let's target for at least 5 attemps."
  - Tu: "Right now 1 run in some mins is finish and there's nothing to play anymore."
- **Replaces:**
  - Nothing; it answers what made map sketches 1 to 5 plain.

## [2026-11-04] [game] The moves bet passes on map sketch 5; adding more map and moves will not keep it new

- **Decision:**
  - The bet "a find is worth having when it changes how I move on the map" passes, on Tu's play of map sketch 5.
  - Map sketch 5 still feels plain, like sketches 1 to 4.
  - Making the map bigger and adding more moves is not how the game stays new each evening; it runs out.
  - What makes it feel new every evening is open.
- **Why:**
  - Tu said yes to both pass questions: a new move sent him back to places he'd passed, and the moves were worth more than the creatures.
  - Tu: "It passed the first 2 but I still feel plain."
  - Tu: "Even if the map is bigger and more interactive method, the game would soon run out of new thing to discover."
  - Tu: "I don't think continue to expand the map and add more method is scalable."
- **Replaces:**
  - Nothing; "A map game stays new through new ways to reach places and finds worth having" (2026-11-04) stands.

## [2026-11-04] [game] Map sketch 5 tests finds that change how you move; new first bet

- **Decision:**
  - New bet under pillar C, first in the test order: a find is worth having when it changes how I move on the map.
  - Its other way: a find is worth having for what it does in a fight.
  - It is tested by `sketches/map-5`, built from map-4.
  - Map-5 has five new moves: glide down from high ground, push a boulder into a crack as a bridge, ride a fast river, burrow from hole to hole, plant a vine up a cliff.
  - Map-5 keeps three of map-4's helpers: swim, sniff and light.
  - Climb and hop are not in map-5.
  - Picture creatures and rare ones found by trails stay in map-5, as things to collect.
- **Why:**
  - Tu: "Add all of them. Yes it should become new bet."
  - Tu picked keeping the creatures, and keeping swim, sniff and light, when asked.
  - A helper that only makes one kind of square walkable is what Tu called boring; each new move changes what Tu does on screen or changes the map.
  - The creatures give the moves something to reach, and let Tu say afterwards whether the moves were worth more than the pictures.
- **Replaces:**
  - Nothing.

## [2026-11-04] [game] A find is worth having for what it lets you do on the map; no fights for now

- **Decision:**
  - A find is worth having for what it lets Tu do on the map, as in Hollow Knight.
  - Its worth does not come from fights; the map game has no fights for now.
  - Worth from rarity, looks or growth is not picked either; it stays open for later.
- **Why:**
  - Tu picked "A first" over finds that matter in a fight (Pokemon, Diablo 2 gear).
  - Tu: "Add a fight in the game might make it unnecessarily complicated at the moment."
  - It keeps the Setup's simple and relaxing base.
- **Replaces:**
  - Nothing.

## [2026-11-04] [game] A map game stays new through new ways to reach places and finds worth having

- **Decision:**
  - A map game keeps Tu coming back only with both: new ways to reach the parts not yet uncovered, and finds worth having.
  - A bigger map that is reached the same way as before stays boring, however big it is.
  - A creature that is only a picture is not worth finding; nothing makes one creature worth more than another.
  - None of the four options Claude offered works on its own: a world too big for one evening, a new island every evening, old ground hiding new things, or creatures that change each evening.
- **Why:**
  - Tu: "If the map expands and they can still be reach the same way as before then it still boring no matter how big the map is."
  - Tu: "Right now in the map the only thing I can achieve is a creature, but the creature itself are just some draw image."
  - Tu: "There's nothing make them more valuable than the others."
  - It matches map sketch 1, where Tu forgot what each creature did and said they looked no special.
- **Replaces:**
  - Nothing.

## [2026-11-04] [game] Coming back the next evening is not tested on its own; next is how a map game stays new every evening

- **Decision:**
  - "Coming back the next evening" does not get its own bet or test.
  - The verified line "Tu stays while real new things are left to find" already answers it: he comes back while one evening was not enough to find everything.
  - The next step is a design question, not a test: how a map game keeps having new things to find, evening after evening.
  - "Less to keep in my head" stays first in the bets' test order; this question is worked on before it.
- **Why:**
  - Tu would not reopen a finished map sketch "because I know the game would be the same as yesterday."
  - In his map masterpieces he came back while there was still map left unseen, and stopped when it ran out.
  - A throwaway sketch is always small enough to finish in one sitting, so it cannot test coming back.
  - Tu picked this ("B") over testing "less to keep in my head" next.
- **Replaces:**
  - "The map bet passes on map sketch 1's play; coming back tomorrow is a separate test" (2026-11-04), only where it calls coming back a separate test.

## [2026-11-04] [game] The map bet passes on map sketch 1's play; coming back tomorrow is a separate test

- **Decision:**
  - The map bet passes: discovering a map, with creatures to collect, pulled Tu to finish.
  - It passed on map sketch 1: Tu's answer to the bet's first two questions was yes.
  - The 2026-11-03 map-1 entry's line "said no to both pass questions" is wrong: Claude matched Tu's numbered reply to the wrong list of questions (`MISTAKES.md`, 2026-11-04 #1).
  - Wanting to come back the next evening is a separate test, not part of this bet.
  - The plain feeling came from a sketch design that was too simple, not from the map idea.
  - The bet no longer waits on a play of map sketch 4; what map-4 is for next is not decided.
- **Why:**
  - Tu: "The collect and exploring map did pull me to finish."
  - Tu: "But I would not come back tmr because I know the game would be the same as yesterday."
  - Tu: "The plain feeling come from the design to simple. But I believe the concept did get me good."
  - Tu: "I think these are separate tests."
  - It fits the verified line that Tu stops when nothing new is left to find: a finished sketch has nothing new left.
- **Replaces:**
  - "Map sketch 1 was too plain to test the map bet" (2026-11-03), where it says Tu said no to both pass questions.
  - "The map bet gets a one-off 4th try" (2026-11-03), where it says the bet has had no fair test yet.

## [2026-11-03] [game] The map bet gets a one-off 4th try: helpers far from their walls, wordless walls, rare ones found by tracks

- **Decision:**
  - Map sketch 3 counts as try 3 at a fair test of the map bet, not as a fail.
  - The map bet gets a 4th try, `sketches/map-4`, as a one-off for this bet only; the 3-tries rule stands for every other bet.
  - Map-4 is bigger, and each helper sits far from the wall it crosses.
  - A blocked place no longer names the helper it needs, and the book no longer says where a helper is; the wall shows a small sign that it could be passed.
  - Rare ones are found by tracks: only footprints show at first, and the trail crosses ground that needs other helpers.
- **Why:**
  - Tu played map-3: "Sketch 3 is better. But I still feel plain somehow."
  - Swim and climb were "still too easy to find"; Tu felt all three causes: helpers too close, the game saying the answer, the map too small.
  - Tu wants the Pokemon and Hollow Knight moment: a place you can't pass yet, a slight hint it could be, then a new ability that reminds you of it, and you go back.
  - "The rare, legendary one is not really rare": once the helpers were held, a rare one was just another walk.
  - Tu wants rare ones harder to get, not by running away; he picked tracks over night-only, a treat and shy creatures.
  - Tracks add something to figure out, not something hard to pull off, so the verified "harder difficulty does not bring him back" holds.
  - The moment Tu wants never happened in any sketch, so the bet has had no fair test yet.
- **Replaces:**
  - "Map sketch 2 counts as try 2 of 3; a third map sketch is the last try" (2026-11-03), only where it says map-3 is the last try.

## [2026-11-03] [game] Map sketch 2 counts as try 2 of 3; a third map sketch is the last try

- **Decision:**
  - Map sketch 2 counts as try 2 of 3 at a fair test of the map bet, not as a fail.
  - A third sketch, `sketches/map-3`, is built as try 3, the last one; map-1 and map-2 are kept as they are.
  - Tu has not read how map-3 changes things, so the surprise holds for his play; the bet's fair-test line in `BETS.html` gets its new conditions only after he plays.
- **Why:**
  - Tu played map-2 to the end: "a little bit better than the first", "a bit less plain".
  - Tu found the swim and hop helpers before he knew there was water or a gap, so the fun of discovering "just naturally happen without effort".
  - Both helpers sat a few steps from the start, before any wall had stopped him.
  - Digging was the only good part: marks he had never seen showed up on known ground, but it was easy, and the finds were nothing special for the effort.
  - The % meter pulled him to every corner, and then the last 1% was "just 1 meaningless pixel": the meter counted squares, not things to find.
  - Tu: "Go try sketch 3."
- **Replaces:**
  - Nothing; "Map sketch 1 was too plain to test the map bet" (2026-11-03) stands.

## [2026-11-03] [game] Map sketch 1 was too plain to test the map bet; a second map sketch follows

- **Decision:**
  - Map sketch 1 counts as try 1 of 3 at a fair test of the map bet, not as a fail.
  - A second sketch, `sketches/map-2`, is built as try 2; map-1 is kept as it is.
  - The bet's fair test now also needs more than one way through, places seen long before they can be reached, and creatures Tu can name the use of afterwards.
  - Map-2 keeps map-1's ease: tap to walk, fog, a creature book.
- **Why:**
  - Tu played map-1 to 100% seen and said no to both pass questions.
  - Tu: "All the creatures can be reach easily and obviously and it seems is designed to be the only way."
  - Tu forgot what each creature's ability was; creatures looked alike.
  - Tu cares about what a creature can do, but the hints were too plain to read.
  - Map-1 was one straight line: each creature sat right behind the ground the last one opened, so seeing a place and reaching it were seconds apart.
  - Tu: "The game is easily to understand so it's no hard to try. But I think this is too plain to test the bet correctly."
- **Replaces:**
  - The sketch detail in "Map discovery is tested next with a one-evening sketch" (2026-11-03): four creatures each opening one kind of ground. The rest of that entry stands.

## [2026-11-03] [game] The Setup's example games are split into fun only and Tu's masterpieces

- **Decision:**
  - The Setup's "simple and relaxing" line keeps its mobile examples, now labelled fun only: Top Heroes, Archero 2, New Star Soccer.
  - A second list under it names Tu's masterpieces: Warcraft 3, Dota 2, Hades, Hollow Knight, Zelda Breath of the Wild, Pokemon (Gen 3 and earlier), Diablo 2.
  - New Star Soccer takes Soccer Superstar's place in the fun-only list.
  - The Setup itself does not change: the game stays mobile, simple and relaxing.
- **Why:**
  - Tu: "keep them but also add the other. Differentiate with what is fun only and what I considered masterpiece."
  - Tu named New Star Soccer as replacing Soccer Superstar when he listed why he quit each game.
- **Replaces:**
  - The reference-games bullet in "The game is simple and relaxing but still addictive: a fixed base, not a bet" (2026-11-02); the rest of that entry stands.

## [2026-11-03] [game] Map discovery is tested next with a one-evening sketch

- **Decision:**
  - Directions are tested by small throwaway sketches, each played once, not decided on paper and not built into the prototype.
  - The first sketch tests discovering a map with creatures to collect: `sketches/map-1/index.html`; its phone link is in `STATE.md`.
  - The sketch has no fights; four creatures each open one kind of ground, so places are seen before they can be reached.
  - New bet under pillar C, first in the test order (Claude's proposed spot; Tu can move it): discovering a map, with creatures to collect, pulls me to see what's left.
- **Why:**
  - Tu said both ways he tried had failed: optimizing one idea felt endless, and dropping ideas on paper left every keep-or-drop unsure.
  - Map discovery is the reason Tu names most for staying in his masterpieces.
  - Tu: "Ok build it."
- **Replaces:**
  - Nothing.

## [2026-11-03] [game] Tu stays in a game while real new things are left to find

- **Decision:**
  - New verified line under pillar C: Tu stays while real new things are left to find, and stops when they run out; harder difficulty does not bring him back.
  - Tu's masterpieces: Warcraft 3, Dota 2, Hades, Hollow Knight, Zelda Breath of the Wild, Pokemon (Gen 3 and earlier), Diablo 2.
  - Top Heroes, Archero and New Star Soccer are fun and addictive to Tu, but not masterpieces.
  - Not settled: the Setup line in `BETS.html` still names those three mobile games as its examples.
- **Why (Tu's own reasons, per game):**
  - Hollow Knight and Zelda: wanted every place on the map; dropped when all was discovered.
  - Pokemon: the empty Pokedex slots; came back after the Elite 4 for Mew and Mewtwo; dropped when no secrets were left.
  - Hades: unlocking new builds; stopped when all were unlocked, rarely raised the difficulty.
  - Diablo 2: getting stronger through the map; stopped when the map ended and only difficulty rose.
  - Warcraft 3: elegant in every part; stopped after the campaign.
  - Dota 2: plays better every game against real players; the one game held by his own skill.
  - Archero: quit when builds turned out less different than they looked.
  - Top Heroes: quit when the promoted legendary lineup changed: "they've betrayed my feeling."
  - New Star Soccer: quit when the career felt repetitive.
- **Replaces:**
  - Nothing.

## [2026-11-03] [game] A fun fight moment alone does not bring Tu back the next evening

- **Decision:**
  - New verified line under pillar C: a fun fight moment alone does not bring Tu back the next evening.
  - The pillar A lines stay verified; they say what makes a sitting fun, not why Tu returns.
- **Why:**
  - Tu, on the prototype: "it indeed has some fun moment. But that's not enough to play again tomorrow night."
- **Replaces:**
  - Nothing.

## [2026-11-02] [game] The two run bets are parked until the game has runs

- **Decision:**
  - "A run fits one tired evening, about 10 minutes" is parked, not dropped.
  - "A good run ends with an absurdly strong squad" is parked, not dropped.
  - Both move to a parked section in `BETS.html` and come back if the game ends up with runs.
  - The next bet to test is "Less to keep in my head makes it more relaxing, not duller."
- **Why:**
  - Both rest on runs, and the runs bet closed with runs neither required nor ruled out.
  - Tu said "Yes park them" to Claude's suggestion.
- **Replaces:**
  - Their places in the bet list in "The objective says sitting, not run; playing in runs becomes a bet" (2026-11-02).

## [2026-11-02] [game] The runs bet is closed: runs or no runs is not what keeps Tu in a game

- **Decision:**
  - The bet "the game is played in runs, each with a clear start and end" is closed by Tu's past play; the week-long test is not needed.
  - It does not go the other way: the game may have runs or not; neither is required.
  - New verified line under pillar C: runs or no runs is not what keeps Tu in a game; he likes both kinds.
  - Not settled: what does keep him; the verified "lasting progress" line is the closest lead so far.
  - Bets that say "run" (a run fits one evening, a good run ends absurdly strong) stay open; they only matter if the game ends up with runs.
- **Why:**
  - Tu: "I drop archero for top heroes and play to heroes even longer. So not necessarily a run is required."
  - Tu: "it does not also mean runs are meaningless 2 me. It just 2 different kind of game and I like both."
  - Tu: "what keep me in the game seems not because of run exiting or not."
- **Replaces:**
  - The runs bet and its test in "The objective says sitting, not run; playing in runs becomes a bet" (2026-11-02).

## [2026-11-02] [game] The objective says sitting, not run; playing in runs becomes a bet

- **Decision:**
  - The objective line becomes "Tu finishes a sitting and comes back for another, evening after evening."
  - Whether the game is played in runs at all is now a bet under pillar C, not a given.
  - The bet: runs, each with a clear start and end; the other way is one long build-up with no runs, like Top Heroes.
  - The new bet is tested first, a spot Claude proposed; Tu can move it.
  - Pillars B and C are reworded so they no longer say "run".
  - Verified lines that say "run" stay as written; they came from the run-based prototype.
- **Why:**
  - Tu asked whether "finishes a run" pushed him toward roguelikes, then said "update it" to Claude's proposed wording.
  - Of the three games in the Setup, only Archero 2 is played in runs.
  - "Finishes" stays: a clear end each time is part of what holds Tu in Archero 2.
  - "Starts fresh" was kept out of the bet's wording, so it does not echo the dropped bet 2.
- **Replaces:**
  - The objective wording in "For now Tu is the only player that counts; the top test is the objective, not a bet" (2026-11-02).

## [2026-11-02] [game] Bet 1, watch the fight, moves down the list

- **Decision:**
  - The watch-the-fight bet stays open but is no longer tested first.
  - It sits after the four bets from the simple and relaxing setup, before push or rest and army identity.
  - That spot was proposed by Claude; Tu chose only "move it down", and can move it again.
- **Why:**
  - Tu picked "Move it down the list" over keeping it first or dropping it.
  - In Top Heroes Tu ignores the fight; in Archero 2 he steers, but finishing rounds and trying builds are what hold him.
- **Replaces:**
  - Bet 1's place in "Watch-the-fight and runs-start-fresh become the first two bets" (2026-11-02).

## [2026-11-02] [game] Bet 2 is dropped: lasting progress between runs pulls Tu back

- **Decision:**
  - The bet "every run starts fresh; only what I learned carries over" is dropped.
  - The game goes the other way: something lasting carries from one run to the next.
  - Tu's Top Heroes play counts as the test, though it is another game.
  - "Each round ends with a clear done" and "progress I worked toward must never stop counting" stay out of the verified list until Tu's own sketch shows them.
  - Not settled: what the lasting progress is.
- **Why:**
  - Tu picked "Yes, drop bet 2" over testing it in his own game first.
  - In Top Heroes, rewards all the time and a level-up every day kept him playing for a long time.
  - Tu picked "Neither yet" for the two possible verified lines.
- **Replaces:**
  - Bet 2 in "Watch-the-fight and runs-start-fresh become the first two bets" (2026-11-02).

## [2026-11-02] [game] What holds Tu in Archero 2 and Top Heroes: a clear finish, new builds, steady rewards toward a goal that keeps counting

- **Decision:**
  - Archero 2 holds Tu with a clear feeling of done after each round; wiping out the enemies feels good.
  - Archero 2 also holds him with new builds to try for how the heroes fight; he got bored once no new build was left.
  - In Top Heroes Tu does not care about the fight at all.
  - Top Heroes hooked him with rewards all the time and a level-up every day.
  - He played Top Heroes a long time to collect the heroes for the suggested Alliance line-up.
  - He got bored when that line-up changed: the goal he had worked toward stopped mattering, and he felt fooled.
  - Not settled: whether these count as Tu's play for bets 1 and 2, and which new lines go into `BETS.html` (Tu's call).
- **Why:**
  - Tu: "what keep me in the game is the clear feeling of completion after each round. Wipe out enemies in this game is good."
  - Tu: "I want to try different build on how the heroes can fight. I got bored after finding no more new build."
  - Tu: "For Top Heroes, I don't even care about the fight. What hooked me is I constantly getting reward, level up everyday."
  - Tu: "It make me feel the game just fool me because what I'm trying to achive all these day now doesn't matter and I need to start from scratch."
- **Replaces:**
  - "Not settled: what a fight and a pick screen that hold Tu look like" in "Tu's read of the prototype" (2026-11-02), in part.

## [2026-11-02] [game] Tu's read of the prototype: seen it all, the fight and the pick screen are boring

- **Decision:**
  - What bores Tu about the prototype: he has seen it all, the fight itself is boring, and the pick screen is boring.
  - Tu calls the design poor and does not know how to fix it.
  - A new sketch must not repeat the prototype's fight or pick screen as they are.
  - The verified lines still stand; they are standards learned from the prototype, not the prototype itself.
  - Not settled: what a fight and a pick screen that hold Tu look like.
- **Why:**
  - Tu: "I seen it all. The design is poor and I don't know how to fix. The fight itself also boring. The pick screen boring too."
- **Replaces:**
  - "Not settled: what bores Tu" in "Stop building on the prototype; test the bets another way" (2026-11-02).

## [2026-11-02] [workflow] Stop building on the prototype; test the bets another way

- **Decision:**
  - No more building on the prototype; it stays in the repo as it is.
  - The bets are tested another way: through the games Tu already plays, or small new sketches.
  - Each bet's "Fair test when" line, written for a prototype build, no longer holds; it is redone when that bet comes up.
  - The tuning targets, which all rest on the prototype (Mage synergy, Undead and Beasts, run 20), wait.
  - Each bet's other way still stands (for bet 1, tapping to fire the chain); only how it is tested changes.
  - Not settled: what bores Tu (seen it all, the fight itself, or the genre); how each bet is tested now.
- **Why:**
  - Tu, on the tap-the-bubble test: "if that's the current game then I probably get bored at both. It seems I got enough of the prototype."
  - Tu picked "stop building on it, test bets another way" over giving the prototype something new first.
  - If the game underneath bores Tu, both versions of a bet lose, and the test cannot tell them apart.
- **Replaces:**
  - The plan to build the tap-the-bubble version and lasting progress in the prototype, from "The hands-on fight is tapping the skill bubble; lasting progress survives a lost run" (2026-11-02), in part.

## [2026-11-02] [game] Four new bets from the simple and relaxing setup: a short run, less to track, absurd late power, one-glance picks

- **Decision:**
  - New bet, pillar C: a run fits one tired evening, about 10 minutes; the other way is a long run that feels like a journey.
  - New bet, pillar A: less to keep in my head makes the game more relaxing, not duller; the other way is many parts to track.
  - New bet, pillar A: a good run ends with an absurdly strong squad; the other way is every fight staying close.
  - New bet, pillar B: every pick takes one glance; the other way is fewer, weightier picks you think over.
  - They go after the watch-the-fight and runs-start-fresh bets, before push or rest and army identity, in the order above.
  - Adding a bet does not overturn a verified line; a line it clashes with comes up for Tu's call only if the bet passes.
  - The short-run bet brings back the parked pillar D line "a run fits a short sitting", now judged by Tu, not a newcomer.
  - Not settled: how long a run takes today.
- **Why:**
  - Tu: "All good", to the suggestions drawn from the simple and relaxing setup.
  - The setup names Top Heroes, Archero 2 and Soccer Superstar; these bets guess at what those games do to stay relaxing yet pull Tu back.
  - Less to track clashes with the verified backfire line (2026-08-17) and would end the push-or-rest bet if it passes.
  - Absurd late power clashes with "The best squad can still lose" (2026-08-08) and "The big payoff is rare" (2026-08-06) if it passes.
  - One-glance picks risk "A real decision never collapses to one move" (2026-07-26).
- **Replaces:**
  - The bet order in "Watch-the-fight and runs-start-fresh become the first two bets" (2026-11-02) for the bets after the first two.

## [2026-11-02] [game] The hands-on fight is tapping the skill bubble; lasting progress survives a lost run

- **Decision:**
  - The other way for the watch-the-fight bet: you tap the skill bubble to fire the chain yourself, instead of it firing when the charge fills.
  - It is one thumb and one simple action, to fit the simple and relaxing setup.
  - The other way for the runs-start-fresh bet: something lasting changes the next run, and a lost run still leaves something.
  - Not settled: how the tap looks and feels (drawn on the canvas first); what the lasting progress is.
- **Why:**
  - Tu: "All good", to these as the versions to build.
  - Tu, on the setup: "I don't have time to pay attention to it too much."
  - The 2026-08-25 attribution test found the charge bar the one complete lever a player can name.
  - Top Heroes, Archero 2 and Soccer Superstar all keep progress between sessions.
- **Replaces:**
  - "Not settled: what the hands-on fight and the lasting progress would be" in "Watch-the-fight and runs-start-fresh become the first two bets" (2026-11-02), in part.

## [2026-11-02] [game] The game is simple and relaxing but still addictive: a fixed base, not a bet

- **Decision:**
  - The game is simple and relaxing, yet still pulls Tu back to play again.
  - It asks for little attention; it is for evenings, when work has left Tu's mind tired.
  - This is part of the fixed base the bets are built on, not a bet.
  - Reference games for this standard: Top Heroes, Archero 2, and Soccer Superstar (a different genre).
  - Whether to call it "casual" is not settled and does not change the standard.
  - Not settled: what in each reference game meets the standard.
- **Why:**
  - Tu: "at the moment I prefer a simple and relax game but still fill addicted."
  - Tu: "I don't have time to pay attention to it to much, and the work already make my mind tired so at night I just want to enjoy relaxing."
  - Tu: "Recently I play Top Heroes and Archero 2 and they can meet that standard."
  - Tu: "This is not a bet. It's a setup based to build the bet on."
- **Replaces:**
  - Narrows "Everything about the game is open" (2026-11-02): bets must now fit a simple, relaxing game.
  - Pillar D stays parked; this base is for Tu, not for a newcomer.

## [2026-11-02] [game] The game is a mobile game: a fixed base, not a bet

- **Decision:**
  - The game is made for mobile.
  - This is part of the fixed base the bets are built on, not a bet.
  - Autobattler and roguelike runs stay open bets.
- **Why:**
  - Tu: mobile is low cost to make.
  - Tu: "I also don't have much free time and patience at this age to sit at a PC game unless it's very very good."
  - Tu: "mobile allow me to play everywhere."
- **Replaces:**
  - "The phone" in the open choices of "Everything about the game is open, and pillar D is dropped for now" (2026-11-02); its other lines stand.

## [2026-11-02] [workflow] The tuning target "a player starts another run right after one ends" is dropped

- **Decision:**
  - The tuning target "A player starts another run right after one ends, win or lose" is removed from `BETS.html`.
  - The objective "Tu finishes a run and starts another, again and again" covers it.
  - Not settled: nothing.
- **Why:**
  - Tu: "Drop it", picked over keeping only its "even after a loss" part.
  - With Tu as the only player, the line said almost the same thing as the objective.
- **Replaces:**
  - That tuning target from the 2026-10-28 entry "Bets are choices a good game could make the other way"; its other lines stand.

## [2026-11-02] [game] Watch-the-fight and runs-start-fresh become the first two bets

- **Decision:**
  - New bet, pillar A: you set things up, then watch the fight play itself; the other way is acting during the fight.
  - New bet, pillar C: every run starts fresh and only what you learned carries over; the other way is progress that lasts between runs.
  - Both go first in the test order, ahead of push or rest and army identity.
  - A fair test of either needs a version built the other way, played next to the current one.
  - Not settled: what the hands-on fight and the lasting progress would be; which of the two is tested first.
- **Why:**
  - Tu picked "First, before the others" over after the current two, only the first, or other wording.
  - The most depends on them: if the masterpiece is neither, Mage tuning is wasted work.
  - Both were fixed frames until the entry below opened everything.
  - The cross-run Collection (dropped 2026-10-02) only recorded met cards and never changed play, so it never tested the second bet.
- **Replaces:**
  - The 2026-10-28 bet order; push or rest and army identity keep their order behind the two new bets.

## [2026-11-02] [game] Everything about the game is open, and pillar D is dropped for now

- **Decision:**
  - The current game is one sketch toward Tu's masterpiece; autobattler, roguelike runs and the phone are all open choices.
  - Each of those is a bet that can lose, not a fixed frame.
  - Pillar D ("I got it in minutes on my phone, and a run fits my sitting") is dropped for now; it returns when other players count.
  - Its verified line and its four open lines are parked in `BETS.html`, not overturned.
  - Not settled: the new bets on what the game is about, and their order (Tu's call).
- **Why:**
  - Tu picked "Everything is open" over keeping the genre, or keeping the genre and the phone.
  - Tu picked "Drop it for now" for pillar D, over rewording it for himself or keeping it.
  - Pillar D was written for a casual newcomer, and the game is now made for Tu first.
- **Replaces:**
  - Pillar D in the 2026-10-23 entry "Bets sit under four pillars and one top test"; pillars A to C stand.
  - The 2026-10-28 bet order for bets 3 and 4 (short sitting, new player wins 1 in 4), now parked.

## [2026-11-02] [game] The project is Tu's search for his own masterpiece, not a casual autobattler for a friend

- **Decision:**
  - The project is no longer a casual autobattler made for a friend.
  - It is made for Tu first; the goal is to find out what Tu's masterpiece looks like.
  - This is the starting point the project and its bets are reframed from.
  - Not settled: which parts of the current shape stay (autobattler, roguelike, phone, casual).
  - Not settled: the pillars, mainly D ("I got it in minutes on my phone"), and the bets written for a casual or new player.
- **Why:**
  - Tu: "Making a casual autobattler for my friend is no longer true. I indeed started the project with that reason."
  - Tu: "now it's for myself only first, and the goal is to find out what my masterpiece look like. Let it be the starting point."
- **Replaces:**
  - The "casual mobile roguelike autobattler" line under "What this is" in `STATE.md`.
  - Builds on the entry below ("For now Tu is the only player that counts"), which set Tu as the only judge for this phase.
  - The verified lines stand as standards until a decision says otherwise.

## [2026-11-02] [workflow] For now Tu is the only player that counts; the top test is the objective, not a bet

- **Decision:**
  - In this phase the only player whose feeling counts is Tu: the game is built until Tu likes it and keeps playing it again and again.
  - The objective is Tu finishing a run and starting another, again and again; someone not on the team doing the same comes later.
  - The objective is neither a bet nor a tuning target; it sits above the pillars as what every line serves.
  - A bet is a choice of what the game is about, made to find out whether Tu likes it.
  - The verified line "A term is explained where the player first meets it" stands as a standard.
  - Not settled: what happens to the lines judged by another player (bets 3 and 4, the tuning target "A first-time player reads the game unprompted").
  - Not settled: whether the tuning target "A player starts another run right after one ends" now repeats the objective.
- **Why:**
  - Tu: "I don't care about others feeling at this phase. I only build a game that I feel I like it and continue playing again and again first."
  - Tu, on the top test: "that's not a bet at all. That's objective."
  - Tu: "The bet is the strategy I choose the game to be about to know if I like it."
  - The 2026-10-23 entry "Tu is the only judge for now" paused outside tests but left lines judged by others in place.
- **Replaces:**
  - The top test as the last tuning target, from the 2026-10-28 "Bets are choices" entry; its other lines stand.
  - The "someone not on the team" wording of the top test, from the 2026-10-23 "four pillars and one top test" entry, for this phase.

## [2026-11-02] [game] Mage payoff looks: Overload ripples, Kernel fills dots, Static jumps, setup runes show no words

- **Decision:**
  - Overload is a ripple: one mage merges, a thread jumps to the next mage and it merges, a short beat apart (canvas 12.1B).
  - Kernel shows ten dots round the core orb, one per stored charge; full, the core orb glows; at the merge the dots empty into the shot (12.2A).
  - Static's extra hits are one bolt jumping enemy to enemy in turn, not a fan on one beat (12.3B).
  - Echo, Leech and Tempo show no rune word; each effect is drawn from its cause: Echo's orb flies back, Leech draws a green thread, Tempo pulses the core orb twice (12.4B).
  - The ripple and the jumping bolt are spaced out in the fight itself, not only on screen, so an HP bar never drops before the hit that causes it arrives.
  - Not settled: the gaps between ripple steps and bolt jumps (`sim/config.ts`).
- **Why:**
  - Tu picked these from the ten options drawn on the canvas.
  - Tu's run 992444560 showed effects he could not see; these looks are the fix for that half of Mage bet 1.
  - Verified line "Every HP loss has a visible actor and cause": a screen-only delay would show the HP loss first.
- **Replaces:**
  - The rune-word popup for Echo, Leech and Tempo (the other runes keep theirs).

## [2026-10-28] [workflow] Bets are choices a good game could make the other way; must-hit goals are tuning targets

- **Decision:**
  - A bet is a choice a good game could reasonably make the other way; if it fails, we go the other way.
  - A tuning target is a goal every good game must hit; never dropped, tuned until its Pass line holds.
  - A number inside a tuning target can be a bet of its own (the 20 in "run 20 shows something new").
  - A bet is tuned only to a fair test (it happens, it shows, nothing broken hides it), then played once.
  - A bet is dropped when it fails a fair test, misses one in 3 tries, or what it rests on goes away.
  - A tuning target gets 3 played tries; then the bets under it are looked at again.
  - Tuning takes its place in the work order from the bet it serves.
  - Bets, in order: push or rest; army identity; a run fits a short sitting; a new player wins about 1 in 4.
  - The top test becomes the last tuning target.
  - Undead and Beasts runes wait until the army bet passes on the Mages.
  - Not settled: the new questions for the two new bets.
- **Why:**
  - Tu on Mage synergy: "obviously the thing to do… tuning it until it is good enough."
  - Tu: coming back, and something new to come back for, are musts for any good game.
  - Tu: letting new players win, and short sittings over a long evening, are stances a good game could reverse.
  - The 2026-10-28 Mage run was not a fair test: most runes did not show.
  - Building is cheap; Tu's play is the scarce step.
- **Replaces:**
  - The `CLAUDE.md` rule "a bet that fails is removed", which did not say when to fix or drop.
  - "BETS unverified #1 stays first" in the entry below; that run is Mage synergy's try 1 of 3.
  - The top test's own section in `BETS.html`.

## [2026-10-28] [game] Mage bet 1 failed in play: Mage runes need a payoff and a build to choose

- **Decision:**
  - Each Mage build gets a payoff rune that stores up and releases at the merge; Static, Kernel and the Overload duo are reworked to be those.
  - Fuse stops shrinking the merged shot.
  - A Mage build is a fork: the first build rune taken shuts out the rival builds' runes, and the army offer slot then shows only that build.
  - The look of each rune (cascade, Kernel's charge, Static's spread, the setup runes) is drawn as options on the canvas and picked by Tu before it is built.
  - BETS unverified #1 stays first and is re-tested after the fix.
  - Not settled: every number, the rarity of a payoff, and the looks (`sim/config.ts`, the batch, the canvas).
- **Why:**
  - Tu's run 992444560 (15 rounds, all won): the runes combined, but no big moment, and the build was not his.
  - A Mage rune was taken on every win from round 1 to 7; he held 6 of the 7 Mage runes, so the three rival builds never competed.
  - Every Mage rune changed a rate (more orbs, faster merges, an extra beat); none released stored power the way Smite or Quench do in plain runs.
  - Run log: best 2 s of damage was about 2 to 3 times the fight's average in 12 of 15 fights.
  - Fuse cut the merged shot, a mage's only spike, to 0.6x.
  - Tu named the causes: rate with no payoff, effects he cannot see (only Echo and Fuse showed), and a collectable pool.
- **Replaces:**
  - The "pull toward two or three rival builds" line of the 2026-10-23 entry "Mage runes must act on the orbs", which let one squad hold every build; its other lines stand.
  - Not covered: nothing is built, so no run has shown the moment returns.

## [2026-10-23] [workflow] The bets and their test questions are one HTML page, BETS.html, replacing the two markdown files

- **Decision:**
  - `BETS.html` holds the pillars, the verified bets and the unverified bets; `BETS.md` and `BET_TESTS.md` are deleted.
  - Each unverified bet is a fold in the page: the bet line shows, its test questions open on a click.
  - Proof links are inline links to `DECISIONS.md#anchor`, with the entry's date as the text.
  - The 3-question limit and the Play and Pass lines are unchanged.
  - Not settled: nothing.
- **Why:**
  - Tu's markdown preview showed neither the `<details>` fold nor the link to a separate questions file.
  - A browser always draws a fold, so the questions stay out of sight until Tu opens a bet.
  - Tu asked for both files to become one HTML file.
- **Replaces:**
  - The `BET_TESTS.md` entry and the "folded away in BETS.md" entry below.
  - The markdown format of `BETS.md` from the earlier "Bets get their own file" entry; its other rules stand.
  - The rules for keeping it current are in `CLAUDE.md`, "Keeping BETS.html current".

## [2026-10-23] [workflow] The bet test questions live in their own file, BET_TESTS.md, not folded inside BETS.md

- **Decision:**
  - The test-question blocks moved out of `BETS.md` into `BET_TESTS.md`; `BETS.md` keeps one link line to it.
  - The blocks, their 3-question limit and their Play and Pass lines are unchanged.
  - Not settled: nothing.
- **Why:**
  - Tu reported the `<details>` fold in `BETS.md` did not fold in his VS Code markdown preview.
  - The fold depends on how a viewer draws HTML; a link to another file works in any viewer.
  - Tu still gets his aim: the questions stay out of sight until he opens them.
- **Replaces:**
  - The "folded away in BETS.md" part of the entry below; its other points stand.

## [2026-10-23] [workflow] Each unverified bet carries a short test-question block, folded away in BETS.md

- **Decision:**
  - Every unverified bet in `BETS.md` has a block of at most 3 simple questions, answered once after the run.
  - The blocks sit in one folded "Show test questions" section at the bottom, so a scan of the bets stays clean.
  - Each block has a Play line and a Pass line; "didn't come up" means play again, not fail.
  - Not settled: nothing.
- **Why:**
  - Tu's only check on a bet is his feeling, and a feeling is easier to give when the questions are fixed and light.
  - The attribution test (2026-08-25) was so heavy to answer that it made playing tiring.
  - Tu asked for the questions to stay hidden until he opens them.
- **Replaces:**
  - Nothing; it adds a rule to "Keeping BETS.md current" in `CLAUDE.md`.

## [2026-10-23] [workflow] Entries are tagged game or workflow, and a dropped-systems list marks history

- **Decision:**
  - Every entry heading carries `[game]` (what the player gets) or `[workflow]` (how we work).
  - The header of this file holds a dropped-systems list; a grep hit on a listed system is history.
  - After a grep hit I also search the entry's title for a later entry that replaces it.
  - The list is edited in place; entries still are never edited.
  - Not settled: nothing.
- **Why:**
  - Tu asked if the log's length was a problem for me; at 181 entries (13 on one day) the size is fine, but a hit looks the same whether the entry is live or replaced.
  - An archive line cannot mark the merge-hero entries, because they are spread from 2026-10-19 to 2026-10-23.
  - Tu picked the list over a "Replaced by" line on old entries, which would end append-only.
  - Tu asked for the tag so a search can skip one kind.
- **Replaces:**
  - Nothing. The one-time retag of the 181 existing headings changed only the heading prefix, and the 18 `BETS.md` link anchors were rewritten to match.

## [2026-10-23] [workflow] A decision that breaks a verified bet is flagged before it is logged

- **Decision:**
  - Before a decision of Tu's is logged, it is checked against the verified list in `BETS.md`.
  - If it breaks a verified bet, it is flagged to Tu first: which bet, how it breaks, the proof link.
  - Tu then picks: keep the bet (the decision is changed or dropped) or drop the bet (the decision is logged with a new entry saying the bet is overturned).
  - A decision that breaks no verified bet is logged at once, as before.
  - Not settled: nothing.
- **Why:**
  - Verified bets are the quality standard; a logged decision that quietly contradicts one leaves the standard and the log disagreeing.
  - The old rule only stopped me rewording a verified line, not a decision of Tu's that clashes with one.
- **Replaces:**
  - Nothing; it adds an exception to step 1 of the DECISION protocol in `CLAUDE.md`, and a step to the `decision-log` skill.

## [2026-10-23] [game] Mage runes must act on the orbs, not the marks

- **Decision:**
  - A Mage rune must stop making sense when "orb" is swapped for "hit"; a rune that still works with the orbs taken out gives the army no identity.
  - The three mark-reading Mage runes (Static, Leech, Tempo) are reworked into orb runes, each keeping its mage.
  - The Mage runes pull toward two or three rival orb builds: big merges, many merges, and the core orb.
  - A Mage run always puts one Mage rune among the three offers after a win, when one is open.
  - Merged shots still leave Burn, Frozen and Shield, so the plain rune pool stays open to Mage runs.
  - Mage bet #1 stays unverified: the synergy is there, the identity is weak.
  - Not settled: every rune's rule and number; the draft is in the plan, the tuning is for the batch (`sim/config.ts`).
- **Why:**
  - Tu played a Mage run: runes combined, but the marks were what connected them, so any other mechanic with those marks would play the same.
  - Swap test, 2026-10-23: Static, Leech and Tempo have the same shape as Rend, Rot and Winter; only Echo and Overload need orbs.
  - Tu confirmed three causes: rune shape, too few Mage runes among the offers, and nothing to build around.
  - Tu felt it at both the rune pick and the fight payoff.
  - Tu picked rework of all three, one guaranteed Mage offer, and rival builds.
- **Replaces:**
  - The "each rune reads a mark another mage leaves" line of the 2026-10-23 entry "Mage runs get marks from merged shots only"; its other lines stand.
  - Not covered: nothing is built, so no run has shown the identity returns.

## [2026-10-23] [game] Army runs never offer the plain squad's role abilities

- **Decision:**
  - The "gains an ability" offer (Scorch, Frostbolt, Siphon and the other roles' options) is plain squad only.
  - An army run (Undead, Beasts, Mages) never shows it.
  - Borrowing another army unit's skill stays, so a Life Mage can still take the frost orb.
  - Gate: `sim/offers.ts` (`chainGain` templates); check: `checks/armies.ts`.
  - Not settled: whether army difficulty needs retuning after the loss of that power.
- **Why:**
  - Tu's run 17167007: the Storm Mage took Siphon and every skill hit also struck the weakest enemy, so it fought like a plain Damage unit.
  - A mage's damage is meant to be its orbs' work (2026-10-23 Mage entries); a plain ability on top undoes that.
  - The 2026-10-21 rule "offers work unchanged" never considered abilities stacking on an army skill.
  - Evidence, build bot, n=200 each, 2026-10-23, run completion before → after: Mages 27.5% → 21.0%, Undead 30.5% → 18.5%, Beasts 22.0% → 16.0%.
- **Replaces:**
  - The "offers … work unchanged" clause of the 2026-10-21 entry "An army picked before round 1 shapes the run", for role-ability offers only; its other lines stand.

## [2026-10-23] [game] Mage runs get marks from merged shots only, four Mage runes and two duos

- **Decision:**
  - Only a merged shot leaves a mark; core-orb and loose-orb beats leave none.
  - Storm Mage's merged shot leaves Burn.
  - Life Mage's Great Drain turns HP nobody can take in into Shield.
  - Frost Mage's merged shot leaves Frozen.
  - Frost orbs' shield counts as a Shield source for the offer gate, because it is already real Shield in the fight.
  - Four Mage-only runes: Echo (a merge leaves one loose orb), Static (a Storm zap on a burning enemy jumps to a second enemy), Leech (a Life orb on a burning enemy drains double), Tempo (orbs beat faster while any enemy is frozen).
  - Two duos: Overload (Echo + Tempo: a merge makes the other mages' loose orbs fire at once), Wellspring (Leech + Brim: HP that cannot be drained becomes shield for the squad).
  - Two new card-engine events: orbs merged, and an orb's beat.
  - Not settled: how much likelier Mage runes are in a Mage run; every number is for the batch to tune, in `sim/config.ts`.
- **Why:**
  - Tu chose merged-only marks over marks from every orb.
  - A merge needs loose orbs, which need skill hits, so marks follow chain length and a player can name the cause.
  - Orbs beat every 2 s; marking each beat would break "the big payoff is rare".
  - Each rune reads a mark another mage leaves, so combos come from mixing mages.
  - Accepted cost: Exposed is never laid in a Mage run, so Exposed runes stay shut there; a fight with no merge leaves the Mage runes dark.
- **Replaces:**
  - Answers the three "Not settled" lines of the 2026-10-23 "armies will feed the rune engine" entry, for the Mages only.
  - Not covered: nothing is built, so no run has shown the moment returns.

## [2026-10-23] [workflow] Bets sit under four pillars and one top test

- **Decision:**
  - `BETS.md` groups the bets under four pillars, each one sentence a player would say.
  - A, the fight moment: "It blew up bigger than I expected, and I made that happen."
  - B, the run: "My choices in this run mattered."
  - C, coming back: "One more run; the next one will be different, and I keep getting better."
  - D, pick up and play: "I got it in minutes on my phone, and a run fits my sitting."
  - One top test sits above them: someone not on the team finishes a run and starts another without being asked.
  - Verified bets are grouped by pillar; unverified bets stay one ordered list, each tagged with its pillar or [Top].
  - A bet that serves no pillar widens the game and does not deepen it.
  - A new pillar, or a change to one, is Tu's call and a decision.
- **Why:**
  - The bets were one flat list, so none could be checked against what the game must be great at.
  - The top test names what the four pillars have to add up to.
  - The "feels wrong" rule (2026-10-23) already asks which bet a fix serves; the pillars give that question an answer.
- **Replaces:**
  - The flat layout of `BETS.md` from the 2026-10-23 "Bets get their own file" entry; that entry's other rules stand.
  - The rules for tagging and moving bets are in `CLAUDE.md`, "Keeping BETS.md current".

## [2026-10-23] [game] Merge heroes are dropped: variety that arrives late and by luck is not a new hero or weapon

- **Decision:**
  - The merge heroes are removed from the game and the design canvas.
  - A mini-boss win gives the usual three offers again.
  - Armies are the source of run variety from here on.
  - Deleted: the hero code, the 21 canvas frames (8.0, 8.1–8.10, 9.1–9.10) and their two generator scripts; git history keeps them.
  - Section numbers 8 and 9 stay unused, so frame numbers in older entries still match.
- **Why:**
  - Tu: a hero that arrives late in a run, by luck of the offers, cannot feel like a new hero in Slay the Spire or a new weapon in Hades.
  - Those change how the run plays from the first fight; a merge hero first appeared at round 7.
  - Tu's playtest in the 2026-10-21 entry already found it: rounds 1 to 6 were unchanged, and a new player never learns it exists.
  - An army is picked before round 1 and changes every unit from the first fight.
  - Evidence, build bot, 2026-10-20: run completion 26.1% with merges and 25.6% without, so the heroes did not change difficulty either.
  - Evidence, build bot, 2026-10-23, after removal (n=1000): plain squad run completion 25.4%.
  - Rejected: keeping the heroes dormant on the branch, or returning them as a late reward inside an army run (the open question in STATE); Tu chose removal.
- **Replaces:**
  - The 2026-10-19 and 2026-10-20 merge-hero entries, and the "merge heroes stay off while an army is picked" line of 2026-10-21; all stay as history.
  - The BETS.md unverified bet "Merge heroes add run variety" is removed with it.

## [2026-10-23] [workflow] Bets get their own file: verified bets are the quality standard, unverified bets are ordered

- **Decision:**
  - The bets move out of `STATE.md` into `BETS.md`.
  - `BETS.md` has two lists: verified bets, and unverified bets from first to last to verify.
  - Each verified bet carries a proof link to the DECISIONS entry that settled it.
  - The verified list is read before any design solution is proposed, as the game's quality standard.
  - Each bet is one short line with no explanation, and the file carries a `Last updated` line.
  - The rules for keeping it current are in `CLAUDE.md`, "Keeping BETS.md current".
  - Where a new bet ranks in the unverified list is Tu's call.
- **Why:**
  - A bet confirmed in `STATE.md` was deleted at the next sync, so nothing recorded what had passed.
  - Without that record, a new design could break something already proven without anyone seeing it.
  - Tu wants the passed bets to reflect the quality he expects from the game.
  - Seeded 2026-10-23 from a scan of the DECISIONS entries above the archive rule.
- **Replaces:**
  - Replaces the "Unverified bets" section of `STATE.md`, now a pointer.
  - Not covered: the wording of the seeded bets is the scan's reading of each entry; Tu audits it.

## [2026-10-23] [game] Armies will feed the rune engine both ways: skills leave marks, and each army gets its own runes

- **Decision:**
  - Army runs lack the synergy moment, because the runes do not fit what an army does.
  - The fix is both halves: army skills leave existing marks, and each army gets a few runes that read its own thing.
  - Built next session, not now; this entry records the direction only.
  - Rollout is Mages first; Undead and Beasts follow only if the Mages show a synergy moment.
  - Not settled: which mark each army skill leaves.
  - Not settled: how many army runes, and which of them are pairs.
  - Not settled: the new card-engine events an army rune needs (orbs merging first; skeleton rises and the pounce later).
- **Why:**
  - Tu's play: in army runs the runes do not combine with what the army does, so the moment is missing.
  - Read from `CHEATSHEET.md` 2026-10-23: of the army skills only Pin leaves a mark.
  - A rune waits for the marks it reads, so mark-reading runes and duos are mostly shut out of army runs.
  - Punish and Shield bash never fire for the Frost Mage.
  - Marks alone would leave an army building like the plain squad in new bodies.
  - Army runes alone would leave the whole existing rune pool closed to armies.
  - Mages first because their orbs are the most central thing a rune can read.
- **Replaces:**
  - Nothing; it answers the open question "do the old runes read right with skills that leave no mark?".
  - Not covered: nothing has been built, so no run has shown the moment returns.

## [2026-10-23] [workflow] Tu is the only judge for now; friend playtests are paused

- **Decision:**
  - The test of the game for now is whether it looks like a good game to Tu.
  - Friend playtests are paused until that holds.
  - First-time-player questions wait; they stay in `design/HANDOFF.md` for when playtests resume.
  - The rule that the bot's target comes from real players' runs is unchanged and waits too.
- **Why:**
  - Tu's call: judge the game himself first, then bring in outside players.
  - The 2026-10-10 push to make the game explain itself rested on an outside playtest, and no second one has checked it.
- **Replaces:**
  - Drops the playtest-friend step from STATE's Next up.
  - Does not undo "A new player should win about 1 run in 4"; that target waits for playtests.

## [2026-10-23] [game] The lead moment holds in plain runs, in two forms; rune synergy is the stronger

- **Decision:**
  - The lead moment still lands in the current build, in plain runs.
  - It arrives two ways: a chain that goes unexpectedly well, and runes that combine well.
  - Rune synergy is the stronger form.
- **Why:**
  - Tu's play of the current build.
  - A rune combo is something Tu built, so it carries the "claim it as mine" feeling that chain luck does not.
  - The 2026-08-17 verdict judged the old five-fight game; the build has been rebuilt since, and this is the first judgement of the rebuilt one.
- **Replaces:**
  - Settles the bet "chains every fight still feel unpredictable" for plain runs.
  - Leaves open whether the moment holds in army runs; see the entry above.

## [2026-10-23] [workflow] A "feels wrong" note is named and diagnosed before anything is built

- **Decision:**
  - When Tu says something feels wrong, the gap is named first: what he expected, what he felt, at which moment.
  - Then 2–3 possible causes are offered, each with the cheapest way to tell them apart (a replay, an `export` file, a batch number, a throwaway probe).
  - The note is tied to an open question or unverified bet in `STATE.md`, or said plainly to serve none.
  - Code is written only after Tu picks a cause, with the check for "it worked" stated up front.
  - The rule lives in `CLAUDE.md`, section "When Tu says something feels wrong".
  - A clearly scoped change request ("make it 20% faster") is not a feeling and is just done.
  - A new big system is flagged before building while the last one has been played by no one but Tu.
- **Why:**
  - Iteration had become feel a symptom, build a fix, feel the next one, with nothing recording whether a fix worked.
  - Read 2026-10-23: one outside playtest (2026-10-09) in about three months, while around 40 UI decisions followed it.
  - Read 2026-10-23: all five unverified bets in `STATE.md` were still unverified.
  - Merge heroes were built on 2026-10-19 and 2026-10-20, then switched off on 2026-10-21 before any outside play.
  - Building is nearly free with AI; judging by real play is the scarce step, and the loop was organised around building.
  - Earlier work (Aug–Sep) cut ideas that failed a measured check; that habit faded once work moved to UI and armies.
- **Replaces:**
  - Nothing; it adds a step before the build in the existing loop.
  - Not covered: no run has yet shown that the step makes iteration less random.

## [2026-10-23] [game] Mages: a mage's damage is its orbs' work, and a Storm zap counts as a hit for runes

- **Decision:**
  - A mage's `damage` stat is what one of its orbs does on a beat: a Storm orb's zap, a Frost orb's shield, a Life orb's drain.
  - The "+damage" offers and the runes that scale with a unit's damage (Weak spot) therefore work on Mages with no special case.
  - A Storm orb's zap counts as a Damage unit's hit for the runes that read a normal hit (Kindling, Weak spot).
  - Each orb's work fills its mage's skill bar the way a hit would.
  - Runes that read a Tank's normal hit (Punish, Shield bash) never fire for the Frost Mage, which no longer hits. Accepted, not fixed.
  - Working choices, not confirmed: the per-orb numbers and the Great Drain's size (`sim/armies.ts` `ARMY_UNITS`, `sim/config.ts` `mage*`).
- **Why:**
  - Taking away the Mages' plain attack (the entry above) removed the unit hits that Kindling and the damage offers act on.
  - Without these rules Mages would lose their only source of burn and their damage offers.
  - Measured 2026-10-23 (build bot, n=800): the first per-orb numbers finished 47.5% of runs, the tuned ones 24.6%, against 11.8% before the rework.
  - Tu asked for the rework as drawn on canvas 12.0E; these follow from it.
- **Replaces:**
  - Nothing; it completes "Mages: no normal attack, a core orb, and the Life Mage drains".

## [2026-10-23] [game] Mages: no normal attack, a core orb, and the Life Mage drains

- **Decision:**
  - Every mage starts each fight with one core orb. It never leaves: a merge and a backfire pop both spare it.
  - A mage makes no normal attack, and the Life Mage has no beat heal. Everything a mage does happens on the shared orb beat.
  - Orb work fills the mage's skill bar, as a normal hit did.
  - The Life Mage drains: on each beat every Life orb takes HP from the front enemy and heals the most hurt ally for what it took.
  - The drain's damage lands even when nobody is hurt.
  - A Life merge is one big drain on the front enemy, its HP shared over the whole squad.
  - Frost and Storm keep their merge rules.
  - Working choices, not confirmed: the time of the first beat, the front enemy as the drain target, and every number (`config.ts`, `mage*`).
- **Why:**
  - Tu's playtest: with no orb out the team is a plain attacking team, and the Life Mage feels like a Healer with orbs around it.
  - Measured 2026-10-23 (build bot, n=100 runs each): the Storm and Life Mages had no orb for half their time alive (50%, 56%).
  - Same measurement: a Mages run's normal attacks did 249 damage a fight against 264 for a plain squad; the Life Mage healed 121 a fight against the Healer's 127.
  - Rejected: Lifeline and Rebirth, useful only in a fight about to be lost.
  - Rejected: Life orbs feeding the other mages' orbs, because chains already fill and merge them fast.
- **Replaces:**
  - From "Mages built: orbs that merge and strike" and "a merge fires one shot": the mages' normal attack, the Life Mage's beat heal, Life orbs healing the tank, and the Life merge healing every unit.
  - Its other lines stand.

## [2026-10-22] [game] Beasts built: one pack bar, one pounce

- **Decision:**
  - The Beasts are built as frame 12.0C draws them: no beast has a skill bar of its own, and everything the pack does fills one PACK bar.
  - A full bar sets off a pounce: a skill led by the Bear whose every hit runs every living beast's part at once (Bear: Pin, a freeze on the front enemy; Wolves: Maul, a bite each; Stags: Tend, heals everyone).
  - A pounce that goes again jumps again.
  - A backfired pounce lands on your own side: the Bear freezes one of your units, the Wolves bite your front unit, the Stags heal the enemy.
  - Backfire odds and the chance to go again come from the pack's average fatigue, and a backfire counts against every beast that jumped.
  - A skill a role gains fires from every beast of that role on every pounce.
  - The Pin is a Freeze, so Frozen runes read it.
  - A pounce ends if its lead falls, and a freeze never lands on the lead.
  - Working choices, not confirmed: the part names, the bar size and every number (`config.ts`, `beast*`).
- **Why:**
  - Tu's playtest: the first army builds fought like the plain squad; a pack-wide jump changes what the screen shows.
  - The first numbers finished 65.6% of runs (build bot, n=800, 2026-10-22): each hit is the whole pack's work and the pin feeds the Frozen runes. The tuned numbers finish 20.4% (n=800).
  - Tu settled the backfire, fatigue, gained-skill and Pin = Freeze rules, the part names and the lead-falls rule on 2026-10-22.
- **Replaces:**
  - The Beasts lines of "Each army fights its own way" are now built; its other lines stand.
  - Roar, Pack Bite, Herd, and the Pack rule's "every hit fills the others' skill bars" are gone.

## [2026-10-22] [game] Mages: a merge fires one shot and the orbs start again

- **Decision:**
  - A skill hit that finds 3 orbs out merges them into one big shot that fires at once; the big orb is gone straight away.
  - The next hit of the same skill starts again from none, so a long skill can fire twice.
  - Orbs still out when a skill ends stay and keep working on the 2 s beat.
  - The shot is always the same size: Storm hits the front enemy, Frost shields the whole squad, Life heals it.
  - A backfired hit pops the newest orb; with none out the skill ends.
  - Everything else in "Mages built: orbs that merge and strike" stands.
  - Working choices, not confirmed: the shot's numbers and the limit of 3 (`config.ts`, `mage*`).
- **Why:**
  - Tu saw that a mage rarely kept an orb after a skill: chains run long enough to merge, and the merge cleared everything.
  - Loose orbs that survive a skill are the part of the army that works alone between skills.
  - Measured with this rule: 11.8% run completion (build bot, n=800, 2026-10-22), against 22.6% before; not retuned yet.
- **Replaces:**
  - From "Mages built: orbs that merge and strike": the big orb that grows and strikes again on every later hit, the clear when a merged skill ends, and the big-orb step on a backfire.

## [2026-10-22] [game] Mages built: orbs that merge and strike

- **Decision:**
  - The Mages are the third army, built as frame 12.0D draws them: Frost Mage (Tank), Storm Mage (Damage), Life Mage (Healer), each with an orb skill.
  - Every skill hit adds an orb round the mage, 3 at most. Orbs stay between skills.
  - Every 2 seconds all loose orbs work on one beat: a Storm orb hits one random enemy (two can pick the same), a Frost orb shields its mage, a Life orb heals the tank.
  - A hit that finds 3 orbs out merges them into one big orb that strikes at once: Storm hits the front enemy, Frost shields the whole squad, Life heals it.
  - Each later hit of that skill grows the big orb a step and strikes again, harder.
  - When a skill that merged ends, every orb is gone. A skill that never merged keeps its orbs.
  - A backfired hit pops the newest orb, or drops the big orb a step; with nothing to pop it ends the skill (Tu, 2026-10-21).
  - The skills leave no mark and count as no Guard, Mend or Expose.
  - Working choices, not confirmed: the limit of 3, the 2 s beat, the growth and every number (`config.ts`, `mage*`).
- **Why:**
  - Tu approved frame 12.0D ("Looks good") and asked for it built.
  - The picture's numbers finished 2.5% of runs (build bot, n=800); the tuned ones finish about 1 in 4 (22.6%, n=800), like the other armies.
  - Tu rejects renamed marks, so the skills leave none, as the Undead's do.
- **Replaces:**
  - The Mages line of "Each army fights its own way" (an orb past the cap pushes the oldest out and bursts); its other lines stand.

## [2026-10-21] [game] Undead built: what the build settled about skeletons

- **Decision:**
  - The Undead are built as frame 12.0B draws them: Raise (Bone Priest, warrior skeletons), Bone Wall (Bone Knight, shield skeletons), Command (Wraith).
  - Undying, Grave Guard, Soul Bolt and Blood Rite are gone from the game.
  - A backfired Raise or Bone Wall knocks down one standing skeleton of its kind.
  - A backfired Command makes each skeleton strike your own front unit.
  - Enemies that reach the back row keep picking at random; shields first, then warriors, then the Bone Knight is for ordinary enemies.
  - Shield skeletons upgrade too: a Bone Wall hit at the limit makes shields tougher, a Raise hit makes warriors hit harder.
  - The three skills leave no mark and count as no Guard, Mend or Expose.
  - Skeletons are not units: they use no skill, do not count when the squad is wiped, and leave the field when they fall.
  - Working choices, not confirmed: the limit of 5, every skeleton number, the size of an upgrade, Command's multiplier. They live in `config.ts` (`undead*`).
- **Why:**
  - Tu's playtest said both armies fought like the plain squad; skeletons change what the screen shows every second.
  - Tu answered the three open rules (both backfires, back-row enemies) on 2026-10-21.
  - Tu rejects renamed marks, so the skills leave none, as Pack Bite does.
  - The numbers were tuned so the build bot completes about 1 run in 3 (32%, n=800, 2026-10-21), as the old Undead did.
- **Replaces:**
  - The Undead lines of "Each army fights its own way" (now built), and the open points in "Undead skeletons: who takes enemy hits, the limit, and upgrades"; its other lines stand.

## [2026-10-21] [game] Undead skeletons: who takes enemy hits, the limit, and upgrades

- **Decision:**
  - Enemy normal hits go to shield skeletons first, then warrior skeletons, then the Bone Knight.
  - Slams stay random: a slam can land on anyone, a skeleton or a unit.
  - At most 5 skeletons stand at once.
  - A skill hit with 5 standing raises nothing; it makes every skeleton of that kind a little stronger.
  - The boost lasts the whole fight and covers skeletons of that kind raised later.
  - Units keep their normal hits whether or not a skill is ready; skeletons hit on their own timer.
  - Working choices, not confirmed: the limit of 5, how much stronger each boost makes a skeleton, and whether shield skeletons get a boost too.
  - Picture: `design/HANDOFF.md` "Options sets", frame 12.0B (redrawn to this).
- **Why:**
  - Tu wants the shield skeletons to be a real wall, with the Bone Knight behind it.
  - A random slam keeps the army from being safe: Tu rejected "the slam always breaks a shield skeleton".
  - A hit that upgrades when the army is full means a skill is never wasted.
- **Replaces:**
  - The 2026-10-21 entry "Each army fights its own way" line "shield skeletons take slams for the squad"; its other lines stand.

## [2026-10-21] [game] Each army fights its own way: skeletons, a pack pounce, orbs

- **Decision:**
  - Each army changes what its skills leave on the field, not only numbers. Tu picked canvas frames 12.0B, 12.0C and 12.0D.
  - Undead: every skill hit raises a skeleton that stays all fight; shield skeletons take slams for the squad.
  - Undead: one Wraith skill sends every skeleton at the enemy at once.
  - Beasts: one shared pack bar, filled by every bite, replaces each beast's own skill bar.
  - Beasts: when it is full, the whole pack jumps on one enemy together; a chain jumps again.
  - Mages, a third army: each skill hit adds an orb that works alone on a steady beat; an orb past a small cap pushes the oldest out and it bursts.
  - Replaced: Undying, Grave Guard, Soul Bolt, Blood Rite, Pack Bite, Roar, Herd.
  - Unchanged: the army pick before round 1, the three roles, five Beasts fielded, merge heroes off.
  - Each army is built in its own session; the order is open.
  - Working choices, not confirmed: skill and army names (Mages included), all counts and numbers.
  - Pictures: `design/HANDOFF.md` "Options sets", frames 12.0A to 12.0D.
- **Why:**
  - Tu's playtest: both armies fought like the plain squad, "someone fire a beam to the other one".
  - Undying rarely happens, and Pack added skills to a fight that already had plenty.
  - A Hades weapon or the Slay the Spire orb character changes what the screen shows every second.
  - Rejected: a bleed mark for Beasts, because it is Exposed or Burn under another name.
  - Rejected: Grow (a beast gets bigger per kill) as the Beasts rule; never drawn.
- **Replaces:**
  - The Undead and Beasts rules and skills in the 2026-10-21 entry "An army picked before round 1 shapes the run"; its other lines stand.

## [2026-10-21] [game] An army picked before round 1 shapes the run; merge heroes stay off while one is picked

- **Decision:**
  - A run opens on a pick between two armies, Undead and Beasts, before round 1.
  - An army changes every unit: its name, look, base skill, and one rule for the whole squad.
  - Undead rule, Undying: each unit gets back up once per fight, then hits harder.
  - Beasts rule, Pack: five units are fielded instead of three, and each time a Beast hits an enemy the other Beasts' skill bars fill a little.
  - A unit keeps its role (Tank, Damage, Healer), so rows, the tank lock, offers and role runes work unchanged.
  - Merge heroes are off in an army run; their code stays on `dev/merge-heroes`, not merged into `main`.
  - Working choices, not confirmed: Soul Bolt also exposes; Pack Bite is one hit worth 6 per Wolf; Roar fills bars on its first hit only; Beasts start with 7 units.
  - Built from canvas 10.0A (pick before round 1); 10.0B was not built. Numbers: `sim/armies.ts`, `sim/config.ts`; screens: `design/HANDOFF.md` sections 10 and 11.
- **Why:**
  - Tu's playtest: a merge hero arrives at round 7, needs lucky offers, leaves the first six rounds unchanged, and a new player never learns it exists.
  - A choice before the first fight that changes every unit is the Hades-weapon shape Tu asked for.
  - It differs from the rejected 2026-10-19 "one hero picked at run start": that hero joined five ordinary units; here the whole squad changes.
  - Evidence, build bot, 2026-10-21: run completion about 31% Undead (n=600), 24% Beasts (n=800), 26% plain squad (n=300).
  - Rejected: the pick after the round 1 win (10.0B), because the first fight would still be a plain squad.
- **Replaces:**
  - Merge heroes as what shapes a run (2026-10-19 and 2026-10-20 entries); those stay as history.

## [2026-10-20] [game] A backfired freeze skips the unit using it

- **Decision:**
  - A backfired freeze (Tank's Freeze, Damage's Frostbolt, Healer's Chill) never picks the unit using it.
  - It lands on another of your units instead.
  - With no other unit left, that freeze does nothing, and a skill where every part does nothing ends, as it already did.
  - The fix is in `pickFreezeTarget` and the Chill case in `sim/fight.ts`; checks are in `checks/abilities.ts`.
- **Why:**
  - A skill ends only on its user's own turn, and a frozen unit never gets one.
  - While a freeze skill runs, the fight keeps every unit it froze frozen, so a self-frozen unit could not end its own skill.
  - Nobody else can start a skill while one is open, so the whole squad stopped chaining until the fight ended.
  - The Tank was hit most because a backfire picks among your units with the Tank weighted highest.
  - Evidence, forced backfires, 20 fights, 2026-10-20: the Tank froze itself in 13 and its skill ran to fight end in 19.
  - Rejected: let it freeze itself and end the skill on the spot (a harsher punishment, but a larger rule to explain).
- **Replaces:**
  - Nothing; it narrows the 2026-08-14 backfire rule "a freeze turned on yourself" to "a freeze turned on a squadmate".
  - Cheat sheet line updated; no canvas change.

## [2026-10-20] [game] A merge is the reward for a mini-boss win, and must leave a full squad

- **Decision:**
  - A win over a mini-boss (rounds 7 and 14) offers a merge in place of the usual three offers.
  - "Not now" shows the round's usual offers instead.
  - A merge is offered only for a recipe the roster can make, and only if enough living units remain to fill every fighting slot afterwards.
  - A hero of each kind is made at most once per run, so a run makes at most two.
  - Built on branch `dev/merge-heroes`, not merged into main; the rules are in `sim/heroes.ts`.
  - Working choices, not confirmed: the game picks the most tired unit of each role; the hero joins fresh; a hero counts as its main role for stat offers; the Twin copies only the skill.
  - Still open: whether role upgrades carry into a hero.
- **Why:**
  - Settles the 2026-10-19 open point that the start squad already holds recipes: nothing merges before round 7.
  - Rounds 1 to 6 collect units, so the first hero is a choice among what the squad holds.
  - A merge costs three units for one, so the full-squad rule makes the second hero something to recruit toward.
  - A fixed moment is found by a player who only taps defaults; a squad-screen menu is not.
  - Rejected: merging any time from round 7 on the squad screen (no fixed moment, no limit on heroes).
  - Rejected: a merge as one of the three offers (it competes with runes for the pick).
  - Evidence, build bot, n=1000, 2026-10-20: 31.7% of runs made a hero; completion 26.1% with merges, 25.6% without.
- **Replaces:**
  - Nothing; it adds to the 2026-10-19 entry and resolves its "start squad" point.
  - Rules and screens: `design/HANDOFF.md` sections 8 and 9, frame 8.0.

## [2026-10-19] [game] Run variety comes from merge heroes: three units become one hero

- **Decision:**
  - Three basic units (Tank, Damage, Healer) merge into one hero; the three leave the squad.
  - Three roles in three pieces give ten recipes, all open and visible from round 1.
  - A run is limited by which units the offers bring, not by hidden recipes.
  - A hero stands in the front row when two or more pieces are Tanks, else in the back row.
  - A hero has a gift that is always on and a skill that goes again like any skill.
  - Working names: Golem, Berserker, Paladin, Assassin, Dragon, Necromancer, Priest, Treant, Vampire, Twin.
  - Gifts, skills and numbers are a drawn proposal (canvas 8.1–9.10); nothing is built and the numbers are made up.
  - Tu's later intent: introduce heroes gradually across runs; how is not decided.
  - Not settled: the start squad of six already holds round 1 recipes; Prayer and Bloom are the same skill; Prayer hits the enemy three times.
- **Why:**
  - Status synergy alone bores Tu in under 10 rounds; runes never change how a run plays.
  - Hades weapons and Slay the Spire heroes change how a run plays; shared upgrades then mean different things under each.
  - Merging three into one is a familiar mobile pattern; each hero is one name that says what it does.
  - Tank, Damage and Healer stay the core: they are the ingredients, and a hero costs three of them.
  - A visible recipe is a goal to chase: "one more Damage and I get my Necromancer".
  - Rejected: four leader ideas (Relay, Totems, Souls, Tag team), too hard to picture.
  - Rejected: one hero picked at run start; the run is stuck with it and strength still came from the basic fighters.
- **Replaces:**
  - Nothing; the rune pool stays and heroes add to it.
  - Rules live in `design/HANDOFF.md` sections 8–9; `design/tools/gen-heroes.js` redraws the frames.

## [2026-10-17] [game] Wanderer is removed from the first picks, leaving five

- **Decision:**
  - The round 1 pick draws 3 of 5 runes: Pyre, Rime, Augur, Citadel, Frenzy.
  - Wanderer is gone and nothing replaces it. The squad now grows only through the mid-run "Bigger squad" offer.
  - The code is `sim/cards/defs/relic.ts`, `sim/relics.ts` (`applyRelic`) and `sim/cards/index.ts`.
- **Why:**
  - Measured 2026-10-17, n=3000, build bot: runs that took Wanderer completed 73% (361 of 492); the other five picks together 26% (647 of 2492).
  - The "about 35%" for the other picks in the earlier entry on starting units was wrong; 26% is the figure.
  - Haven (benched units heal and rest faster) was tried as a replacement: 10.6% of its runs completed, and the same with its effect switched off. A benched unit already heals fully and fatigue stays under 10, so no setting of its number could help.
  - Tu chose dropping Wanderer over giving it a cost, and over swapping in a new rune.
  - With five picks the bot completes 25.5% of runs, from Augur at 39% down to Pyre at 15%. Not rebalanced here.
- **Replaces:**
  - Wanderer's squad spot in "A run starts with two of each role, and Wanderer gives a squad spot" (2026-10-17).

## [2026-10-17] [game] A new player should win about 1 run in 4; the bot's target comes from real players

- **Decision:**
  - The aim is that a new player wins about 1 run in 4.
  - The bot's run-completion number is not picked directly. It is set by comparing the bot with real players' runs.
  - The comparison uses how far each run got (round reached), because a handful of real runs is too few to give a win rate.
- **Why:**
  - The bot picks offers by a fixed rule, so its completion rate only means something once we know how a human compares to it.
  - Measured 2026-10-17, n=3000, same offers: bot completion was 33.6%, but runs that took Wanderer completed 73% against about 35% for the other first picks. One rune lifts the headline number.
  - Tu picked 1 in 4 from three options: 1 in 2, 1 in 4, 1 in 10.
- **Replaces:**
  - The 17–22% bot completion target from September.
  - STATE's open item "pick a target for run completion".

## [2026-10-17] [game] A run starts with two of each role, and Wanderer gives a squad spot

- **Decision:**
  - A run starts with six units: two Tank, two Damage, two Healer. Three are fielded, three wait on the bench from round 1.
  - The first three keep their old ids, so a seed names them as before.
  - Wanderer no longer adds a fourth unit. It adds one squad spot, so four units are fielded from the next round (capped at the squad cap).
  - The code is `makeStartingRoster` in `prototype/src/sim/roles.ts`, `startingPerRole` in `sim/config.ts` and `applyRelic` in `sim/relics.ts`.
  - The squad-mix choice is now open from round 1: any three-unit mix can be fielded, for example no Tank and two Damage.
- **Why:**
  - A playtest friend said the game feels like an idle game because there is too little choice.
  - With three units and three spots there was nothing to swap until a Recruit offer came, so the squad pick was not a choice early.
  - Wanderer's extra unit would be near-worthless on a bench of three, so it became a different kind of power.
  - Measured at n=3000, the same offers: run completion went from 1.6% to 33.6%. Runs that took Wanderer completed 73% against about 35% for the other first picks.
  - That jump is not retuned here. Tu decides whether it is acceptable.
- **Replaces:**
  - "A run starts from three units" in the 2026-09-23 entry on three roles.
  - Wanderer's old text, "a fourth unit of a random role joins your squad".

## [2026-10-17] [game] Your squad stands in two rows of one size, named FRONT and BACK

- **Decision:**
  - A Tank stands alone in a front row. Everyone else stands in a row behind it.
  - Every squad body is one size and none is dimmed, so the Tank is told by colour, name and tag, not size.
  - The words FRONT and BACK sit at the left end of each row, on the round screen and the fight screen.
  - The round screen also draws a dashed line between the rows.
  - A squad with no Tank is one flat row with no words. An empty slot sits in the back row.
  - The enemy side keeps its big boss and small minions.
  - Your squad no longer pops forward when a back unit is struck. It keeps the attacker-coloured ring.
  - The code is `buildSide` and `appendSquadRows` in `prototype/src/render/fightView.ts`, `squadRowsHtml` in `render/roundParts.ts`, and `.rank-row`, `.fo-rankrow` in the CSS.
- **Why:**
  - A playtest friend saw "a big one and several subordinates", not a front and back line, and Tu agreed.
  - The Tank was drawn about twice the size of the others, dimmed them, and set them at its sides. That is the same look the enemy side uses for a boss and its minions.
  - Tu picked B from five canvas frames (1.6A–E): A today, B words, C ground strips, D a tank line, E pads.
  - Bubbles over a back unit would cover the Tank's name and HP, so the rows sit far apart.
- **Replaces:**
  - The big Tank with smaller, dimmer units flanking it. Squad frames on the canvas were redrawn to match.

## [2026-10-17] [game] Normal enemy hits lock on the tank until it dies; only three enemy groups slip past

- **Decision:**
  - A normal hit from an enemy goes to the first living Tank, with no dice, until that Tank dies.
  - Ambush Raiders, Vanguard Outriders and Executioner Guards are the only exceptions (`reachesBackline`). Their normal hits keep the old weighted dice.
  - Slams are unchanged and can land on anyone. The slam popup row and the slam card now say "even behind your Tank".
  - A squad with no living Tank takes hits spread out, as before.
  - The code is `firstAliveTankId` in `prototype/src/sim/fight.ts` and `gruntReachesBackline` in `sim/encounters.ts`. `checks/tankLock.ts` pins it.
- **Why:**
  - The playtest friend had a Tank, still saw the backline hit, and nothing told them why.
  - Tu chose which enemies keep the reach, and chose "Tank until it dies" over spreading hits once the Tank is low.
  - Measured 2026-10-17, n=3000 greedy: run completion 3.4% before, 1.6% after. Not rebalanced.
- **Replaces:**
  - The rule that every enemy's normal hit rolled tank 3-to-1 and spread once the Tank was low. That roll now serves slams, the three groups above, and Tankless squads.

## [2026-10-17] [game] On the squad screen a unit can be dragged to swap, alongside the two taps

- **Decision:**
  - A living row, fighting or benched, can be dragged. Dropping it on another row swaps them, and dropping a bench unit on an empty slot fills it.
  - A fighter dropped on the bench area leaves an empty slot, so Done reads `Fill 1 empty slot`.
  - The two-tap swap and the one-tap empty-slot fill stay.
  - A fallen unit cannot be dragged.
  - A drag starts after a few pixels of movement, so a tap stays a tap.
  - On touch the drag starts from the ⋮⋮ grip only, so the rest of the row still scrolls the page.
  - The code is in `prototype/src/render/squadScreen.ts` and `.sq-grip`, `.sq-ghost` in `screens.css`. Canvas 4.1 draws the grips and the hint line.
- **Why:**
  - Tu asked for drag and drop on the change squad screen.
  - Tu picked D from four canvas frames: A today's taps, B drag the row, C drag the face, D drag both ways with grips.
  - Checked 2026-10-17 with a mouse in a browser on a hand-built roster. Not tried on a phone.
- **Replaces:**
  - The "a swap is two taps" line under 4.1 in `design/HANDOFF.md`. The taps still work, but they are no longer the only way.

## [2026-10-16] [game] In a fight, a tap on a status or the skill bubble pauses and opens its explainer card

- **Decision:**
  - A tap on a status pill on a unit opens that word's term card: Exposed, Burn, frozen seconds, shield number, guard pips, a bruiser's SLAM bar.
  - A tap on the skill bubble opens the unit's skill card (Guard, Mend or Expose), or Backfire while the bubble reads a backfire.
  - The fight pauses while the card is open and resumes when it closes, the same rule as the fighter popup.
  - A tap on the unit's body still opens the fighter popup. A pill tap opens only the card.
  - The result bubble (`N hits / M damage`) and the one-second status words stay untappable.
  - Nothing looks different, so no canvas frame was redrawn.
  - The code is `setTermTapHandler` in `prototype/src/render/fightView.ts` and `render/app.ts`, with `data-term` on each element.
- **Why:**
  - Tu asked for fight markers to open the same explain cards as the round screen.
  - Checked 2026-10-16 by type check and `check:ui` only. Not yet tapped through in a browser or on a phone.
- **Replaces:**
  - The "no tapping during a fight" line under 3.1 in `design/HANDOFF.md`, already reversed for the fighter popup.

## [2026-10-16] [game] The runes box has a RUNES title row with the count at its right

- **Decision:**
  - The box below the squad box on the round screen has a small grey `RUNES` title at its top-left and the count at its right, on one line, with the emblems below.
  - The box is one line taller than before.
  - The code is `upgradesSection` in `prototype/src/render/upgrades.ts` and `.up-head` in `screens.css`. It is drawn on canvas 6.1 and 6.2.
- **Why:**
  - Tu asked for a label of its own once relics and upgrades became one thing.
  - Tu picked C from four canvas frames: A none, B a pill, C a title row, D on the box's top edge.
  - Checked 2026-10-16 in a headless browser at phone width. Not seen on a phone.
- **Replaces:**
  - The "no title" and "label on the box's top edge" lines of the entry "Cards are called upgrades, drawn as one round emblem, in their own section".

## [2026-10-16] [game] Runes are named with one short mythic word each

- **Decision:**
  - 38 of the 40 runes were renamed to one short word each, for example Frost crown → Rime, Shatter → Rend, Execute → Doom, Second wind → Vigil. Aegis and Phoenix kept.
  - Only the `title:` text changed. Card ids, `CARD_DEFS` and every number are unchanged.
  - The full old → new list is in `design/HANDOFF.md` under 6.1.
  - New names avoid words the game already uses: Guard, Mend, Ward, Brace, Quake, Scorch, Siphon, Chill, Expose, Freeze, and the enemy "Glass Pair". So the duo Glass became Shard.
- **Why:**
  - Tu: the names should sound more like runes.
  - Tu chose all 40, in the style "short mythic words", over invented old-tongue words and "Rune of …" names.
  - Tu approved the old → new table when he approved the plan.
  - Measured 2026-10-16: batch completion still 3.3% at n=1000, so no numbers moved.
- **Replaces:**
  - Nothing. Older entries here keep the old names; read them through the table in `design/HANDOFF.md`.

## [2026-10-16] [game] Relics and upgrades are one thing, called runes; the first one counts toward the limit

- **Decision:**
  - On screen "relic" and "upgrade" are both "rune". The round 1 pick is just the first rune.
  - The first rune is drawn like any other: the same round emblem, no gold ring, no divider, no RELIC tag.
  - It counts toward the limit and can be dropped for a new rune.
  - The limit went up by one so a run holds the same total as before. The value is `cardCap` in `prototype/src/sim/config.ts`.
  - The pick screen no longer shows a box of what you hold, because not every row there is a rune.
  - The round 1 pick says "Choose a rune".
  - The batch player never drops the first rune, so batch runs behave as before.
  - The code is `render/upgrades.ts`, `offerScreen.ts` and `relicScreen.ts`, `applyOffer` and `defaultCardDrop` in `sim/offers.ts`, and `heldCount` in `sim/progress.ts`.
- **Why:**
  - Tu: a player need not tell a relic from an upgrade; some simply show up earlier.
  - Tu picked the name "Runes" and the limit rule (the first rune counts, one more slot) from text options.
  - Measured 2026-10-16, n=1000 with `--offers build`: 3.3% run completion before and after the rule change.
  - Checked 2026-10-16 in a desktop headless browser and on the live canvas. Not seen on a phone.
  - The round 1 pick screen and the drop step at the limit were not seen in a browser.
- **Replaces:**
  - From the entry "Cards are called upgrades, drawn as one round emblem, in their own section": the word "upgrade", the gold-ring relic set apart by a divider, and the count that left the relic out.
  - Its round emblem, its own box and the `+N All ›` fold still hold.

## [2026-10-16] [game] Cards are called upgrades, drawn as one round emblem, in their own section

- **Decision:**
  - On screen a card is an "upgrade". Role abilities, stats, recruits and recovery keep their names; "card" stays for the explainer cards.
  - The relic stays a relic: a gold ring, first, set apart by a divider.
  - An upgrade is one round emblem, a ring in its mark colour round its glyph. It is the same on the pick, the round screen, the run-over build row and the drop step.
  - On the round screen the upgrades are their own box below the squad box, with no title and no RELIC tag. Squad and bench stay together.
  - The count is upgrades only, a label on the box's top edge. The relic is not counted, so a relic alone reads 0/8.
  - Three upgrades or fewer all show. More shows the two newest and a `+N All ›` cell that opens a sheet of every upgrade.
  - The sheet states the cap rule: the relic does not count, and when full a new upgrade means dropping one.
  - The code is `prototype/src/render/upgrades.ts` with the offer, round and run-over screens. The sim and `cardCap` are unchanged.
- **Why:**
  - Tu: "cards" is hard to understand, and the pick should read as the same thing the round screen holds.
  - Tu picked from three canvas sets: emblem 6.2B, fold 6.3D, section 6.4C.
  - Tu's objections to the first shelf: it split squad and bench, its title and tag cost height, and "0/8" beside a relic confused.
  - Tu asked for the cap rule in the full list.
  - Measured 2026-10-16: the section is 81px, the old shelf 104px.
  - Checked 2026-10-16 in a desktop headless browser and on the live canvas; `npm run check` passes. Not seen on a phone.
- **Replaces:**
  - The text-chip "CARDS n/cap" row, "Your cards (n/cap)" on the pick, the run-over chips, and the shelf inside the squad box.

## [2026-10-16] [game] The post-win round summary screen is dropped

- **Decision:**
  - After a won fight, `Continue` on the result overlay (5.6) goes straight to the reward: the relic pick on round 1, the offer screen after.
  - The "Round N — Victory" text screen between them is removed from the prototype: its per-unit lines, spare-seconds line, chain line and cards line.
  - The run-over screen keeps the `?test=1` answer key. The run log still exports what the summary showed.
  - The code is `renderRoundRecap` in `prototype/src/render/runScreens.ts`, removed; `render/app.ts` calls the reward step directly.
  - Canvas frames 5.6 and 5.7 had notes about the recap; they are corrected. No frame ever drew the summary screen.
- **Why:**
  - Tu: "It's not needed now."
  - The screen was a text leftover that no canvas frame drew and the new screens do not use.
  - Its "chained ×N for 0" wording was an open item (call 12c); that item goes with it.
  - Checked 2026-10-16 in a desktop browser: round 1 went from Continue to the relic pick, round 2 to the offer screen. Not seen on a phone.
- **Replaces:**
  - The 900 ms switch from the result overlay to a text recap, and the second `Continue` after it.

## [2026-10-16] [game] A unit that falls in the fight takes ✕ eyes on its own colour

- **Decision:**
  - When a unit falls in a fight, its face becomes the two ✕ eyes of the fallen popup (2.6).
  - The body keeps its own colour (squad role colour, enemy red) and the fade it already had.
  - This holds on both sides and happens on the tick the unit falls.
  - A revive (Phoenix) puts the live face back.
  - The grey fallen body stays on the screens that are not a fight: the fallen popup, the squad screen, the bench shelf and the run-over screen.
  - The code is in `prototype/src/render/fightView.ts` (`setFallenFace`) and `render/faces.ts` (`deadFace`). The sim is unchanged.
  - Frames 5.5A, 5.6, 5.7 and the Rex behind 2.6 carry the same look.
- **Why:**
  - Tu asked for the face to change when a fighter dies. A fallen unit kept its live eyes and only faded, so a still read as dim, not out.
  - Tu picked B from four canvas options (5.13A to D) with "go with B" and gave no reason.
  - B keeps the role colour that C and D drop, so who fell stays readable mid-fight. That is my reading, not Tu's words.
  - Checked 2026-10-16 in a desktop browser: the ✕ eyes swapped in on the tick a unit fell and the fade held. Not seen on a phone; the revive was not exercised.
- **Replaces:**
  - The fight's fallen look: the live face with only a fade.

## [2026-10-16] [game] The charge shows as a border round one fixed-size skill bubble

- **Decision:**
  - When a unit's bar is full and its skill fires, one bubble pops over the unit. It is the same size for every skill and every count.
  - A bright streak of the bar's yellow runs from the bar's left end, up beside the unit, to the bubble's arrow tip while the bar drains.
  - The yellow border then runs round the whole outline from the arrow tip, arrow included, and stays closed while the skill plays.
  - The count (×2, ×3) appears inside the same bubble. The skill name slides left to make room.
  - The performer's bar stays empty during the skill and refills from zero afterwards.
  - Other units dim as a whole (name, HP, bar). A unit waiting at full stays steady yellow, dimmed.
  - All five skill cards (Chain, Guard, Mend, Expose, Backfire) and fight frames 5.2 to 5.5 carry the same look.
  - The code is in `prototype/src/render/fightView.ts`, `render/bubble.ts` and `style.css`. The sim is unchanged.
- **Why:**
  - Tu picked it from three canvas options (5.10A, B, C) as "exactly my point": the bar visibly builds into the bubble.
  - Tu's three fixes are all in: the flow runs to the bubble, the bubble never changes size, and the arrow fills with the border.
  - A fixed size means the old size escalation needs another signal: a brighter glow from 5 repeats and a `MAX` label at the cap. Those are my proposal, not yet seen by Tu.
- **Replaces:**
  - The display parts of the entry "A unit's charge bar stays full while its skill plays": the bar is now empty, not held full, and a waiting unit no longer pulses.
  - The sim rule in that entry (charge held while the skill plays, restart at zero) stands.
  - The tag sizes (small, bigger, biggest) of the 2026-10-15 fight redraw.

## [2026-10-16] [game] A unit's charge bar stays full while its skill plays, and is yellow only when full

- **Decision:**
  - A unit's charge bar is held full for the whole time its skill plays, and restarts at zero when the skill ends.
  - The unit gains no charge while its own skill plays; anything it would have gained is thrown away.
  - The bar is white while it fills and yellow only when it is full: ready, waiting behind another unit's skill, or in use.
  - A unit waiting behind another skill pulses; the bar flashes when the tag appears over the unit.
  - The "nearly full" yellow from 85% is dropped.
  - The code is in `prototype/src/sim/fight.ts` (`restartCharge`), `render/fightView.ts` (`updateSide`) and `style.css`.
- **Why:**
  - The bar emptied the instant the skill started and began refilling from the unit's own hits while the tag counted ×2, ×3, so it did not read as what fires the skill (Tu).
  - Yellow came on at 85% of the sim value while the slow-moving bar still looked about 70% full, and went off at exactly full, so it looked like a random flash.
  - A full bar waiting behind another unit's skill was plain white, with nothing marking it as ready.
  - Measured 2026-10-16, n=1000 greedy: run completion 2.9% before and 3.3% after; chain damage share 43.7% before and 42.6% after. No balance change seen.
- **Replaces:**
  - The reset to zero at the moment a skill starts (2026-08-14 chain rebuild).
  - The near-full pulse at 85% (2026-08-14 dread beat).

## [2026-10-16] [game] A slam ends on a strike beam, a longer lunge, a shockwave, a heavier shake and a bigger number

- **Decision:**
  - On release the slam's aim line snaps into a thick beam, and the hit lands at that instant.
  - In the last 0.2s of the wind-up the slammer swells and pulls back from its victim.
  - On release it lunges farther than a normal hit does, and the victim is knocked back.
  - A red ring bursts from the victim and a red flash runs round the arena's edge.
  - The shake is stronger and longer than a chain's.
  - The number is 45% bigger than its built size, with a pop-in.
  - The values live in `prototype/src/render/fightView.ts` (`SLAM_*`) and `prototype/src/style.css`.
- **Why:**
  - Once every normal hit drew the same quick line, a slam ended on that same line and read as a normal hit, weaker than it is.
  - Tu saw six options as looping phones on a canvas frame and chose the strike beam, the step-in, the shockwave and the heavier shake and number together.
  - The built number already scaled with the damage share of the victim's HP, so the boost is on top of that rule, not a fixed size.
  - It is screen-only: the sim never reads render code, so no balance changes.
- **Replaces:**
  - The slam ending on a second normal-hit line, a flash and a small shake (the 2026-09-13 slam-visibility pass).
  - The six-option frame, 5.8, which is dropped.
  - Not settled: frame 5.3B still draws the old hit.

## [2026-10-16] [game] A hit is drawn as a quick growing line, not a travelling dot

- **Decision:**
  - Every hit, heal and chain hit is a thin glowing line that grows from the attacker to the target, then fades.
  - It is the line the term cards already used.
  - The hit lands as the line arrives.
  - A back-rank unit's own shot is a straight line.
  - Only a hit that skips a living front-rank unit curves.
  - After Tu's first look the draw was slowed a little; the timing is `--tracer-ms` in `prototype/src/style.css`.
- **Why:**
  - Tu found the card's line far clearer than the small fast dot: one stroke says who hit whom.
  - A line that touches the target as the number appears keeps the cause and the effect together.
  - The draw time is screen-only, so slowing it cannot change fight length, chain frequency or difficulty.
- **Replaces:**
  - The travelling-dot tracer (the 2026-08-06 attribution pass).
  - The curved path for a back-rank attacker's own shot.

## [2026-10-16] [game] Units have names of their own, drawn from a fixed pool by the run seed

- **Decision:**
  - Each unit gets a short name from a fixed pool when it is made, such as Bram, Ivy or Sol.
  - The draw is seeded from the run seed and the unit's index, so a seed replays the same names.
  - A name already in the roster is skipped.
  - The draw uses its own stream, never the fight RNG.
  - Lab, batch and check squads keep role labels.
- **Why:**
  - The canvas frames name every fighter, and a player has to tell units apart to link a skill to the unit that used it.
  - The seeded draw keeps a seed's run reproducible, which the determinism check relies on.
  - Tu chose the seeded pool over fixed-by-order and player-typed names.
- **Replaces:**
  - The open question "where do unit names come from" in STATE.
  - Units named from the role label and an ordinal ("Tank 2"), set in `sim/roles.ts`.

## [2026-10-16] [game] A dead unit's slot stays empty, and Fight waits for the player to fill it

- **Decision:**
  - When a fielded unit dies, its slot is empty on the next round screen, drawn as a dashed "Empty / Tap to fill" ring.
  - Fight is disabled and reads "Pick N from the bench" until every slot is filled.
  - The fill is one tap on a bench unit on the squad screen.
  - A slot that appears from a reward still fills itself.
  - The headless sim and the batch bot keep auto-filling (`defaultFieldPick`).
- **Why:**
  - Tu asked for frame 1.5 to be built as drawn.
  - A silent swap hides that a unit fell and who replaced it.
- **Replaces:**
  - 2026-10-02 "The pick screen keeps last round's squad", for the dead-unit case only.
  - Fight is no longer accept-default in that one case.
  - Not settled: two units dead at once is not drawn; with no living bench unit the run already ends (`canFieldSquad`).

## [2026-10-16] [game] The fight announces a skill with a tag on the unit that uses it; tapping a fighter pauses

- **Decision:**
  - A speech-bubble tag on the performer replaces the top chain banner, its pips and its running total.
  - The tag is small on a first use and shows a ×N count from the first repeat.
  - The tag is bigger from five, and reads MAX at the cap; a backfire has a red border.
  - Fight text never says "chain"; that word stays on the cards and popups.
  - Tapping a fighter mid-fight pauses the fight and opens its popup.
  - A round ⏸ button replaces the Pause and Step buttons, and Step is removed.
  - Pausing stops every fight timer, not only the playback clock.
- **Why:**
  - A playtest friend could not tell what "chain" meant or which unit caused it, because the banner sat far from the performer.
  - Tu asked for the announcement to sit near the performer.
- **Replaces:**
  - "No tapping during a fight".
  - The fight HUD and end card in `render/fightView.ts`.
  - Not settled: whether the tag alone teaches ×N; ask the playtest friend.

## [2026-10-16] [game] Same-kind enemies share one popup chip with a count, and the chip row scrolls past seven

- **Decision:**
  - In the fighter popup's switcher, enemies of one kind share a single chip with a ×N badge.
  - Units group by name prefix, so "Acolyte 1" and "Acolyte 2" share a chip.
  - The ‹ › arrows still step through each unit, each with its own HP.
  - Past seven chips the row scrolls sideways on one line, with a fade on a hidden side.
  - The open chip is scrolled into view.
- **Why:**
  - Tu asked for the header to hold many heroes and enemies without tiny chips or a second row.
  - Seven chips is the real maximum today, so the scroll only matters if the squad cap grows.
- **Replaces:**
  - A chip per enemy body.
  - The squad cap is `maxSlots` in `sim/config.ts`; not restated here.

## [2026-10-16] [game] A fallen fighter has a popup: grey face, greyed skill, the way back in place of Fatigue

- **Decision:**
  - A dead fighter's popup has the layout of a living one, with a grey body and ✕ eyes and no FALLEN tag.
  - The skill tile stays, greyed and tagged LOST; the HP chip reads 0 of max with an empty bar.
  - A "Bring Rex back" card replaces the Fatigue card: a Revive reward after a win brings the unit back, as tired as it fell.
  - One popup, over the fight screen, serves both the fight and the round screen (frame 2.6).
- **Why:**
  - Tu judged the face and the greyed look enough; a tag adds nothing.
  - The Fatigue card's Chain and Backfire odds mean nothing for a unit that is out.
  - Tu ruled that the fight screen is the only screen needed, used from both places.
- **Replaces:**
  - The first take of 2.6 (two phones, a red FALLEN tag, a tap on the bench shelf); never logged.
  - Revive HP is `reviveHpFraction` in `sim/config.ts`, and which unit a Revive names is in `sim/offers.ts` (the last fallen in roster order, not the last to die); neither is restated here.
  - Not settled: how the popup opens from the round screen; whether a greyed tile reads "lost" or "not ready"; what a held Phoenix does. Canvas only, not built.

## [2026-10-16] [game] A dead squad member stays in the squad's chip row, greyed, never set apart

- **Decision:**
  - In the fighter popup's switcher, a fallen fighter keeps its place among the squad chips, greyed, with ✕ eyes.
  - The squad group stays together and the enemy chips follow it; a dead unit is never moved to the end.
  - This covers the switcher row only; the round screen's bench shelf (1.5) is unchanged.
- **Why:**
  - Tu ruled that the team in the squad stays together, dead or not.
- **Replaces:**
  - The first take of frame 2.6 (canvas version 75), which put the fallen unit after the enemy chips; never logged.
  - Not settled: how the popup opens from the round screen, where 1.5 still keeps dead units on the bench shelf.

## [2026-10-15] [game] The fight text never says "chain"

- **Decision:**
  - Fight text names a skill use by its skill and a count (`EXPOSE ×3`); the word "chain" does not appear.
  - A stop reads STOPPED, a backfire reads BACKFIRE ×N, a result reads "N hits · N damage".
  - "Chain" stays on its term card (3.9) and in the popups, where it is explained.
- **Why:**
  - A playtest friend did not know what chain is and found it constantly appearing.
  - A word only this game has needs teaching at the point of use, and the fight has nowhere to teach it.
- **Replaces:**
  - The built HUD wording `NAME — CHAIN ×N` and `NAME'S CHAIN — N HITS`. The code and `CHEATSHEET.md` still say chain.
  - Builds on the 2026-10-15 entry "The move is a skill; chain means only that the skill goes again".
  - Not settled: whether `×N` and the skill name are clear without a caption; a first-run caption is not drawn.

## [2026-10-15] [game] A skill is announced by a tag on the unit that uses it, with no top banner

- **Decision:**
  - The announcement is a speech-bubble tag on the performer's head, its tail pointing at the body; beside the body when its column is full.
  - A first use is a small tag with the skill name; from the first repeat it gains a count; from 5 hits it is bigger and glows; the cap reads MAX.
  - A backfire is a red tag, a stop is a muted tag, and the result is a bubble over the same unit.
  - The top banner, with its seven pips and running total, is removed.
  - The glow, the dimming of the others and the line to the target stay.
- **Why:**
  - A playtest friend could not link the announcement to the unit doing it; the banner sat up to about 250px away.
  - The glow, the dimming and the line already exist in the built game, and the friend still missed them.
- **Replaces:**
  - The dedicated chain HUD at the top of the fight (2026-08-17). Canvas only: the code still draws the top HUD.
  - A top banner `NAME · SKILL ×N`, drawn and replaced the same day, never logged.
  - Not settled: readability of a tag over a 30px back-rank body on a real phone.

## [2026-10-15] [game] Tapping a fighter during a fight pauses it and opens its popup

- **Decision:**
  - A tap on a fighter mid-fight pauses the fight and opens that fighter's popup (2.1 to 2.3).
  - A small pause button sits in the fight card's corner; closing the popup or pressing play resumes.
  - No fight frame draws the popup, because it is the same as on the round screen.
- **Why:**
  - A popup over a running fight would hide the fight, so the tap must pause it.
  - Tu judged the popup mostly the same on both screens.
- **Replaces:**
  - The rule "no tapping during a fight" (`design/HANDOFF.md`, under 3.1) and its open call 10a.
  - Not settled: whether a first-time player finds the tap without a hint.

## [2026-10-15] [game] The fight screen shows only what the fight needs, and the shield screen is dropped

- **Decision:**
  - The fight screen has no round strip, no ENEMY / YOUR SQUAD zones or tags, no VS pill and no enemy badges.
  - A body shows its face, its name only (no skill beside it), its HP bar and number, and for the squad the charge bar.
  - The two sides read from the eyes and the bar colours, as on the built screen.
  - Every status is shown across the key-moment frames 5.1 to 5.6; there is no legend screen.
  - The shield-bar frame is dropped; its cases live in those frames, and the shield amount sits in the HP label.
- **Why:**
  - The round screen already teaches the sides, the squad and the terms.
  - Tu asked to keep only the necessary detail for the fight.
- **Replaces:**
  - The two-phone fight frame (old 5.1) and the shield-bar frame (old 5.2, then 5.7). Open call 5 closes; call 6 stays.
  - Not settled: whether a first-time player reads the sides without tags.

## [2026-10-15] [game] The switcher row scrolls sideways past 7 chips

- **Decision:**
  - When the fighter popup's switcher has more chips than fit, it stays one line and scrolls sideways.
  - A fade marks each edge that hides chips.
  - The open chip is scrolled into view when the popup opens and on ‹ ›.
  - Chips keep their size; they do not shrink to fit.
  - Drawn on frame 2.4 as an 8-chip what-if: six fielded against the Warden's side, scrolled to the open chip.
- **Why:**
  - Tu asked what happens when the row overflows; it had no answer past 7 chips.
  - Seven is the most any lineup makes today (squad cap 5, at most two enemy kinds in `sim/encounters.ts`), so the current game never scrolls.
  - A face smaller than the drawn chip stops reading.
  - A scroll lets the squad cap grow without a redesign.
- **Replaces:**
  - Nothing drawn; the row had no overflow rule.
  - Not settled: whether a fade alone tells a player more fighters are hidden. The sixth fighter and the 6-fielded backdrop are made up; nothing in the game fields six.

## [2026-10-15] [game] Same-kind enemies share one switcher chip with a ×N count

- **Decision:**
  - In the fighter popup's switcher, enemies of one kind share a single chip with a ×N badge.
  - Units group by name prefix, so `Acolyte 1` and `Acolyte 2`, or `Twin 1` and `Twin 2`, share a chip.
  - ‹ › still step through each unit, so each shows its own HP.
  - The enemy popup at 2.4 is now the Warden's, over a dimmed 1.4; the Anvil popup is gone.
- **Why:**
  - Tu asked for a header that copes with many heroes and enemies.
  - Without grouping, a full squad against Pack's five bodies is 10 chips; grouped, no lineup passes 7.
  - Same-kind units share the same popup text.
  - Tu picked this over two rows, smaller chips, and a scrolling row alone.
- **Replaces:**
  - One chip per body, and the Anvil popup at 2.4.
  - Not settled: whether `×2` reads as "two of these" at 9px; the ‹ › stepping through grouped units is not drawn.

## [2026-10-15] [game] The popup's Skill card is an ability tile, not a block of text

- **Decision:**
  - The Skill card in the fighter popup is drawn as a game ability tile.
  - It has a role-coloured frame with a glow and two corner brackets.
  - An emblem tile holds a drawn glyph: a shield for Guard, a plus for Mend, a crosshair for Expose.
  - The skill name is large and uppercase, with a small `SKILL` tag in the corner.
  - Two chips sit under the headline: a target chip and an effect chip in the mark colour.
  - The how-it-works text is two or three short icon lines.
  - Role colours are the ones the bodies already use.
- **Why:**
  - Tu found the all-text card too plain and asked for a more "gaming" look.
  - Chips and icon lines make the card scannable; the facts on it did not change.
- **Replaces:**
  - The flat card of a label, a name, a headline and a paragraph, from earlier the same day.
  - Not settled: not tested with a first-time player or on a real phone. Drawn on canvas frames 2.1, 2.2, 2.3 and 2.5; the styles are in `design/HANDOFF.md`.

## [2026-10-15] [game] A Fatigue card heads the Chain and Backfire odds and shows what fatigue changed

- **Decision:**
  - Chain and Backfire sit in a Fatigue card under the Skill card.
  - The card's left edge, its tier word and each ▲ take the tier colour.
  - Each row shows the odds and a ▲ from the fresh value; a Fresh unit shows no ▲.
  - Chain, Backfire and Fatigue use the drawn icons from their own term cards, in one aligned column.
  - The `⚠` text glyph is gone.
  - Fresh values come from `chainChanceByHitsSoFar` and `backfireAtFresh` in `prototype/src/sim/config.ts`.
- **Why:**
  - Tu found the link between the fatigue tier and the two odds weak while they sat in separate boxes.
  - Backfire had an icon and Chain had none, so the pair looked uneven.
  - The ▲ states the trade: fatigue buys a small Chain gain and a large Backfire cost.
- **Replaces:**
  - The plain fatigue line above the Skill card and the odds at the card's foot, from earlier the same day.
  - Not settled: the Fatigue term card (3.9) has no Chain column yet.

## [2026-10-15] [game] Chain and Backfire are written for each role, the popup drops Upgrades, and Damage gets frame 2.3

- **Decision:**
  - Each fighter's Chain and Backfire lines say what its own skill does, read from `sim/fight.ts`.
  - Guard (Tank): each repeat covers one more slam; a backfire steps aside and the next slam hits the weakest ally.
  - Mend (Healer): each heal is bigger; a backfire heals the enemy.
  - Expose (Damage): each hit is stronger and adds an exposed stack; a backfire hits the player's own squad.
  - Term cards 3.7–3.9 are worded the same way.
  - The popup has no Upgrades card for now.
  - The Damage popup moves from 2.5 to 2.3, so the three roles sit together; Anvil becomes 2.4 and the term path 2.5.
- **Why:**
  - Tu read the lines as damage-only, and a Tank and a Healer do very different things.
  - Guard's charge is flat per repeat, so "each hit is stronger" was wrong for it.
  - Tu judged Upgrades not needed yet.
- **Replaces:**
  - The role-neutral wording of the first popup pass and the old popup frame order.
  - `design/HANDOFF.md` holds the old-to-new frame map.

## [2026-10-15] [game] The move is a skill; chain means only that the skill goes again

- **Decision:**
  - A unit's move is called a skill.
  - Chain names only the repetition: the skill going again after its first use.
  - Chain keeps its own explainer card (3.7).
  - The fighter popups and term cards 3.7–3.9 follow this rule now.
- **Why:**
  - Tu: "chain" is a term only this game has, so it should not name the move itself.
  - A common word is already known to a new player.
  - Skill was chosen over ability, ultimate and special; ultimate implies smaller skills exist.
- **Replaces:**
  - The popup's CHAIN header and the "Bram's chain" tag.
  - Not settled: reward frame 6.1 (the `CHAIN` rail and "Tank chain — gains an ability"), the fight text ("IVY'S CHAIN ×N"), the code names (`chainEffectLines`, "chain abilities") and `CHEATSHEET.md` still say chain for the move. Tracked as call 12 in `design/HANDOFF.md`.

## [2026-10-14] [game] Guard pips and the freeze countdown sit above the body, off the face

- **Decision:**
  - The guard-pip pill sits just above the head of a hero.
  - The freeze countdown sits just above the freeze ring.
  - A frozen guarding Tank shows both, stacked, countdown on top.
  - This applies to enemies and heroes alike; guard pips only exist on the player side.
  - Mark badges stay on the body's bottom edge.
  - Shown on canvas frame 7.2, drawn at 2x in its "Above the body" panel.
- **Why:**
  - The body now carries eyes, and both labels covered them: the pips sat a quarter of the way down the body and the countdown sat in its centre.
  - Tu asked for them "a little bit above" the enemy or hero.
- **Replaces:**
  - The 2026-10-02 MarkSlots choice (option A) for where the guard pips and the countdown sit.
  - Not settled: the transient hero status popups use the same strip above a body, and the pips above the front-rank Tank touch the centre line. Both are noted in `design/HANDOFF.md`, not fixed.

## [2026-10-14] [game] Enemies get villain eyes, a different kind of eye from the squad's

- **Decision:**
  - Enemy bodies get eyes; Tu chose this over eyes on his own heroes only.
  - An enemy eye is a slanted almond with no white and a fixed scowl, and it never changes with state.
  - A squad eye is a white eye with a round pupil whose lids drop with fatigue.
  - The rule to teach: a white eye is one of my squad; a dark eye with no white is an enemy.
  - The Executioner gets a stronger scowl than a Guard.
  - The glowing-slits style (V1 on frame 7.1) is recommended and drawn on frame 7.2; the cat eye and the hollow eye stay candidates.
- **Why:**
  - A squad Breaking eye already looks angry, so an enemy eye has to differ in kind, not degree, to avoid being read as a fatigue stage.
  - Tu judged the clutter on the simulated fight screen and still wanted enemy eyes.
  - Fatigue exists on player units only, so enemy eyes carry character, not state.
- **Replaces:**
  - The heroes-only and eyes-only-when-tired variants from the same day's fight-screen comparison.
  - Not settled: which villain style; legibility on a real phone has not been tested.

## [2026-10-14] [game] Fatigue is shown as eyes on the body, not as pips

- **Decision:**
  - Each squad member's body carries two eyes whose lids drop as fatigue rises, with the whites going red-rimmed at the top tiers.
  - A Fresh body has open, alert eyes.
  - Small bodies use a size-tuned eye (bigger eyes, a solid lid band, a tinted rim); frame 7.1 draws both.
  - No word or number sits on the body; the fighter popup and the Fatigue card carry them.
  - The pip stack stays in the prototype until the eyes are built.
  - A word badge, an overheat glow, cracks and steam were drawn and dropped.
- **Why:**
  - Tu found the pips did not explain themselves, sat in a place that meant nothing, and read as progress.
  - Light around a body already means a chain firing or a slam winding up, so a glow could be mistaken for them.
  - Cracks read as decoration, and the steam looked wrong to Tu.
  - Eyes keep "stronger but riskier": the lids droop while the stare stays sharp.
- **Replaces:**
  - The tier-pip display of 2026-09-30, once built; and the "two directions to draw" step of the entry below, which this pick settles.
  - Not tested with a first-time player or on a real phone.

## [2026-10-14] [game] The chain charge moves to a bar under the HP bar, and the ring around the body goes

- **Decision:**
  - The chain charge becomes a thin bar under the HP bar.
  - The ring around the body goes, so a body is a plain circle on both screens.
  - Frames 7.1 and 7.2 sketch the bar; frames 5.1 and 3.7 still draw the ring.
- **Why:**
  - Tu intends to stop using the circle border for chain.
  - Light and outlines around a body already carry the chain-firing, slam and freeze tells, and a steady ring added to them.
  - A plain circle leaves the body free for the face.
- **Replaces:**
  - The ring-shaped chain meter of 2026-09-29.
  - Not settled: the bar's look. The prototype is unchanged.

## [2026-10-14] [game] Fatigue is drawn as a gamble, not a penalty, and the pip stack is up for replacement

- **Decision:**
  - The fatigue display must say "stronger but riskier", so a player sees a reason to push a tired fighter as well as a reason to rest it.
  - Two replacement directions get drawn side by side on the canvas before anything is built: a tired badge on the body (A) and a body that runs hotter (B).
  - An energy bar under the HP bar was considered and dropped.
  - The four-pip stack beside each unit (2026-09-30) stays in the prototype until Tu picks A or B.
- **Why:**
  - Tu found the pips do not explain themselves: they carry no word or icon, so they could mean anything.
  - Their place beside the fighter does not say what they belong to.
  - A stack that fills up reads as progress or charge, which suits a thing to avoid badly, and it sits next to the guard pips and the chain ring.
  - Fatigue is not a plain penalty in the sim: it makes chains hit harder and run longer while raising backfire odds (`fatigue*` and `backfire*` in `prototype/src/sim/config.ts`).
  - Other games signal a built-up cost with a word that shows only when it matters (XCOM 2 "Tired"), a change to the body itself (Slay the Spire's Wrath stance), or a meter with its danger line drawn (Darkest Dungeon 2's stress gauge).
- **Replaces:**
  - Nothing yet: the tier-pip display chosen on 2026-09-30 stays until a direction is picked and a later entry replaces it.

## [2026-10-13] [game] Round-screen stats are icons, and the Healer shows Heal, not Damage

- **Decision:**
  - HP is a small drawn heart and Damage a small drawn sword, each followed by its number, on one line.
  - The icons are light grey, so the heart is not mistaken for the pink exposed mark or the Ember heart chip.
  - The icons are drawn shapes, not emoji, so they look the same on every phone.
  - The Healer shows a green plus and its heal number where other fighters show Damage.
  - Popups and term cards keep the words "HP" and "Damage".
  - Applies to canvas frames 1.1, 1.2 and 1.3–1.5.
- **Why:**
  - Tu wanted a more compact stat line; five bodies in a row now fit on one line each.
  - The Healer heals instead of attacking, so "Damage 2" was a number that never lands (`healPerBeat` in `prototype/src/sim/roles.ts`).
  - Popup 2.2 already showed Heal; the round screen now agrees with it.
  - The popup is where a player learns what each icon means.
- **Replaces:**
  - The words "HP" and "Damage" on the round-screen frames, set on 2026-10-09.
  - The Healer's Damage chip on frame 1.1.
  - Not covered: a first-time player may not know the heart and sword before the first tap; no playtest has checked it.

## [2026-10-13] [game] A badge says an enemy has something special; the popup says what

- **Decision:**
  - An enemy with a special move wears a small badge on its body: a burst for a slam, a green plus for a heal.
  - An enemy with two special moves stacks its badges vertically on its own edge.
  - The sentence that explains a move is not on the round screen; the popup holds it.
  - HP and Damage stay under every enemy body, so the two sides can be compared at a glance.
  - Three frames show the busiest lineups: 1.3 (five Skirmishers), 1.4 (Vanguard mini-boss plus three Outriders), 1.5 (Warden plus two Acolytes against a full squad of five).
- **Why:**
  - Tapping any fighter or enemy already opens a popup, so the main screen should not carry the explanation (Tu).
  - Side by side, the right badge drifted toward Acolyte 2 and the slam read as the Acolyte's.
- **Replaces:**
  - A first version drawn the same day, with one line per enemy kind plus a slam and a heal sentence; it was replaced before it was logged.
  - Not covered: whether a badge is noticed without a legend.
  - Not covered: the badges are emoji and render differently per phone.
  - Not covered: the popup for an enemy with a slam or a heal is not drawn yet.

## [2026-10-11] [game] Tapping a fighter opens a popup; the chain rows leave the round screen

- **Decision:**
  - The CHAINS rows are gone from the round screen.
  - One muted line, "Tap any fighter to see what it does", sits above both sides, not inside the squad box.
  - The enemy is tappable too.
  - A tap opens a popup (canvas frames 9a–9d).
  - The popup holds: chips to jump between fighters, name, role tag and one-line job, HP now and max, Damage (the Healer shows Heal), a fatigue line, the chain, and upgrades.
  - The chain part gives the sentence, how it fires, the keep-going odds and the backfire odds.
  - Fatigue and backfire use a warning orange, kept apart from enemy red and term green.
  - A popup can open a term card: screen, popup, card, two levels deep.
  - There is no back button; the faded popup behind the card is the way back.
- **Why:**
  - The chain rows were too much for a new player to read at once.
  - The enemy needed to be tappable, so the hint line moved above both sides.
  - One place per fighter keeps the detail out of the main picture.
- **Replaces:**
  - The CHAINS rows on the round screen, added in the 2026-10-11 term pass.
  - Cards still do not link to each other; only a popup opens a card.
  - Not covered: whether the fight pauses while a popup is open.
  - Not covered: drawn on canvas only, not built, not playtested.

## [2026-10-11] [game] Tappable terms carry a dotted underline instead of the circled i

- **Decision:**
  - A tappable term is bold, in its own colour, with a dotted underline in that colour.
  - A term inside a card, or one that cannot be tapped, stays bold and coloured with no underline.
- **Why:**
  - The circled i after every term was too busy.
  - Tu picked the underline over a tinted tag label in a side-by-side.
- **Replaces:**
  - The line "a bold coloured word followed by a small circled i" in the tappable-terms entry below; that entry stays as written.
  - Not covered: no playtest has checked that a first-time player reads an underline as tappable.

## [2026-10-11] [game] The bench is a small preview shelf inside the squad box

- **Decision:**
  - On the round screen the bench is a shelf inside the YOUR SQUAD box, under the fighters.
  - Each benched unit is a small dimmed circle in its role colour, a muted name, and a thin HP bar.
  - A benched unit shows no role word and no fatigue.
  - A fallen unit is a grey circle with a red ✕ and no bar.
  - The shelf header has `Change squad ›` in bold blue.
  - Tapping the shelf opens the squad screen with nothing chosen yet.
  - Swapping happens only on the squad screen.
  - Round 1 shows one empty dashed spot, since nobody is benched.
  - The squad screen (canvas frame 12) uses the same names and role-coloured circles, and keeps the HP numbers and fatigue.
- **Why:**
  - The old one-line strip sat outside the squad box, so players skipped changing squad.
  - The bench must still look less important than the fighters.
  - The bench is only a preview; the details are needed on the squad screen anyway.
  - A swap suggestion banner was drawn and dropped: a weak suggestion is a bother, so the player decides.
- **Replaces:**
  - The strip "BENCH 2 units · Change squad ›" from the 2026-10-09 face-off redraw.
  - Not covered: frames 10 and 11 still show the old strip.
  - Not covered: no playtest has checked whether players now notice the bench.

## [2026-10-11] [game] Term cards do not link to each other

- **Decision:**
  - Words inside a term card keep their colour but have no circled i and cannot be tapped.
  - Only terms on the round screen open a card.
  - Closing a card (✕, "Got it", or a tap outside) always returns to the screen the player came from.
  - A card that leans on another term says its plain meaning in a few words instead of linking.
  - Guard, Fatigue and Backfire were reworded to do this.
- **Why:**
  - Swapping card for card let a player loop (Slam to Guard and back, Backfire to Fatigue and back) with no way back to where they started.
  - Tu flagged that this makes the cards hard to navigate.
  - One tap in and one tap out needs no back button and no history to track.
  - A casual phone player needs one card at a time, not a trail of them.
- **Replaces:**
  - The line "a term inside a card swaps to that term's card; cards never stack" in the entry below.
  - Not covered: drawn on canvas frames 13–21 only, not built.
  - Not covered: no playtest has checked that a card reads well without its linked terms.

## [2026-10-11] [game] Game terms are tappable, and each opens an animated explainer card

- **Decision:**
  - Nine terms get an explainer: Slam, Guard, Exposed, Frozen, Burn, Shield, Chain, Backfire, Fatigue.
  - Charge is explained inside the Chain card.
  - Wherever a term appears, it is a bold coloured word followed by a small circled i.
  - A tap opens a card: a short looping scene of the term in a fight, a one- or two-line meaning, and close (✕, "Got it", or a tap outside).
  - A term inside a card swaps to that term's card; cards never stack.
  - The move is named "Chain" on screen; frame 9's "Special moves" label becomes "Chains".
  - Terms are not tappable during a fight.
  - No hint line explains the circled i.
- **Why:**
  - The 2026-10-09 playtester could not act: slam, backfire and exposed meant nothing to him.
  - The face-off redraw of frame 9 fixed which side is which but still used slam and exposes unexplained.
  - The meanings that existed sat behind a tap nothing pointed to.
  - Tu wants each term shown happening, like a short cut scene, not only defined.
  - Tu kept the fight screen pure watching.
- **Replaces:**
  - Narrows the 2026-10-10 "explain itself" rule: a term's meaning sits behind a visible tap mark, not inline.
  - Replaces the per-row info mark of the 2026-10-10 face-off entry, on frame 9.
  - Not covered: drawn on canvas frames 9 and 13–21 only, not built; frames 6 and 10–12 are not marked.
  - Not covered: the term colour, the enemy unit named "Guard" and other points are open in `design/HANDOFF.md` call 9.
  - Not covered: no playtest has checked that players find and tap the marks.

## [2026-10-10] [game] Units get names of their own; the round screen draws the squad as fighters, not a role list

- **Decision:**
  - Each unit has a name of its own; its role shows as a small coloured tag, not as the name.
  - The YOUR SQUAD zone drops the one-line role descriptions ("Soaks up hits" and the rest).
  - Squad bodies are drawn as the fight screen draws them: plain role-coloured circles with ground shadows, no emoji.
  - The squad stands in the fight screen's ranks: tank in front nearest the VS line, the rest in the back row to each side.
  - The "3 fighters" count is removed.
- **Why:**
  - Tu found the squad zone on canvas frame 9 read as a list of roles to learn, not a line-up.
  - The name, the icon and the one-liner each said the role again, so a card read like a key on a map.
  - "Damage" as a name sat above the "Damage 8" stat, one word meaning two things.
  - The enemy was drawn as a body on the ground while the squad was drawn as emoji buttons.
  - The Special moves rows already explain each role, so the one-liners repeated them.
- **Replaces:**
  - Narrows the 2026-10-10 face-off entry: its YOUR SQUAD zone changes as above; the rest stands.
  - Replaces the `Tank 1`-style names built from the role label (`sim/roles.ts`) once built.
  - Not covered: drawn on frame 9 only, with made-up names (Bram, Ivy, Sol); frames 10–12 still show role names.
  - Not covered: where names come from in the game (a fixed pool, random, or chosen) is not decided.

## [2026-10-10] [game] The round screen becomes a face-off, with the bench on its own squad screen

- **Decision:**
  - The round screen draws the two sides as the fight screen does: a named ENEMY zone on top, a VS line, a named YOUR SQUAD zone below.
  - Every number carries a word: HP and Damage. Attack speed is not shown.
  - A slam shows its own damage.
  - Each ability reads as a plain sentence first, its old name after it, with an info mark showing it can be tapped.
  - Fatigue pips stay hidden while every unit is fresh.
  - The round screen shows the fielded squad, up to five units, as a read-only preview.
  - The bench lives on a separate squad screen, reached from one strip on the round screen.
  - Swaps happen only on the squad screen, in two taps: the bench unit, then the fielded unit it replaces.
  - "Hits for" was rejected as wording nobody uses; "Damage" replaces it.
- **Why:**
  - The cause of the confusion is in the 2026-10-10 entry on the playtest feedback.
  - An inline bench with the details popover open hid most of the bench (canvas frame 10, first version).
  - At the five-unit cap a bench row on the round screen would crowd it further.
  - Attack speed was left out to keep the stat chip short.
  - Accepted cost: two enemies with equal Damage can threaten very differently.
- **Replaces:**
  - Narrows 2026-10-02 "The pick screen keeps last round's squad": the pre-tick rule stands; where it is edited moves to the squad screen.
  - Replaces the role-band round screen once built; canvas frames 1–3 stay until the look is approved.
  - Not covered: drawn on canvas frames 9–12 only, not built, and Tu has not approved the look.
  - Open points are in `design/HANDOFF.md` under "Open calls for Tu" (item 8).

## [2026-10-10] [game] The next push is making the game explain itself, after the first outside playtest

- **Decision:**
  - Next work is making the game self-explaining to a new player, ahead of card firing and rebalance.
  - The round screen goes first, because it is where a new player first meets the game.
  - From that screen alone a player should be able to say who their squad is, who the enemy is, and what each side can do.
  - A term the player has not met gets a plain-words meaning where it first appears, not behind a hidden tap.
- **Why:**
  - Friends played the prototype on 2026-10-09 and called the hero-pick screen "very bad".
  - Nothing showed it was a head-to-head fight; the enemy and the squad sat far apart.
  - Nothing said which side was the enemy; "Anvil", "Pack" and "605/605" were unexplained, and what the enemy can do was not shown.
  - Nothing confirmed the player's own squad; "blackfire" and "slam" were unexplained, and the tooltip was hidden with no sign it could be tapped.
  - Read from code on 2026-10-09: the pick screen is a menu of role bands while the fight screen is a face-off.
  - Same read: the sides were unnamed, the encounter description was built then discarded (`_encounterBlurb` in `render/roundScreen.ts`), and enemy damage, slam and heal were never shown.
  - Tu's aim for the screen: a quick glimpse of the game, build a squad, fight the enemy squad, wipe it out to win the round.
- **Replaces:**
  - Re-orders STATE's Next up: card firing and rebalance move behind it, still wanted.
  - Not covered: the cause is read from code and the testers' words; no second playtest has checked a fix.

## [2026-10-02] [game] The pick screen keeps last round's squad

- **Decision:**
  - The round screen pre-ticks the squad fielded last round, minus any hero who has died.
  - Only an empty slot is filled automatically, by the old default rule (missing role first, then best remaining).
  - A living hero is never swapped out for being tired; resting a hero is the player's call.
  - The first round of a run uses the old default pick.
  - The headless sim keeps the rotating default (`defaultFieldPick`); only the screen uses `carryOverFieldPick`, both in `sim/roster.ts`.
- **Why:**
  - With 4 or more heroes the old default swapped fresher heroes in every round, and players were confused when their picks changed unasked.
- **Replaces:**
  - The round screen's use of `defaultFieldPick` for its pre-ticked squad.
  - Accepted cost: a player who only taps Play keeps the same heroes, and their fatigue keeps rising.
  - With a rested hero on the bench no Rest offer is forced, because `restForceAnyAt` ships off (2026-10-02 fatigue entry).
  - Not covered: batch numbers model a bot that rotates, so a tap-Play player's fatigue is unmeasured.

## [2026-10-02] [game] Marks and guard pips are drawn on the body, not in a row

- **Decision:**
  - Exposed/Burn badges and a guarding tank's pips are overlays on the unit's body, out of layout.
  - Badges straddle the body's bottom edge; the guard pips sit in a dark pill on the body.
  - A reserved row under the HP number and a stack beside the body were drawn on canvas frame 8 and rejected.
  - Both options are removed from the canvas.
  - The pill sits above the body's centre so a frozen guarding tank still shows its freeze timer.
  - The values live in `style.css` (`.mark-row`, `.guard-pips`); the change is in git.
- **Why:**
  - The old rows took height only while a mark was held, so each mark landing grew the card and shoved the centre line, the player row and the callout band.
  - The freeze ring was moved out of layout for the same bug on 2026-09-16.
  - A reserved row fixes the jump but costs field height all fight, even with no mark held.
  - A side stack takes no room but collides with a neighbour's fatigue pips at tight gaps.
  - Checked 2026-10-02 on a paused fight: with marks and guard injected on every unit, every layout rectangle measured identical.
  - Accepted cost: badges cover a slice of the chain ring at 6 o'clock and the lower edge of small bodies.
- **Replaces:**
  - The in-flow `.mark-row` and `.guard-pips` rows from the 2026-09-30 marks pass and the 2026-09-15 guard-visibility pass.
  - Not covered: how it reads on a phone with real stack sizes is unchecked until played.

## [2026-10-02] [game] Ease fatigue and backfire, keep Recruit common, make enemies pay for it

- **Decision:**
  - Fatigue and backfire stay the run's main risk, but the player gets real ways out.
  - Fatigue builds more slowly, a benched unit and a Rest card shed more, and the top of the backfire curve is lower.
  - A Recruit offer no longer fades late in the run, so a bench stays likely.
  - Enemies are tougher, so greedy completion stays near 6%.
  - Forcing a Rest offer when any fielded unit is worn was tested and not adopted; its knob ships off.
  - The values live in `sim/config.ts`; the change is in git.
- **Why:**
  - Measured 2026-10-02, `--offers build`, n=2000: 90% of lost fights held a backfire, against 31% of won fights.
  - Same batch: run completion was 2.2% as shipped, 43.5% with fatigue never rising, 55.1% with no backfire.
  - A fielded squad sat frayed from round 8 on, and a frayed chain backfired 24% of the time for less damage than a worn one (27 against 31), so pushing never paid.
  - Recruit showed on about one offer screen in eight, so a bench, the only free way to shed fatigue, was often missing.
  - After the change, greedy, n=3000: completion 6.3% (was 5.9%), chains backfiring 5.5% (was 11.3%), and a frayed chain hits slightly harder than a worn one (38 against 37).
  - Backfire was in 59% of lost fights, down from about 90% (n=2000, one step before the final enemy strength).
  - Forced Rest offered Rest on 55% of screens but left completion flat, because it spent slots Recruit and power picks needed.
  - Fight length rose to about 20s and chains are about 42% of player damage; both are measured, neither is checked by hand.
- **Replaces:**
  - The fatigue and backfire numbers from the 2026-09-30 entry "Fatigue replaces per-role backfire odds"; its mechanism stands.
  - Not covered: the greedy bot takes Recruit readily, so how a person feels this is unchecked until played.

## [2026-10-02] [game] The cross-run Collection is dropped

- **Decision:**
  - The Collection screen, its saved record of met cards, and its buttons are removed from the prototype.
  - Nothing is kept hidden behind a flag.
  - Duo cards still appear only once both parts are held; that rule never depended on the Collection.
- **Why:**
  - Tu: "No use at the moment."
  - It records what the player has met across runs, and nothing in the current bets (the fight pay-off, build identity inside one run) reads it.
  - It sat on the relic and run-end screens, adding a button to screens that are meant to be accept-default.
- **Replaces:**
  - The Collection placement in "A stranded round 1 win ends the run, and Collection sits on the run-end screens" and "No relic is pre-selected, and Collection appears after the first run".
  - The "collection screen shows unfound duos as silhouettes" line in the build-depth entry.
  - Players' old `autobattler.collection.v1` browser entry is left in place, unread.

## [2026-10-02] [game] Mend is not a Shield source, so Shield cards wait for a real one

- **Decision:**
  - A chain ability counts as a source of a mark only if it leaves that mark reliably.
  - Mend no longer counts as a Shield source.
  - Ward, Brace, Siphon and the Bastion relic still do.
  - A Shield card waits until the squad has been shown one of those.
  - "Shown counts as met" is unchanged.
- **Why:**
  - Mend shields only what it heals past full HP, which a squad rarely does.
  - Mend is a base ability, so every run met Shield on round 1 and was offered Shield cards from round 2 with no shield in the squad.
  - In a played run (seed 121068723, 2026-10-02) Spiked shield was held for three fights and no shield absorbed a hit in any fight.
  - Measured 2026-10-02, `--offers build`: Spiked shield fired in 50% of held fights before the change (n=1500) and 86% after (n=2000).
  - The same batch (n=1500) moved runs that end as a Shield build from 23% to 15%, and as an Exposed build from 19% to 29%, because Exposed is the only set open from round 1.
- **Replaces:**
  - Which abilities count as a mark source in the 2026-09-30 entry "A payoff card is offered only after the player has met every mark it reads".
  - Not covered: a Shield ability that was shown but declined still opens the Shield cards.

## [2026-10-02] [game] Brittle pays out as a freeze lands, not when it ends

- **Decision:**
  - Brittle exposes an enemy each time a freeze lands, by the seconds of that freeze.
  - It no longer waits for the freeze to end.
  - The per-second rate is a tunable in `sim/config.ts`.
  - Glass keeps its freeze-ends trigger for now, with the same flaw.
- **Why:**
  - A chain's Freeze stacks for about ten seconds, and the frozen enemy usually dies first, so the old trigger rarely fired.
  - In the same played run Brittle fired zero times over two fights with a Tank Freeze, in a build chosen around it.
  - Measured 2026-10-02, `--offers build`: the old Brittle fired in 72% of held fights (n=1500), and in 96% when the run had Frost crown's short freeze (n=3000).
  - After the change it fired in 85% of held fights and ranked fifth of 34 cards by win over expected (n=2000).
  - It copies Frostbite, which already pays burn per second of freeze, so a longer Freeze buys more.
  - A sweep of the rate moved the card's score little once past the lowest value, because Exposed caps at ten stacks.
- **Replaces:**
  - The "when a freeze ends" Brittle in the card pool of the 2026-10-01 entry "Build depth comes from cards on a "when X, do Y" engine, built all at once".
  - Not covered: Glass, Deep freeze, and the other cards that fire in under half their held fights.

## [2026-10-01] [game] A stranded round 1 win ends the run, and Collection sits on the run-end screens

- **Decision:**
  - A round 1 win that leaves too few units to field a squad ends the run. It gets no relic and no safety-net offer.
  - The Collection button is on the run-over and run-complete screens.
  - It also shows on the relic screen once any run has ended.
- **Why:**
  - Round 1 now rewards a relic only, so there is no offer slot to carry a revive or recruit.
  - Measured 2026-10-01 at n=3000: about 0.7% of round 1 wins lose a unit, so the case is rare.
  - A unit lost in round 1 is a real loss, the same as in later rounds.
  - The run-end screens are where a player has just finished a run and has something to look at.
- **Replaces:**
  - Settles the Collection placement left open in "No relic is pre-selected, and Collection appears after the first run".
  - Not covered by the safety net in `sim/offers.ts`, which still applies from the round 2 win on.

## [2026-10-01] [game] No relic is pre-selected, and Collection appears after the first run

- **Decision:**
  - No relic is pre-selected on the relic screen. The player taps one.
  - The Collection button appears only after the first run has ended.
- **Why:**
  - The relic screen now comes after a fight, so the player has seen enough to choose.
  - A pre-selected relic would look like a recommendation, and the offer screens avoid dressing any row as the right answer.
  - Before the first run ends, the Collection holds nothing, so the button is noise.
- **Replaces:**
  - The line "One relic is pre-selected" in the entry two below, "The relic pick moves from run start to right after the first win".
  - Settles the "when does the Collection button first appear" item in that same entry.
  - Not built yet; this logs the design only.

## [2026-10-01] [game] The relic pick is the round 1 reward, and a relic's job is run identity

- **Decision:**
  - The round 1 win's reward is the relic pick only.
  - Normal three-upgrade offers start from the round 2 win.
  - A relic's job is run identity: it sets the direction a run builds toward.
- **Why:**
  - Mixing relics into the normal offer screen makes them read as one more upgrade.
  - Two choices back to back right after fight 1 is heavy for a new player.
  - A screen of its own gives the relic its own moment.
  - Cost: one fewer normal upgrade per run.
- **Replaces:**
  - Settles the "relic replaces or adds to the first card offer" question in the entry just below.
  - Not built yet; this logs the design only.

## [2026-10-01] [game] The relic pick moves from run start to right after the first win

- **Decision:**
  - A run opens straight on round 1: default squad, Play. No screen asks for a choice first.
  - The relic pick comes after the first win, on every run, not only a player's first.
  - One relic is pre-selected on that screen, so accepting the default is one tap.
  - The draw stays random. No filter to relics the player has seen work.
- **Why:**
  - A new player can't judge a relic before watching a fight. Its text uses words not yet learned: chain, backfire, exposed, worn.
  - The pick was the one screen with no default. That broke the bet that every screen is accept-default.
  - After one fight the player has seen charge, a chain and an enemy, so relic text points at something real.
  - One flow for every run is simpler to build and test than a first-run special case.
- **Replaces:**
  - The relic screen as the first screen of a run (`render/app.ts`, `render/relicScreen.ts`).
  - The "choose before any fight" part of the 2026-10-01 build-depth entry below.
  - Not built yet; this logs the design only.
  - Not settled: does the relic replace the first card offer, or come in addition to it?
  - Not settled: when does the Collection button first appear?
  - Not settled: relic text needs a plain-language rewrite. Ember heart is hardest, since no backfire may have happened yet.

## [2026-10-01] [game] Shield shows as a segment on the HP bar in fights, not as a badge

- **Decision:**
  - In a fight, Shield is a teal segment on the unit's HP bar. The badge row no longer carries it.
  - When HP plus Shield is more than max HP, the bar rescales so both fit (the League of Legends way).
  - The HP ghost fill ignores rescales and lags only on real HP loss.
  - The Shield segment gets its own lag ghost, so a hit that eats the shield reads like an HP loss.
  - A small number stays on the segment, because some cards depend on the exact size.
  - The "BLOCKED N" popup goes. The shrinking segment is the feedback.
  - A shield breaking gets a flash on the bar, because Shatterguard fires on it.
  - The segment keeps the existing Shield color (`--mark-shield` in `style.css`).
  - Shield is still a mark. The ⛊ icon stays in card text, chips, the collection and the card intro gate.
- **Why:**
  - Shield is health-equivalent: it soaks damage before HP. Exposed and Burn are stack counts.
  - Dota 2 and League of Legends both draw shield on the HP bar, so players already read it that way.
  - Shield bash and Aegis depend on shield size, so a bare segment without a number loses information.
  - Rescaling would make the HP ghost look like damage taken whenever a shield lands, hence the ghost rule.
- **Replaces:**
  - The Shield badge in the fight view's mark-badge row (`render/fightView.ts`).
  - The "BLOCKED N" absorb popup.
  - Not built yet; this logs the design only.

## [2026-10-01] [game] Build depth comes from cards on a "when X, do Y" engine, built all at once

- **Decision:**
  - A fight raises events (a mark lands, a shield breaks, a freeze ends, a unit dies, a chain starts).
  - Every card is "when [event], do [effect]", and an effect raises events too, so one card can set off another.
  - A depth cap ends loops of cards feeding each other.
  - The build-depth ideas ship together: per-mark card sets, links between marks, cards that use stats,
    roles with three possible upgrades, duo cards, cards that build up in a fight, a run-start relic,
    and named cards with icons.
  - Duos are offered only once both parts are held; a collection screen shows unfound duos as silhouettes.
  - The batch report finds strong card pairs, so duos can come from measurement rather than from us.
- **Why:**
  - Upgrades gave Tu no "this would be strong with that" ideas the way Hades boons and Slay the Spire cards do.
  - The old pool had about 14 build pieces, one fixed upgrade per role, and payoffs that read a mark but never made one.
  - Tu rejected testing only the shield set, because a set he designed himself cannot surprise him.
  - Rules that connect cards through shared events create combos nobody wrote down.
- **Replaces:**
  - The fixed one-upgrade-per-role rule.
  - The eight hard-coded payoff branches in the fight code.
  - Evidence: a 2026-10-01 batch (n=3000) ranked cards and pairs by win over expected, and showed one relic far ahead until tuned.

## [2026-09-30] [game] Fatigue shows as tier pips beside each unit, on both screens

- **Decision:**
  - A unit's fatigue tier shows as a stack of 4 pips beside its token (pick screen) and its body (fight screen).
  - Pips are lit up to the current tier: Fresh 1, Worn 2, Frayed 3, Breaking 4.
  - Fresh lights 1 grey pip, so the stack never reads as empty.
  - The ring means charge only, on both screens.
  - The pick screen has no ring, since charge resets to 0 every fight.
  - Pips don't move during a fight, since fatigue only changes between fights.
  - The old per-role backfire-risk dots are gone from the canvas.
  - Backfire chance now appears only in the round screen's expanded card, per unit.
  - The chosen design is the FatiguePips frame on the design canvas; it is not built in code yet.
- **Why:**
  - After the 2026-09-30 fatigue change, the pick-screen ring showed fatigue while the fight-screen ring showed charge.
  - One shape meaning two things on two screens was the problem.
  - Tu saw three options drawn side by side (bar under HP, pips, pick screen without a ring) and chose pips.
  - Pips carry no extra row of height.
- **Replaces:**
  - The tier-coloured ring on the pick-screen token in `prototype/src/render/roundScreen.ts` (a later build pass removes it).
  - The pick-screen charge ring in the canvas frames.
  - The per-role backfire dots in the canvas frames.

## [2026-09-30] [game] A slam already aimed at the guardian counts as a full block

- **Decision:**
  - A slam that is already aimed at the guarding tank when it lands is a block, the same as one Guard pulls over.
  - It spends one guard charge.
  - It leaves the slammer Exposed.
  - It fires Bulwark if the squad holds that card.
  - Its event is tagged `guardHeld`, separate from `guard` (a redirect).
  - The view shows the tank's "takes the slam" tell and lunge, with no aim-line swing, since the target doesn't change.
  - The batch report's guard-charges-spent count includes held blocks.
- **Why:**
  - Tu saw no Exposed badge under a slammer when a slam was blocked.
  - A probe over about 2,900 fights found 317 slams that hit a live guardian with no mark and no charge spent.
  - Most of them locked on before the guard went up.
  - On screen they looked exactly like a block, so the mark's absence read as a bug.
  - The old rule skipped the same-target case to avoid wasting a charge. That predates marks.
- **Replaces:**
  - The same-target no-op in the guard logic of `prototype/src/sim/fight.ts`.
  - The redirect-only guard count in the batch report.

## [2026-09-30] [game] Fatigue replaces per-role backfire odds; it persists per unit across fights

- **Decision:**
  - Each unit carries its own fatigue, kept across fights for the whole run.
  - The round screen shows it as tiers (Fresh, Worn, Frayed, Breaking), not a number.
  - Fatigue rises when a unit is fielded, when it loses HP, and when its chain backfires.
  - Fatigue falls when a unit sits on the bench, or when a Rest reward card is taken.
  - The offer safety net forces a Rest offer when every fielded unit is past the sweet spot.
  - Fatigue affects chains only: higher fatigue makes chains slightly longer and slightly stronger.
  - Backfire chance has a small floor when Fresh, so no chain is fully safe.
  - Backfire chance then climbs steeply, so the best expected value sits mid-fatigue and drops at the top.
  - Breaking is the top of that curve, with no separate event.
- **Why:**
  - Per-role backfire odds were hidden numbers the player never chose. Fatigue is visible and caused by rotation.
  - The 2026-08-19 affinity entry found that payoff and backfire scaling together at low odds make more risk strictly better.
  - The mid-fatigue peak keeps "push or rest" a real choice.
  - Fatigue takes over the pick-time role the carried-over charge bar had.
- **Replaces:**
  - The per-role backfire chance from the 2026-08-19 affinity-as-risk pass.
  - Live values will sit in `prototype/src/sim/config.ts`.

## [2026-09-30] [game] Chains fire every fight: charge resets per fight and fills faster

- **Decision:**
  - Charge starts at zero every fight and no longer carries over.
  - Every hero also gains charge slowly with time, on top of charge from its own job.
  - The time trickle guarantees a healer chains even when nobody is hurt early.
  - The target is that every hero chains at least once per fight.
  - The first chain must land while the fight is still undecided, not only near its end.
  - Chains stay one at a time; a hero that fills mid-chain waits its turn.
  - Each chain is worth less, and enemies get tougher, so chains decide most of a fight.
  - Enemies do not chain in this pass.
  - Starting a fight with charge already filled is left for a later reward card.
- **Why:**
  - Tu: chains happened about once a match, often only once the fight was already decided.
  - Fights without chains read as trade hits only, and chain-centred choices felt meaningless.
  - The old high charge threshold existed because charge carried over; that reason is gone.
- **Replaces:**
  - Run-long charge persistence from the 2026-08-14 chain rebuild.
  - Live values will sit in `prototype/src/sim/config.ts`.

## [2026-09-30] [game] A payoff card is offered only after the player has met every mark it reads

- **Decision:**
  - A payoff card enters the offer draw only once every mark it reads has been introduced.
  - A mark is introduced when a role's base ability makes it, or when the ability that makes it
    has appeared on an offer screen this run, taken or not.
  - The ability need not be bought first; seeing its offer card is the introduction.
  - A card "connects" only when the squad can make every mark it reads, not just one of them.
  - Payoff card text stays as is; no "how to earn this" hint.
- **Why:**
  - Tu: a Freeze payoff offered with no Freeze in the squad confuses the player, who can't judge
    a card for a mark they've never seen or know how to earn.
  - Deep freeze and Open wound showed the "connects" badge at round 1 on Expose alone, while
    doing nothing.
  - Tu rejected a strict "ability first, payoff after" rule; the goal is introducing the
    concept, not ordering purchases.
- **Replaces:**
  - Loosens the 2026-09-30 payoff-card entry's draw: unmet cards no longer draw at a low weight.

## [2026-09-30] [game] Chain abilities are redesigned to leave marks; chain +N adds stacks

- **Decision:**
  - The six chain abilities each leave a mark (Exposed, Frozen, Burn, Shield) instead of only
    moving a number.
  - Guard, Freeze, Expose, Scorch, Mend and Ward replace guard, stun, poundBiggest, strikeAll,
    mendOne and mendAll as the player-facing set.
  - Each role keeps exactly one pair for now: Tank Guard/Freeze, Damage Expose/Scorch, Healer
    Mend/Ward.
  - Chain "+N" no longer means hits harder; it means each rung leaves one extra mark stack.
  - Role-specific abilities beyond this pair are deferred to a later design pass.
- **Why:**
  - Tu: the abilities were "boring", and pound-biggest and mend-one only scaled a number.
  - An ability with nothing for another card to read can't be part of a build.
  - One pair per role keeps roles legible while the mark system is unproven.
- **Replaces:**
  - The 2026-09-23 "chain upgrades stack abilities" entry's ability set and its `+N` meaning.
    Its add-don't-swap rule and the "never say level" rule are unchanged.

## [2026-09-30] [game] Upgrades become set-up and pay-off combos: marks plus squad-wide payoff cards

- **Decision:**
  - New offer kind, "payoff cards": squad-wide passives that react to marks (for example, a hit
    on a Frozen enemy does extra).
  - Payoff cards belong to the squad, not to a role, so a build can cross roles.
  - A run holds a capped number of payoff cards (about 6 when decided; the value lives in code).
  - At the cap, taking a new payoff card means dropping one already held.
  - Existing number cards (HP, damage, heal, slots, recruit, revive) stay as filler.
  - Build order, one mechanism at a time: marks and payoffs, then chains passing charge or
    rungs to each other, then rule-benders.
- **Why:**
  - Tu: the game is still not fun enough, and upgrades should combine into a build stronger than
    expected.
  - Number-only upgrades add up linearly, so no combination can beat its parts.
  - Marks come first because relays and rule-benders both need something to pass or bend.
  - A cap makes late offers a real keep-or-pivot choice.
- **Replaces:**
  - Nothing removed. Narrows the 2026-09-23 offer pool's role: number cards no longer carry the
    run's growth on their own.

## [2026-09-24] [game] The round screen drops its fight prediction

- **Decision:**
  - The round screen (pick squad, then Play) no longer shows the SAFE/TIGHT verdict word or the
    "~N chains" count.
  - The after-fight recap's "(projected Ns to spare)" note is unaffected and still shows.
  - `sim/projection.ts` is unaffected — the recap and `checks/projection.ts` still call it.
- **Why:**
  - Tu's own words: "Not necessary in the UI. I don't need a prediction there."
  - Scoped to this one screen only — Tu confirmed the recap's projected note should stay when asked
    directly.
- **Replaces:**
  - Narrows the 2026-08-06 "squad pick is the risk dial" entry's player-facing display (the
    comfortable/tight/losing projection) to the recap only — the projection mechanism itself, and
    the tank-line/ignition-gate rule that entry also established, are untouched.

## [2026-09-23] [game] HP moves to the round-screen bar, charge moves to the ring

- **Decision:**
  - On the round screen, a hero's HP is shown by the bar under its circle; charge is shown by the
    ring around the circle.
- **Why:**
  - The fight screen already shows HP as a bar (`render/fightView.ts`); one encoding for HP across
    both screens beats two.
  - A coloured ring reads as decoration before it reads as data, since borders already appear
    decoratively elsewhere in the UI — better suited to the quieter stat (charge) than the loudest
    one (HP).
- **Replaces:**
  - Qualifies the 2026-09-21 entry ("Current HP outranks the charge bar on the field-pick row") —
    keeps its rule that HP must be the loudest signal, changes which shape carries it.

## [2026-09-23] [game] Round-screen ability card opens on press-and-hold

- **Decision:**
  - The round screen's expanded per-role card (full ability sentences, backfire risk in words) opens
    only while the role's band is held down, and disappears on release.
  - Tap-to-toggle and always-visible were both considered and rejected.
- **Why:**
  - Resolves `design/HANDOFF.md`'s open question 3, left unconfirmed when `RoundPress.dc.html` was
    drawn.
  - Touch has no hover, so a press was the only gesture anyone had proposed for revealing the text
    without leaving it on screen by default; Tu confirmed press specifically, not a toggle.
- **Replaces:**
  - Nothing built yet — `render/roundScreen.ts` has no press/hold interaction today, only a click
    handler on each unit token for picking/dropping it.

## [2026-09-23] [game] Chain upgrades stack abilities; "stronger" shown as +N, never "level"

- **Decision:**
  - A role's chain gains abilities additively — a "gains" offer adds a new ability alongside
    whatever the chain already does; it never replaces one.
  - The chain's separate "stronger" upgrade is shown on screen as a plain `+N` badge, never the
    word "level".
- **Why:**
  - Round-screen mockups (`RoundStart`/`RoundGrown`/`RoundPress.dc.html`) showed a pip-dot
    indicator labelled "chain level" next to a `chainSwap` offer that replaced one ability with
    another.
  - Tu: "I don't think we have the term chain level. The chain is upgraded and accumulate these
    ability that's all."
  - Confirmed case: a tank's chain should guard AND freeze once both are earned, not swap one for
    the other.
- **Replaces:**
  - The `chainSwap` offer's "instead of guarding" framing in `sim/offers.ts`.
  - The round-screen pips next to each role label, described as "its level as pips" in
    `design/HANDOFF.md`.

## [2026-09-23] [game] Three roles and a 20-round run replace six named heroes and a 5-fight run

- **Decision:**
  - The six named heroes, the run-start draft, and the coin economy are cut.
  - A run starts from three units named by role — Tank, Damage, Healer (`sim/roles.ts`) — each
    carrying the base chain effect of the hero that anchored that role.
  - A chain upgrade belongs to the role, not the unit: `sim/progress.ts`'s `RunProgress.chain` is
    stamped onto every fielded unit of that role at squad-build time (`sim/roster.ts`).
  - The squad-mix pick moves to every round, merged with the old pre-fight read into one screen
    (`render/roundScreen.ts`).
  - A win draws 3 reward cards from a wide pool (`sim/offers.ts`), weighted small-early/big-late,
    replacing the fixed heal/upgrade/skip coin choice.
  - The run is 20 rounds (`sim/rounds.ts`'s `ROUND_PLAN`), mini-bosses at rounds 7 and 14, a boss at
    round 20 — replaces the fixed 5-fight run.
- **Why:**
  - Tu played his own game and didn't choose it over other games to kill time.
  - The run-start draft asked him to judge six invented names and their chain effects before he'd
    seen a single enemy.
  - A run could also only ever shrink (heroes die, nothing new appears), so a second run had
    nothing left to discover.
- **Replaces:**
  - Supersedes every existing entry about the six-hero pool, the run-start draft, and the coin
    spend as live design — those entries stay as history of the superseded build, same convention
    as the pre-2026-07-18 archive boundary.

## [2026-09-23] [game] The offer draw guarantees a way back when the roster has no cushion

- **Decision:**
  - `sim/offers.ts`'s `drawOffers` always includes a revive (or, if nobody's fallen, a recruit for
    the thinnest role) among its 3 offers whenever a unit has fallen and living units are at or
    below the round's fielded squad size, or whenever living has dropped strictly below it.
  - Everything else about the draw (weighting, eligibility) is unchanged.
- **Why:**
  - Found by playing: a unit died in a won fight, the ordinary weighted draw's 3 offers happened
    not to include revive or recruit, and the run ended immediately after with nothing the player
    could have done differently.
  - `checks/runShape.ts`'s 300-seed population still completes about the same fraction of runs
    after this change as before it — the fix targets the single unlucky-draw case found by playing,
    not the run's overall difficulty.
- **Replaces:**
  - Refines the same-day "three roles and a 20-round run" entry's `drawOffers` behavior — that
    entry didn't specify this guarantee.

## [2026-09-23] [game] The 20-round curve was pulled back to be completable at all

- **Decision:**
  - `sim/rounds.ts`'s round-to-round scale and the new boss encounter's own stats were both cut
    back from their first-authored values.
- **Why:**
  - Measured directly: a completely fresh, undamaged starting squad lost to a mini-boss round
    (round 7) and to the new boss encounter, both at their first-authored, unscaled stats.
  - That is not a hard fight — it is an impossible one, on the very first attempt, with nothing the
    player could have done differently.
- **Replaces:**
  - n/a — first pass; no prior entry to supersede. Current numbers live in `sim/rounds.ts` and
    `sim/encounters.ts`, not restated here.

## [2026-09-21] [game] A chain's spread comes from length at 13:1, not 40:1

- **Decision:**
  - The escalation curve flattens to one near-linear slope, and every
    per-effect base rises to hold each chain's full-length total where it was
    (`sim/config.ts`'s `chainEscalationKneeHit`/`StepMultiplier` and the
    `chain*Base` values — the two move together, always).
  - `chainMaxHits` and the continuation table are untouched: the pass changes
    how big a rung is, not how many there are or how likely.
  - Playback's slow-motion now deepens at `chainFullTellThreshold` instead of
    the escalation knee (`render/playback.ts`).
- **Why:**
  - 58% of chains stop at one or two rungs, and a 2-rung Rook chain did 18
    damage against bruisers of 90-310 HP — the played complaint was "chain
    damage feel weak" (`logs/260921_2127`).
  - Raising the bases alone cannot fix that: at 40:1 a point of base moves the
    top forty times as far as the bottom.
  - Measured on `checks/chaindist.ts`'s own funnel (n=1500, seed base 70_000):
    a 2-rung chain 18 -> 42, run completion 15.1% -> 17.9%, back inside the
    17-22% target the 2026-09-21 heal fix had pushed it below.
  - Priced, not waved away: chain length's share of a fight's outcome variance
    fell from 47% to 31% (n=600 x 11 encounters, freezing each die in turn).
  - Every variant that kept a knee was inert — measured across five shapes,
    none moved a 2-rung chain past 26 damage, because the knee formula pins
    rung 2 at exactly twice rung 1.
- **Replaces:**
  - Reverses the back-loaded curve of the 2026-08-15 payoff-axis entry. That
    pass built steepness so hero identity would stop explaining a chain's
    size; the 2026-09-13 rebuild removed identity from magnitude entirely, so
    the steepness was guarding a threat that no longer existed.

## [2026-09-21] [game] Healers triage by missing HP, not lowest absolute HP

- **Decision:**
  - Every heal picks the living body missing the most HP — the per-beat heal and
    the `mendOne` chain rung, on both sides (`sim/fight.ts`'s
    `mostWoundedAliveHero`).
  - Slam targeting and the guard-backfire redirect keep lowest absolute HP: they
    ask who is closest to dying, not who is most hurt.
  - A healer with nobody hurt still skips its attack — "heals instead of
    attacking" is unchanged.
- **Why:**
  - Played 2026-09-21 (`logs/260921_2127`, seed 4866404): the Warden acted four
    times in 11.5 seconds — one slam, two heals of 2 and 6, zero attacks.
  - Its bruiser body never compared as lower than a full-health Acolyte, so it
    healed nothing, and because a heal replaces the attack it did nothing at all.
  - Its blurb asks "can you burst through faster than it mends?" — a question
    that fight never actually put.
  - The same rule on the player side sent Cairn's heals to a near-full Rook
    while Bracer died in the same fight.
- **Replaces:**
  - Supersedes the 2026-09-13 entry's hold on healer targeting, which named the
    rule "Triage" without changing it.
  - Marks the 2026-09-20 difficulty pass's Warden measurements stale — they were
    taken with this defect live.

## [2026-09-21] [game] Current HP outranks the charge bar on the field-pick row

- **Decision:**
  - A hero's current HP is the loudest element on the field-pick row, and a
    critically hurt hero is marked on the whole row
    (`render/fieldPickScreen.ts`'s `hpSeverity`).
  - The chain effect and backfire risk keep their weight — the chain stays the
    reason to pick a hero.
  - The charge bar moves to the row's last line and renders muted until it is
    close to firing (`render/heroPickShared.ts`'s `chargeBarHtml`).
- **Why:**
  - Played 2026-09-21 (`logs/260921_2127`, seed 4866404): a 180/180 Hollow was
    benched and a 133/195 Bracer fielded, on the stated reason "Hollow is low
    chain bar."
  - Bracer died in that fight; the run ended the next one with no living bench.
  - Re-run 300x per bench swap (`npm run readlog`): the squad played won 45%,
    fielding Hollow won 74-83%.
  - `sim/roster.ts`'s `defaultFieldPick` already ranks on HP fraction and ignores
    charge — its own pick beat the override. The screen was hiding reasoning the
    game already uses.
  - Current HP was the row's smallest, greyest text while the charge bar carried
    full chain colour at every value.
- **Replaces:**
  - Qualifies the 2026-08-25 entry, which found the charge bar the only lever
    reaching "change it" — reading well is not the same as being the right input.

## [2026-09-20] [game] Difficulty pass goes before the multi-answer chain build

- **Decision:**
  - The 2026-09-20 difficulty pass — giving every encounter real stakes, not
    just the finale — lands before STATE.md's previously-planned next step,
    the multi-answer chain design (`archive/DESIGN_MULTIPLE_ANSWERS.md`).
  - That build is not cancelled, only reordered to after this pass.
- **Why:**
  - The attribution playtest this pass responds to
    (`260920_ATTRIBUTION_TEST.md`) found 9 of 11 encounters unloseable by any
    of the 20 possible 3-hero squads — measured 0-3% of wins costing a hero,
    41-80% team health left on every win.
  - Building a second answer-route into a threat that cannot kill the player
    would reproduce the same "any combination is fine" finding, with more
    unused mechanism underneath it.
  - A threat has to be able to win before how many routes answer it can
    matter.
- **Replaces:** Reorders, does not cancel, STATE.md's "Next up #1."

## [2026-09-20] [game] Champion is the difficulty pass's reference fight

- **Decision:**
  - Every other encounter's damage was tuned toward Champion's own win-rate
    distribution across all 20 squads, not an independently invented target
    band.
  - Champion's own numbers are untouched by this pass — see
    `sim/encounters.ts`'s Champion entry for its current values.
- **Why:**
  - Champion was the only encounter, of eleven, the pre-pass attribution
    playtest read as a real fight (`260920_ATTRIBUTION_TEST.md`'s per-
    encounter notes name it the one round the player couldn't blind-spam).
  - It's the one fixture in the pool with a distribution already trusted, so
    tuning toward it means tuning toward a known-good shape, not a guess.
  - Measured at a stable sample (n=150, `npm run measure:encounters`): ~59%
    average win rate across the 20 squads, worst squad 0%, health left on a
    win ~20%, a hero dead in ~48% of wins — an earlier n=25 read of 65% was
    seed noise, not a real number (see `sim/encounters.ts`'s own comment on
    the entry).
- **Replaces:** None.

## [2026-09-20] [game] Anvil's shape, not its numbers, is the open question

- **Decision:**
  - Anvil's damage was raised as far as this pass's damage-only approach
    reaches (`sim/encounters.ts`'s Anvil entry) and left there, rather than
    forced into the pass's target band by an even larger multiplier.
  - Whether it needs an added threat (a wind-up, a telegraph) or should be
    cut from the pool is left open for a separate decision.
- **Why:**
  - Even at that raise, Anvil measures ~98-99% average win rate across the
    20 squads with the worst squad still 88-96% — no squad lands in the
    pass's target middle band, and the gap didn't close by scaling further.
  - Anvil was authored deliberately as "no wind-up, no telegraph, zero
    jeopardy," a pure DPS check (`sim/encounters.ts`'s own comment on the
    entry) — a shape a damage number alone can't turn into real jeopardy.
- **Replaces:** None.

## [2026-09-20] [game] The coin economy's known gap is closed, not left open for further work

- **Decision:** No further work is planned on the coin spend's protective
  value against backfire — the gap the 2026-08-14 chain rebuild flagged
  (`checks/chaindist.ts`) is treated as closed, not a standing TODO.
- **Why:**
  - That gap was itself a side effect of low steady damage, not of the coin
    spend's own design: post-rebuild, always-heal and never-spend were
    statistically indistinguishable (27.2% vs 28.1% completion, n=3000)
    because a flat heal couldn't counter a backfire's burst damage.
  - Raising every encounter's steady damage — this pass's actual target —
    gave the flat heal something it's effective against again; post-pass,
    always-heal beats never-spend by a real margin
    (`checks/chaindist.ts`'s re-derived floor check carries the current
    numbers).
  - This was a side effect of a change aimed at something else, not a fix
    earned by touching the spend itself — it doesn't validate the spend's
    design, only closes this specific gap.
- **Replaces:** Closes, without editing, the 2026-08-14 chain rebuild entry's
  "KNOWN GAP" note on this topic.

## [2026-09-19] [game] Flinch is cut: built, measured, found nearly inert

- **Decision:**
  - Flinch (a chain hit mid-wind-up knocking a bruiser's pending slam down) is
    removed outright — config flag, state, events, sim function, render
    effects, batch/check instrumentation all deleted.
  - The 2026-09-18 decision that chain answers must be enemy-anchored, and a
    threat must take more than one route, still stands.
  - Parts B (dual-pressure encounters) and C (enemy-side setup) from
    `archive/DESIGN_MULTIPLE_ANSWERS.md` were never built and stay open.
  - Part D (per-encounter pick-screen copy for guard/stun/heals) stays — it
    needs no flag and states true things about those three effects regardless
    of flinch.
- **Why:**
  - Measured across the full batch matrix
    (`archive/260919_BATCH_FLINCH_ON.md`): only 2.3%-3.2% of slams ever got
    chipped, and run completion moved by well under a point either way — seed
    noise, not a real effect.
  - The design doc's own kill condition (cut, don't retune, if damage heroes
    pull ahead pool-wide) came back real in direction but too small and too
    low-baseline to be conclusive on the one isolated test built to trip it.
  - An inert mechanism with no clean pass either way isn't worth the surface
    it adds — same bar the four prior failed chain-identity levers were held
    to (`decidingFactors.ts`'s block-4 comment: "deleted outright").
  - The same measurement surfaced a real, unrelated finding worth keeping:
    about a third of an average run's fights carry no slam at all, which is
    why Hollow's stun beats Bracer's guard across a whole run despite guard
    winning the per-fight argument.
- **Replaces:** Extends, not supersedes, the 2026-09-18 "Chain answers must be
  enemy-anchored" entry — same rule, one failed implementation of it removed.

## [2026-09-18] [game] Chain answers must be enemy-anchored, and a threat must take more than one route

- **Decision:**
  - A chain effect earns its place by naming something the *enemy* has — a state, a trait — never a
    number or curve on the hero's own chain.
  - Every threat must be answerable by more than one chain effect, each in a different currency
    (damage, heal, redirect, freeze) — never one full counter and nothing else.
  - Full design in `archive/DESIGN_MULTIPLE_ANSWERS.md`.
- **Why:**
  - The chain pick collapses to one obvious answer (slam → Bracer) because only `guard` and `stun`
    read or write a bruiser's wind-up state — the other four chain effects never touch it.
    "Several ways to answer a threat" was false in the mechanics, not just unclear on the pick
    screen.
  - The four prior chain-identity levers (payoff size, backfire-as-risk, chain shape, chain
    targeting; see 2026-09-13 entry) all described something the hero's own chain does, with
    nothing on the enemy side to be weak to. This decision fixes that shape going forward: anchor
    every effect on the enemy, by rule.
- **Replaces:** Extends, not supersedes, the 2026-09-13 "Chain identity: effect, not magnitude"
  entry.

## [2026-09-15] [game] Hollow's freeze becomes provable — snapshot-driven countdown, additive links, backfire tagged distinctly

- **Decision:**
  - The frozen tell is now driven off the snapshot every tick (`render/fightView.ts`'s
    `updateFreezeTells`, reading `HeroState.stunnedUntilT`/`stunnedFromT`), with a standing
    countdown row on the hero card — replaces a wall-clock `setTimeout` that raced playback's own
    chain-time dilation.
  - A chain's stun links now ADD to the freeze (`sim/fight.ts`'s `resolveChainHit` stun case)
    instead of a `Math.max` overwrite that kept only the single longest link.
  - `chainStunBaseSec` (`sim/config.ts`) is retuned downward to compensate for links now stacking —
    a strawman pending further batch tuning, same convention as every other value in that file.
  - A backfired freeze (landing on the player's own hero) renders in red, distinct from one landing
    on the enemy; the chain end card now reports total seconds frozen, mirroring guard's
    charge-count report instead of suppressing any number.
- **Why:**
  - Same complaint guard had before its own 2026-09-15 pass: the player could see THAT something was
    frozen but not how long, how much was left, or when it ended.
  - The wall-clock timer was found desynced from playback's own chain-time dilation by roughly
    2.5-4.5x, dropping the frozen tint far too early.
  - Links were found to silently not stack at all — a long chain's freeze equalled its own last link
    alone, wasting every earlier one.
  - Verified by two new `checks/chaindist.ts` behaviour checks (additive stacking across a forced
    5-rung chain, chainEnd's total matching the sum of landed links), an n=1000 batch run holding
    default-draft completion and failsafe rate roughly where they were pre-change, and a live browser
    playtest confirming the countdown drains, pause holds it steady, and the end card reports real
    per-chain totals.
- **Replaces:**
  - Extends, not supersedes, the 2026-09-13 "Chain identity: effect, not magnitude" entry and this
    same date's guard entry below — same treatment now applied to stun.

## [2026-09-15] [game] Bracer's guard becomes provable — charge count, steered aim, backfire tagged distinctly

- **Decision:**
  - Guard's per-rung value changes from a time window to a charge count: one slam covered per rung,
    waiting rather than expiring, instead of a duration that could lapse before any slam arrived.
    Value lives in `sim/config.ts`'s `chainGuardChargesPerRung`.
  - While a charge is live, the slam's telegraph steers away from the guardian — backfired, onto the
    guardian instead — see `sim/fight.ts`'s `guardWindupAim`. The eventual redirect is now always a
    real, visible change of target, not sometimes a no-op.
  - `windupHit.redirect` gains `"guardBackfire"`, distinct from `"guard"` — a save and a betrayal
    now render differently (colour, motion, wording) instead of the identical animation.
- **Why:**
  - Bracer is a tank, so the slam already targeted it most of the time while holding aggro — a
    redirect that changes nothing gives the player nothing to attribute to their pick.
  - A one-hit guard's window rarely survived to the enemy's next slam, so it usually protected
    nobody.
  - The backfire case was a plain bug, not just an opacity problem: it sent the hit to the squad's
    weakest hero but played the identical "save" animation — FOOLED by `archive/ATTRIBUTION_TEST.md`'s
    own scoring.
  - `archive/FIGHT_DECIDING_FACTORS.md` had already named "who the enemy happens to hit" as a large,
    unpriced factor worth offering as a pick — this makes that lever provable rather than redesigning
    it.
  - Verified by new `checks/chaindist.ts` behaviour checks (a real redirect, a distinctly-tagged
    backfire, a 200-seed conservation sweep on Twins) and a live browser run confirming the render
    fires with zero console errors.
- **Replaces:**
  - Reworks the unlogged 2026-09-13 "slam-visibility pass" (commit `f1b6126`), which introduced
    `windupHit.redirect` and a 150ms swing tracer that couldn't tell a real save apart from a no-op
    or a backfire.
  - Extends, not supersedes, the 2026-09-13 "Chain identity: effect, not magnitude" entry below —
    guard's identity is unchanged, only whether its effect is provable.

## [2026-09-13] [game] Chain identity: effect, not magnitude — replaces all four prior levers

- **Decision:**
  - Heroes now differ by chain EFFECT — what the chain does (`strikeAll`, `poundBiggest`, `guard`,
    `stun`, `mendAll`, `mendOne`) — not by a bigger/smaller/differently-shaped/differently-aimed
    number.
  - The equal-net-value machinery (`chainMagnitudeScaleAbsolute`, `CHAIN_EV_TARGET_DAMAGE/HEAL`) is
    deleted; effects are not meant to be comparable on one scale.
  - Every hero shares one continuation table and escalation curve again — only the effect and its
    own base magnitude (`sim/config.ts`'s `chainStrikeAllBase` etc.) differ per hero.
- **Why:**
  - All four prior levers described the same effect (an escalating hit or heal) with a different
    number or aim rule — a number describing a hero's own chain has no enemy on the other side of it
    to be weak to, so no player-formed memory was possible even where a lever was measurably real
    (payoff size, targeting).
  - "Reduce armor" names something the enemy has and is memorable for exactly that reason; "long
    fuse, flat growth" names something the hero's own number does and cannot be matched against
    anything.
  - The batch harness cannot judge this kind of change — `FIGHT_DECIDING_FACTORS.md` found 10 of 11
    fights already decided before any pick-time lever gets a turn — so the verdict on this pass comes
    from Tu reading the pick screen cold, not a win-rate band.
- **Replaces:**
  - Chain payoff size (2026-08-20), backfire-as-risk (2026-08-19, closed 2026-09-04), chain shape
    (2026-08-20 per-hero-profile pass), and chain targeting (2026-09-02) — all four superseded.
  - Their measurement files (`batch/shapeVerdict.ts`, `targetingVerdict.ts`, `backfireRisk.ts`,
    `affinity.ts`, `chainLeverage.ts`) are deleted outright rather than kept inert.

---

## [2026-09-04] [game] Backfire-as-risk fails as a chain-identity lever — four candidates now closed

- **Decision:**
  - Backfire risk (chainAffinity -> backfireChanceFor) does not create a real pick-time choice,
    at the shipped compensation or any swept alternative.
  - No further tuning pass on `backfireChanceBase`/`backfireChanceAffinitySlope` or on how much a
    backfire is assumed to cost is planned. `batch/backfireRisk.ts` stays in the tree, inert,
    same convention as chain targeting's measurement code.
- **Why:**
  - Risk isolated from every other stat (one hero, chainAffinity swept 0.7-1.4, n=600/cell) never
    moved a single fight's outcome by more than ~7 points, anywhere across all 11 encounters.
  - Full-run outcome spread widened for the riskier pick in only 1 of 3 role pairs (tank), by 0.3
    completion points — ~212,000 runs needed to detect at 80% power.
  - Zeroing the risk-differentiation between heroes entirely produced results in the same small,
    noisy range as leaving it shipped — the size of the gap, not just its presence, is too small
    to matter.
  - Sweeping how much a backfire is assumed to cost, up to the highest value the compensation
    formula tolerates, did not fix all three role pairs at any one setting.
  - The 2026-08-19 finding (Cairn beats Ward in all four pairings) was confounded by non-risk stat
    differences and averaged the 11-encounter draw away; this pass isolates risk alone across all
    three role pairs and reaches the same flat verdict on stronger evidence.
- **Replaces:**
  - Extends, not contradicts, the 2026-08-19 "affinity-as-risk" entry — its open Cairn-beats-Ward
    gap is now explained (not risk, and not fixable by risk) rather than left open.
  - Chain identity has now failed four separate candidate levers (payoff size, risk, shape,
    targeting) — sharpens STATE.md's "two full design-and-measure passes" framing to four.

---

## [2026-09-02] [game] Chain shape replaced by chain targeting — where a chain aims, not when it lands

- **Decision:**
  - Chain shape is replaced: what varied "when damage arrives" per hero now varies "where it
    goes." Fuse length and escalation are untouched — only the target rule changes.
  - Four attacker rules, one per hero: Bracer spreads (each hit a fresh body), Hollow focuses
    (locks the front-most body at ignition), Rook sieges (highest current HP, re-picked every
    hit), Vex executes (locks the lowest-HP body at ignition).
  - Focus and execute throw away overkill on their locked target rather than carrying it to the
    next body — `sim/config.ts`'s `chainHitSpillsOverkill` is the switch this depends on.
  - A chain that runs out of valid targets keeps rolling: each remaining hit still fires, still
    shows its full escalated number, and lands on nothing. The first such whiff ends the hero's
    beat-speed-up, not the chain itself.
  - The targeting rule mirrors onto the player's own side on a backfire, with no exception and no
    safety hedge attached.
  - Healers are held fixed — Cairn and Ward keep the heal rule they already had (lowest-HP living
    ally, re-picked every hit). The rule is named Triage rather than changed.
  - Chain shape is no longer shown as a stat on either pick screen. A hero's card states its
    targeting rule and its effect in plain language instead.
- **Why:**
  - Five sessions measuring chain shape (`CHAIN_SHAPE_TARGETING_PLAN.md`) found ten of eleven
    encounters showed no meaningful difference between the four shapes, nothing on screen ever
    explained a shape's cost, and every shape was worth equal expected damage by construction —
    so there was no right answer for a player to find.
  - Phase 0 (2026-08-29) found the "many small bodies vs. one big body" mechanism the shape design
    assumed was barely present in the code — a chain hit already carried overkill onto the next
    body like a cleave. Turning that off and re-measuring left the per-shape spreads the same
    size, confirming the theory had no real mechanism behind it either way.
  - Targeting makes the same condition — how many health bars, how big — the thing a player can
    already see and reason about before picking, which chain shape never had.
- **Replaces:** the six chain-shape entries below this one describing per-hero fuse-shape design;
  those now describe a superseded mechanic.

## [2026-09-02] [game] Chain targeting: three questions deferred to one measurement pass

- **Decision:**
  - Three open questions about chain targeting are deferred, to be answered from one batch
    measurement run rather than decided ahead of it: whether the encounter pool needs rebalancing
    toward the spread rule or spread needs compensating; whether firing a chain should cost the
    hero anything beyond the beat-speed-up it already loses on a whiff; and whether Bracer's
    spread curve converts enough of its own chain into the crowd fights it's meant to win.
  - The last of those three must be read from the measurement before the per-encounter spread gate
    is read, not after — a curve that converts too little would make the gate report a tuning
    fault as a verdict on targeting.
- **Why:**
  - Guessing the size of any of these three problems ahead of a measurement risks over-correcting
    a gap that per-fight equalisation, or the targeting change itself, may already close.
  - All three surfaced while settling other questions in the same design pass
    (`CHAIN_SHAPE_TARGETING_PLAN.md` Q5, Q7, Q8) and share one answer: run the batch rig once
    targeting ships, decide from what it reports.

## [2026-09-02] [game] Chain targeting failed its own measurement gate — chainTargetingEnabled stays off

- **Decision:**
  - The four attacker targeting rules (previous entry, same date) were built and measured at full
    scale against the pre-registered gate: per-encounter spread ≥15 win-rate points (or ≥10 HP-left
    points on fights too easy for win rate to move), pool-wide spread ≤5 points.
  - The gate failed. Per-encounter spread cleared its bar on 2 of 11 fights at the immediate fire
    timing, 1 of 11 mid-fight. Pool-wide spread stayed flat (1.4pt) — no rule is secretly dominant,
    but nothing differentiates the rules fight-to-fight either.
  - `chainTargetingEnabled` stays `false`. Nothing in the shipped game changes. The sim and
    measurement code (`sim/fight.ts`, `sim/config.ts`, `batch/targetingVerdict.ts`) stay in the
    tree, inert, for whenever this is revisited.
- **Why:**
  - Measured at full scale (n=600/cell, n=1500/arm), not `--quick`.
  - Two fixes were tried before accepting the result: a shorter, front-loaded curve for Bracer
    (tripled its realized-damage fraction) and removing the whiff's speed-up cost. Neither
    meaningfully recovered the 12.7-point run-completion drop targeting causes.
  - Isolating each rule found the cause: spread alone costs -7.3pt of completion; focus and siege
    each cost about -0.5pt. Spread spends a chain's burst across multiple bodies by design, while
    focus/siege/front all concentrate it onto one body and finish it fast — and only 2 of the
    pool's 11 fights have a real crowd to spend a spread chain on. Not a tunable-number problem.
- **Replaces:** nothing — a follow-up to the direction entry logged the same day, not a correction
  to it. That entry records the decision that was made; this records what the built version
  measured.

---

## [2026-08-27] [game] CLOCK and WOUNDED removed entirely — a progress-keyed tax cannot be a burst tax

- **Decision:**
  - CLOCK and WOUNDED are removed from the game; nothing scales enemy damage over the course of a
    fight any more.
  - The pre-2026-08-26 continuous ramp is NOT restored — it is the same failure in a less legible
    form.
  - The bruiser wind-up is now the only in-fight escalating threat (`sim/config.ts`).
  - Difficulty is deliberately NOT re-compensated for the loss; the easier baseline stands until
    Tu revisits it.
  - One pinned `checks/chaindist.ts` guard is left FAILING rather than re-centred: the
    leave-out-bracer single-tank draft rose 11.8% → 17.7% against its own ~15% "stays extreme"
    note. Moving the band would hide the effect Tu wants to judge.
  - `batch/enrageLeverage.ts` and `measure:enrage` are deleted; the lever-agnostic A/B rig
    survives at `batch/arm.ts`.
- **Why:**
  - WOUNDED keyed on cumulative enemy HP lost — which is only "how close am I to winning," a
    checkpoint every winning fight crosses whatever its chain shape. Measured at n=1000: it fired
    in ~90% of fights, mean t≈11s.
  - Its cost is the time spent under the penalty, so a grinder pays MORE than a burster — the same
    direction CLOCK already pushed. The pair was never two-sided, so no tuning of either could
    have made chain shape a choice.
  - That is the cause behind the entry below, which measured the symptom (a ~0.4s duration gap
    between burst- and grind-leaning fields) without naming it.
  - Removal measured at n=1000, default draft, always-heal: run completion 22.3% → 31.5%, fight 5
    win rate 25.6% → 34.4%, fights 1–4 within 3.4pt.
  - `fractionChainsWhileLosing` held (11.8% → 11.4%) — the danger that produces the cherished
    moment survived the removal.
  - Failsafe rate rose 0.0% → 0.1%: with no escalation, a near-stalemate can now run to
    `maxFightSec` instead of resolving by wipe.
- **Replaces:**
  - Retires the 2026-08-26 "Enrage split into two visible, telegraphed threats" mechanism
    outright, and the general-difficulty rationale the entry below preserved for it.
  - Ends the `enrageFromEnemyHpLostFactor` lineage from the 2026-08-08 root-cause pass.

---

## [2026-08-27] [game] CLOCK/WOUNDED cannot price chain shape's tempo tradeoff — shape needs a different lever

- **Decision:**
  - CLOCK/WOUNDED does not and cannot price chain shape's tempo tradeoff at any tuning.
  - Chain shape needs a lever other than tempo, or the 2026-08-26 CLOCK/WOUNDED-as-shape-fix approach gets replaced.
  - CLOCK/WOUNDED itself stands as real, load-bearing general difficulty pacing — this narrows its stated purpose, it doesn't retire the mechanism.
- **Why:**
  - Measured via `npm run measure:enrage` (new `batch/enrageLeverage.ts`), n=1500: burst-leaning vs grind-leaning fields differed in mean fight duration by only ~0.34–0.46s, against CLOCK's 12-second tier spacing.
  - A retimed-CLOCK arm (tiers moved inside the real measured p10–p90 duration band, built specifically to test whether timing was the fix) left the duration delta and the shape completion ranking essentially unchanged.
  - That same retimed arm raised overall difficulty sharply (+8.9pt completion swing) — a real effect, but orthogonal to shape.
  - Enrage overall is causally real and load-bearing: removing it entirely swung completion +9.1pt at n=1500 (McNemar z=6.05).
  - That load-bearing effect is concentrated almost entirely in fight 5 — fights 1-4 win rate moved <1.5pt with enrage removed, fight 5 moved 9.6pt.
- **Replaces:**
  - Narrows [2026-08-26] "Enrage split into two visible, telegraphed threats": that entry's shape-tempo rationale is superseded by this measurement; its general-difficulty rationale stands.

---

## [2026-08-26] [game] Enrage split into two visible, telegraphed threats — CLOCK and WOUNDED — replacing the silent continuous ramp

- **Decision:**
  - The single continuous enrage multiplier (`sim/fight.ts`'s `enrageMultiplierAt`) is replaced by two discrete, named threats: CLOCK (staged wall-clock tiers — the grinder's tax) and WOUNDED (a one-time spike on enemy HP lost — the burster's tax).
  - Each CLOCK tier telegraphs before it lands, mirroring the bruiser wind-up's telegraph/land split.
  - A persistent enrage HUD (`render/fightView.ts`) shows both threats live, replacing the old single `enrageStart` callout.
  - `sim/projection.ts` now forecasts CLOCK tiers crossed and WOUNDED's timing on the field-pick and pre-fight screens, before the pick is committed.
  - Chosen over reweighting the ramp in place, or shipping visibility only with no balance change.
- **Why:**
  - Root-cause pass on the 2026-08-25 test's L4 finding: the old ramp had no on-screen surface, no felt edge, and stopped discriminating slow from fast play once the 2026-08-08 pass added the HP-lost term.
  - Chain shape's only remaining content, after the 2026-08-20 EV-equalization pass, is tempo — a lever with no felt tempo cost left shape nothing to attribute to.
  - `npm run check` passes unchanged; `npm run batch -- --n 1000` holds default-roster completion ~22%, matching the prior ~23% band.
- **Replaces:**
  - Supersedes `config.ts`'s `enrageStartSec`/`enrageRampPerSec`/`enrageFromEnemyHpLostFactor` fields.
  - Moves STATE.md's Next up #1 toward playable — pending a played re-run of `ATTRIBUTION_TEST.md` against L4.

---

## [2026-08-25] [game] Attribution test played: attribution reads, but only the charge bar is a complete lever

- **Decision:**
  - `ATTRIBUTION_TEST.md` was run on the fixed build — 11 cards, the lever x link grid, both
    probes — resolving STATE.md's Next up #1. Cards: 9 OWNED, 2 DICED, no FOOLED/BLIND/MOOT.
  - The 2026-08-17 perception failure is resolved: no card scored BLIND or FOOLED.
  - The grid locates the remaining break: L3 charge bar works; L2 bodies and L4 shape weak;
    L1 draft and L5 coin broken.
  - L3 is the only lever reaching link 5 — the session's single "next time I would" names
    charge-bar timing.
  - Probe A: chain shape is perceived as two shapes (long fuse vs. steep), not the five the
    2026-08-20 rework designed for.
  - L5 coin spend appears in none of the 12 cards' stated reasoning.
  - The OWNED count overstates live attribution — several picks were forced by attrition, and a
    true cause named for a forced pick still scores OWNED.
- **Why:**
  - Played verdict, written before each reveal under `?test=1`, so the cause was named without
    the game's explanation available.
  - L1's broken score matches Probe C's predicted ~3-point draft spread — a tuning fact, not a
    legibility failure.
  - Raw cards kept at `prototype/ATTRIBUTION_TEST_RUN_CARDS.md`.
- **Replaces:**
  - Resolves STATE.md's Next up #1 and its chain-shape open question.
  - Confirms the 2026-08-20 shape rework at "see it" and "connect it", not at "change it".
  - Partly falsifies STATE's bet that a drawn encounter keeps the field pick a live read.

---

## [2026-08-22] [game] Projection survival solves the real enrage ramp instead of clamping a divide-by-zero

- **Decision:**
  - `surviveSec` and `tankHoldsSec` (`sim/projection.ts`) no longer divide HP by `max(netIncoming, 0.01)` — that guard, once healing met or exceeded mean incoming DPS, was silently returned as a fabricated survival time in the tens of thousands of seconds.
  - Both now solve a closed-form time-to-deplete against the real two-phase incoming-damage curve (flat, then linearly ramping past `enrageStartSec`) — the same ramp `fight.ts`'s `enrageMultiplierAt` applies live, not a flat mean taken only over the expected kill window.
  - Both are clamped to `cfg.maxFightSec` — the sim's own hard tick cutoff — instead of ever surfacing `Infinity` or an unbounded number.
- **Why:**
  - The flat-rate model was already an approximation calibrated to the kill window; dividing by a divide-by-zero guard past that window produced numbers with no physical meaning, not just an inaccurate one.
  - Measured as a common case (10% of realistic field-pick projections, 14 of 20 possible drafts — any draft with a healer), not an edge case — concentrated on the "Anvil" encounter, which appears in 2 of every 3 runs. Exactly reproduces the live bug: a healer draft vs Anvil read surviveSec=48500s/tankHoldsSec=18915s for a ~36s fight.
  - A 4,800-combo sweep (fielded squads x encounters x HP fractions x dpsBonus) confirmed the fix changes zero of the four pinned band-asserting fixtures in `checks/projection.ts` — no retuning needed.
- **Replaces:**
  - Corrects a defect in the 2026-08-07/08 "fight causality rebuild" / root-cause-pass projection math.

---

## [2026-08-20] [game] Chain magnitude becomes uniform per kind; shape (fuse length + escalation curve) becomes the pick-time axis

- **Decision:**
  - `chainAffinity` is volatility-only now (feeds `backfireChanceFor` exclusively) — no longer scales chain payoff magnitude.
  - Every attacker's chain converges on one absolute expected-net-value target, every healer on another (`sim/heroes.ts`'s `CHAIN_EV_TARGET_DAMAGE`/`CHAIN_EV_TARGET_HEAL`).
  - Each hero carries its own `ChainProfile` (fuse length, escalation knee/step) — the four attackers and two healers now differ in shape, not size.
  - Pick screens show a shape sparkline + shape label + backfire-risk pips (`render/heroPickShared.ts`) in place of the old chain-output pip meter.
- **Why:**
  - The 2026-08-17 played session found chain length dominates payoff by ~39x versus chainAffinity's ~2x, and the old pip meter had a dominant/dominated hero in 2 of 3 role slots — the "safe" pick was strictly worse, not a real tradeoff.
  - Equalizing net EV analytically (`sim/config.ts`'s `chainMagnitudeScaleAbsolute`) removes the dominance without removing choice, since fuse length and escalation shape still diverge widely and interact with the encounter drawn.
- **Replaces:**
  - Supersedes the 2026-08-19 entry's magnitude-ranking pip meter — the backfire-pricing mechanism from that entry is kept, only the payoff-ranking pip meter is replaced.

---

## [2026-08-19] [game] Attribution fix scope: honest CHAIN pips + price chainAffinity as backfire risk, not a full rebalance

- **Decision:**
  - The CHAIN pip meter (squad/field pick) now ranks heroes by chain-output coefficient (damage or healPerBeat x chainAffinity), not raw chainAffinity.
  - `backfireChance` is no longer flat — it scales with the firing hero's own chainAffinity (`backfireChanceFor`, `sim/config.ts`), so higher affinity is a real gamble, not free EV.
  - Rebalancing hero stats to fix Cairn beating Ward is explicitly deferred.
- **Why:**
  - A measurement sweep (n=3000, three designs) found chainAffinity's LEVEL is mechanically real: scaling every hero's affinity 0.6x-1.4x moved completion monotonically ~6.5 points.
  - The CHOICE between heroes on affinity is not real: flattening the spread didn't hurt completion, and swapping only the support (tank/damage held fixed) had Cairn beat Ward in all four pairings despite lower affinity.
  - chainAffinity was unpriced — flat 0.12 backfireChance made more affinity strictly more EV, never a tradeoff (Hollow vs Bracer was +73% affinity, +9% DPS, for only -7.7% maxHp).
  - Chosen over a UI-only fix (no risk pricing) and a full rebalance (also fixes Cairn/Ward) via direct user choice — the rebalance touches every pinned balance check and needs its own played verdict.
- **Replaces:**
  - Resolves STATE.md's Next-up #2 "pick an ownership lever" — chosen and shipped, batch-verified, not yet played.
  - Does not resolve Cairn-beats-Ward, left open (named in `sim/heroes.ts`'s pool docstring).

---

## [2026-08-17] [game] Prototype #1 played and judged: the shape lands, the read fails on perception and attribution

- **Decision:**
  - Prototype #1 was played and judged by Tu for the first time, resolving STATE.md's "Next up #1" gate.
  - Verdict: the shape lands — chains ran unexpectedly long in both directions, and both the payoff and the backfire were genuinely surprising and fun.
  - The shape does not read, on two separate axes: perception and attribution.
  - Perception failed for three causes: `hotBeatIntervalFactor` (`sim/config.ts`) makes the chain the most rushed moment in the fight; every callout (enrage, death, wind-up, chain) shared one DOM element in `render/fightView.ts`, so a chain hit's own tell could be overwritten before it was read; hits below `chainTellThreshold` were silent, with no rendered state at all for "is a continuation roll pending."
  - Attribution failed because chain length is the dominant payoff axis (measured ~39x vs. `chainAffinity`'s ~2x, see the 2026-08-15 payoff-axis entry) and takes zero player input.
  - That's a regression against the 2026-07-26 friend-validation finding that RNG-alone fails "claim as mine," not a newly-excused result — STATE's pre-registration excused only thinness on repeat play, and names attribution as Tu's own need.
- **Why:**
  - Both failures were traced to code (`sim/fight.ts`, `sim/config.ts`, `render/fightView.ts`) and confirmed live in a played session.
- **Replaces:**
  - Resolves STATE.md's "Next up #1." Does not resolve attribution itself — deferred pending a re-judged session once the perception fix (see entry below) has been played.

---

## [2026-08-17] [game] Chain perception fix: dilated inter-hit gaps, a dedicated chain HUD, an end card on every chain

- **Decision:**
  - `render/playback.ts` now advances sim-time at a dilated rate during a chain's inter-hit gaps only; impacts stay at normal wall-clock speed, since their tracer/flinch/popup timing was already decoupled from sim-time.
  - Dilation deepens past the escalation knee and is capped analytically per chain so a long chain can't stall the fight's pace — see `playback.ts` for the mechanism.
  - The chain now renders to its own persistent HUD (title plus a per-hit pip row, visible from hit 1) instead of sharing the single callout element routine events use.
  - Every chain, not only a cascade-tier one, now resolves with an explicit end card that also states the firing hero's own `chainAffinity` multiplier next to the hit count.
  - Routine callouts (enrage, death, wind-up) now queue instead of overwriting each other.
- **Why:**
  - Directly answers the three perception causes named in the entry above.
  - `npm run check` and the chain-length-vs-identity-spread invariant are unchanged after this pass, confirming it is render-only with zero sim impact.
  - Verified live in-browser through a full run, win and loss.
- **Replaces:**
  - Nothing structural — implements the project's existing "chain must read" intent; does not touch the 2026-08-15 payoff-axis decision.

---

## [2026-08-16] [workflow] STATE.md is sized by a reader framework, not a word budget

- **Decision:**
  - `STATE.md` is now two layers in one file: layer 1 is a self-contained 60-second re-orientation read; layer 2 is a working index (status by piece, unverified bets, open questions, how to work here).
  - The layering answers seven questions an arriving reader asks, in order; the sixth ("what must I not undo, and why?") stays this file's job — STATE only points here.
  - The 1,700-word budget is retired. Four rules replace it, each checkable per line while drafting rather than after: an admission test (does this line change what the reader does next session?), item-count slots per section, one-line-one-claim, and pointer-over-restatement.
  - Mechanism prose is cut from STATE entirely; the claim is a piece's status, the pointer is the code.
  - `REFERENCE.md` is new — near-static material (design spine, reference games, standing constraints), never regenerated by a sync.
- **Why:**
  - A word cap enforced after drafting forced a measure-then-trim pass that re-emitted the whole file, and compressing prose to fit a count made it denser, not more readable — the diagnosed cause of STATE going unread despite being current.
  - Both readers (Tu re-orienting, Claude working) already know the game and can read the code, so mechanism paraphrase was paid for twice — once in STATE, once at the code pointer beside it.
  - Measured before/after: STATE.md 1,703 → 849 words; layer 1 alone is 442.
- **Replaces:**
  - Supersedes the `state-sync` skill's 1,700-word budget and per-section cap table (pre-2026-08-16 version).
- **Caveat:**
  - Unverified: whether the new shape survives more than one real sync without drifting back toward length — the real test is the next sync being single-pass with no trim.

---

## [2026-08-15] [game] Run-to-run depth comes from an expanding option pool, not a difficulty ladder

- **Decision:**
  - The answer to "nothing left to explore after a few runs" is widening the space a run draws from, not re-posing fixed content as a harder question.
  - Three depth sources are endorsed, in order: encounters (the question), offers/modifiers (the tools), heroes (the pieces).
  - A difficulty ladder (Ascension/stakes/Heat-style) is deferred, not rejected — reconsidered once the space beneath it is wide.
  - Tiered, magnitude-scaled feedback is adopted alongside it in its surgical form only, never as the primary answer.
  - This build is scoped to encounters, the chain's payoff axis, and the feedback defects; an offer system is a separate future build.
- **Why:**
  - Diagnosed cause: only 6 distinct drafts existed and the fight order was fixed, so two runs where the player makes the same 11 taps differed only by the seed.
  - The 2026-07-24 entry already established that dread arrives when the decision space is fully mapped, not when the dice go quiet.
  - A ladder needs a large space beneath it: Ascension works in Slay the Spire because 350+ cards sit underneath, and over a space mapped in 6 runs it only yields the same solved run played tighter.
  - Expanding the pool passes the 2026-07-26 fake-decision filter on all three counts.
  - Tu re-derived the pattern himself ("offer only tokens never seen at setup, capped to 3, revealed gradually").
- **Caveat:**
  - Pre-play. Verified only that the first widening builds and measures (`npm run check`, `npm run batch`); nothing is judged against prototype #1's completion criteria.
  - This records a direction chosen from a diagnosis, not a result confirmed by play.

---

## [2026-08-15] [game] The run's fights are drawn from a tiered encounter deck, not a fixed sequence

- **Decision:**
  - A run draws its fights from an authored pool tiered early/mid/finale, instead of playing one fixed order every time.
  - The pool is wider than a single run: six new encounters join the original five — contents live in `sim/encounters.ts`.
  - `encounterOrderFor(seed, fightsPerRun)` samples without replacement within each tier.
  - The draw runs on its own RNG stream (`seed ^ 0x9e3779b9`), separate from the run's fight-resolution stream.
  - The drawn order threads through `RunSession`, the headless `runRun`, and both previews, so batch measures the real distribution and what is previewed is what is fought.
  - An encounter may override the wind-up interval and give the enemy a per-beat heal, so a new shape asks a different question instead of restating an old one bigger.
- **Why:**
  - A fixed order is memorizable — the field pick stops being a live read once the answer is known in advance.
  - Tiering is structural, not cosmetic: an untiered shuffle can open a run on the finale, making the difficulty ramp meaningless.
  - The separate stream is deliberate — drawing from the run's shared stream would shift every downstream roll and make existing seeds and prior tuning incomparable.
  - Shipped in `b0c78a1`.
- **Replaces:**
  - Supersedes the fixed `encounterFor(fightIndex)` lookup from the 2026-08-09 authored-encounters entry; that pass's authored shapes stand, only the order becomes drawn.
- **Caveat:**
  - Pre-play. Verified: `npm run check`, `npm run build`, `npm run batch`, and one live click-through where fights 1 and 2 drew two different early-tier encounters with the preview matching the enemy fought.
  - Not verified: any played run, or the criterion this pass exists to satisfy — "after 6 runs, is there still something you haven't tried?"

---

## [2026-08-15] [game] The chain's payoff spread moves from hero identity to chain length

- **Decision:**
  - How long a chain runs — decided live, hit by hit — is the dominant source of payoff spread.
  - Hero identity (`chainAffinity`) is compressed to a tilt on magnitude, not the deciding factor.
  - Escalation is back-loaded: linear early, steepening past a knee hit (`chainEscalationFactor`, `chainEscalationKneeHit`, `chainEscalationStepMultiplier` in `sim/config.ts`).
  - Chain frequency is untouched — this pass moves where a chain's size is decided, not how often one fires.
  - A chain heal gets its own higher cap than a normal heal beat, so a long support chain reads as a real event rather than a slightly bigger tick.
- **Why:**
  - Measured pre-pass: a 7-hit chain was 269 damage for Rook and single digits for Cairn — payoff was knowable at draft time, so the suspense was spent before the dice were rolled.
  - Verified analytically after the pass (`checks/chaindist.ts`): worst-case per-hero length ratio 39x, against an identity ratio of only 2.1x at fixed length.
  - The escalation change alone pushed run completion to ~30.9%; retuning backfire chance held completion within about a point of the pre-pass ~28-30% baseline, measured at n=1500.
  - Shipped in `5ebdbff`.
- **Replaces:**
  - Supersedes the flat, `hitIndex`-linear chain-damage formula from the 2026-08-07 fight-causality-rebuild entry, which did not separate identity spread from length spread.
- **Caveat:**
  - Pre-play. Verified: the in-fight chain HUD's math against hand-calculated escalation values, plus one observed chain-saved-the-fight moment in a partial session.
  - Not verified: a full played run judged against prototype #1's completion criteria — whether a long chain *feels* categorically bigger is untested.

---

## [2026-08-15] [game] Chain spectacle gets an intermediate tier, and scales to the firing hero

- **Decision:**
  - A chain hit below the tell threshold still gets only a slightly bigger number — no callout, same as before this pass.
  - A new intermediate tier now exists: a callout starts at a lower chain-length threshold than the full shake-and-loud-callout spectacle, so a short-but-real chain reads as more than nothing without triggering the full show.
  - The full-spectacle threshold itself moves up to match the length axis's own escalation knee, so the mechanical jump and the visual jump land on the same hit — current value lives in `sim/config.ts`.
  - The ignition callout's visual intensity now scales continuously to the firing hero's own `chainAffinity` — new; the pre-pass tell was uniform regardless of which hero ignited.
- **Why:**
  - Once chain length carries the payoff spread (see the entry above), a single binary spectacle gate can't distinguish a modest chain from a huge one — an intermediate tier and a hero-scaled tell are what let a short chain read as something without overselling it.
  - The full-spectacle trigger stays pinned to the same length a batch metric already tracks (`batch/report.ts`'s chain-length-5-plus fraction) — a self-consistency guard carried forward from the 2026-08-06 pass at the new threshold, so a future retune can't silently let the visual claim drift from the measured reality.
- **Replaces:**
  - Extends, not reverses, the 2026-08-06 "spectacle gated on chain length" entry — that entry established one length gate (3+ hits) for full spectacle with no intermediate tier and no per-hero scaling; this pass adds both and moves the gate to match the new payoff-axis escalation knee.
- **Caveat:**
  - Pre-play. Verified mechanically only — the thresholds fire in code and the batch metric tracks the same length.
  - Not verified: whether the two registers actually read as distinct to a player, which is the entire claim this pass makes.

---

## [2026-08-15] [game] Chain rebuild: persistent charge bar replaces heat/ignition-roll; backfire coin flip replaces gift-flow

- **Decision:**
  - The chain trigger is deterministic: the highest-charge living hero fires the instant its charge crosses `chargeThreshold` — no candidate roll, no ignition-chance PRD table.
  - `charge` (renamed from `heat`) persists across the whole run, including on the bench, instead of zeroing at fight start.
  - `chainAffinity` scales payoff/backfire magnitude only, not accrual rate — every hero's bar fills at the same pace.
  - `heatGift` is removed from `HeroDef`/`HeroState` — charge is private to each hero again.
  - A fired chain resolves via a coin flip (`backfireChance`): the hero's own action repeats at the wrong side instead of the right one, same magnitude formula either way.
  - `chargeThreshold`/`backfireChance` live in `config.ts`, not here — see that file for current values.
- **Why:**
  - Player-facing complaint: the old ignition-roll/heat-gift stack was unreadable — the NEXT tag reshuffling between allies read as noise, not a mechanism a player could model.
  - Measured mid-pass: an initial `chargeThreshold` guess crashed default-draft completion to ~7% (n=800) even with backfire disabled — decoupling `chainAffinity` from accrual spread fire opportunities by raw output instead of concentrating on high-affinity carriers; fight 5 (Champion) relied on that concentration (win rate 31.8%→7.6%).
  - Re-tuning `chargeThreshold` restored fight 5 to a comparable win rate at n=800; `backfireChance` was then set so overall run completion landed within ~1 point of STATE.md's pre-rebuild ~28% baseline, measured at n=1500.
- **Replaces:**
  - Supersedes the heat-meter/ignition-roll mechanism from the 2026-08-07 "fight causality rebuild" entry and the `heatGift` addition from the 2026-08-09 entry below.
  - Known gap opened, not resolved: the coin economy's heal spend lost most of its protective value against the new dominant failure mode (a backfire burst); `always-heal` and `never-spend` measured statistically indistinguishable on run completion at n=3000 — flagged in `checks/chaindist.ts`.

---

## [2026-08-09] [game] Boring-middle root-cause pass: roster/bench replaces deathPolicy, authored encounters replace one scaled archetype, heat flows between heroes

- **Decision:**
  - Death stays permanent for the run (explicit call, overriding this pass's own initial "downed one fight" proposal). The difficulty cliff is fixed by widening what's drafted vs. fielded instead — `sim/roster.ts` (new): a roster drafts once at run start, a smaller squad fields fresh each fight, so a fight is never short-handed even as deaths narrow the draft. `DeathPolicy` (`downAtFightEnd`/`onlyOnLoss`) is removed from `config.ts`, replaced outright by the roster/field split.
  - Enemy composition is authored per fight (`sim/encounters.ts`, new) instead of one archetype scaled bigger each time — each fight now asks a different question. Replaces the single `bruiser`/`grunt` `EnemyArchetype` every prior entry below assumed.
  - Heat can flow between heroes (`heatGift` on `HeroDef`/`HeroState`) instead of staying strictly private per hero.
  - `checks/chaindist.ts`'s primary pinned population is the coin economy ON (`always-heal`), not off.
- **Why:**
  - Player's report: safe builds won 5/5 with no mid-run tension; only ~3 of 20 possible squads were viable.
  - Measured pre-pass: fights 1-3 were a 100% win for all 20 squads; the difficulty ramp contributed nothing for 60% of a run.
  - Measured pre-pass, 60 fights/squad: whichever hero had the highest heat/sec ignited every time (Rook 34/34, Vex 13/13, Hollow 24/24) — a deterministic one-bit choice, not an in-fight variable.
  - Measured pre-pass: forcing every fight to field a full squad alone moved a squad's fight-5 win rate 27.8%→54.5% — isolating short-handedness, not permanence, as the cliff's cause.
  - Every prior `chaindist.ts` pin ran with the coin spend off; turning it on moved run completion 30-45 points on every squad tested.
- **Replaces:**
  - Supersedes the 2026-08-08 "squad size is N=3" closure below — no longer one fixed number; current sizes live in `config.ts`'s `rosterSize`/`playerN`.
  - Supersedes `deathPolicy` from the 2026-08-07 "fight causality rebuild" entry.
  - Known gaps, not blocking: fights 1-3 stay close to risk-free for a double-tank draft (named in `chaindist.ts`); heat-flow's ignition/full-spectacle rate landed above this pass's own "rare, prized" target even after one fraction cut.

---

## [2026-08-08] [workflow] DECISIONS.md entries are historical evidence, not a live config mirror — closes the 5-vs-3 squad-size gap

- **Decision:**
  - `prototype/src/sim/config.ts` and `heroes.ts` are the sole authority for current tuning constants.
  - A number inside a DECISIONS.md entry is evidence as of that entry's date only — never a current setting.
  - Squad size is **N=3**, per the live build.
  - The pre-pivot "5 heroes + bench" entries (below the `ARCHIVE` rule) no longer bind squad size or anything else.
- **Why:**
  - Two same-day 2026-08-08 entries record `difficultyRampFactor` moving in opposite directions (`1.06→1.12` and `1.12→1.06`); append-only means neither can be corrected in place.
  - `config.ts:395` holds the actual current value; nothing in the log itself signals which entry is current without checking code.
  - `STATE.md`'s Next-up list has carried an unreconciled 5-vs-3 squad-size question since the 2026-07-18 pivot suspended the old roster entries in general but never named this specific contradiction as closed.
  - Raised while auditing why DECISIONS.md was growing fast and getting expensive to grep — see the new `decision-log` skill and this entry's own format, both from the same pass.
- **Replaces:** Nothing structural. Annotates, without editing, the numeric claims in the five 2026-08-08 tuning entries above. Formally closes the old "5 heroes + bench" entries' authority over squad size specifically — they were already suspended in general by 2026-07-18, this names the specific open item resolved.

---

## [2026-08-08] [game] Dominant-squad fix: equal-throughput pool rebalance, a target-relative heal cap, HP-destroyed enrage, and a single-tank aggro cap

- **Decision:** Four changes, made together against the open "bracer+vex+cairn / vex+cairn+ward stay near-100%" gap this pool docstring had been carrying: (1) Vex's DPS is walked down to near-parity with Rook (17.1 → 7.2, via a slower cadence not a smaller hit) and its maxHp raised (45 → 70) so the slower cadence doesn't just trade one death spiral for another; Hollow's maxHp raised (130 → 180) so its HP-for-affinity trade is a real choice; Ward's heal cut (4 → 3) so its hybrid flexibility costs something; Bracer's maxHp trimmed (280 → 195) and damage raised (5 → 7). (2) A new `healMaxFractionOfTargetMaxHp` (0.11) caps a single heal beat at a fraction of the *target's* own maxHp, not a flat amount — a healer can no longer fully erase a squishy attacker's fragility for free. (3) A new `enrageFromEnemyHpLostFactor` (0.25) adds a second enrage term keyed to the fraction of enemy HP already destroyed, alongside the existing wall-clock term — a burst comp now still reaches the "angry" phase, via damage dealt instead of seconds elapsed, so killing fast no longer removes all exposure at once. (4) `fight.ts`'s weighted targeting now caps the tank aggro bonus to the *first* living holding tank — found mid-pass: it had been applying to every living holding tank at once, so a Bracer+Hollow double-tank pick stacked additively and was ~90-100% unloseable by a third route this pool rebalance alone didn't touch. Global difficulty (`difficultyRampFactor` 1.12→1.06, `difficultyDamageRampFactor` 1.045, enemy `bruiser`/`grunt` HP 190/60→155/48, `autoRecoverFraction` unchanged at 0.55) was recompensated downward throughout, since every change above made the base fight harder.
- **Why:** The player's diagnosis, given directly: this comb [sic] is "still too overwhelm that I can spam blindly and win the game and it's boring." A full 20-squad batch sweep (n=400-500) confirmed and widened the known gap: it wasn't 2 squads, it was 5 (bracer+vex+cairn, vex+cairn+ward, bracer+vex+ward all ≥98%; bracer+rook+ward, rook+cairn+ward both ≥93%), and the dominant comp was structurally the one LEAST able to deliver the game's own lead moment — bracer+vex+cairn fired 0.0% of its cascades from below 40% pool, because it won too fast and too safely for the fight's jeopardy beats (dip, wind-up, enrage) to ever engage. Root cause: every enemy threat is time-metered (attack cadence, a 5s wind-up, a 20s enrage clock), so damage output was ALSO the best defensive stat — killing faster reduced ALL of them at once, and nothing charged a price for DPS. A second, independent root cause surfaced mid-tuning: Bracer+Hollow's aggro weights were stacking additively, making any double-tank pick separately unloseable regardless of the third slot. After the fix (20-squad sweep, n=500): 18 of 20 squads land between 21-59% run completion (no blind-spam winner, no near-impossible pick), and the best comp now fires ~30-35% of its cascades from below 40% pool — every one of the 20 squads clears ≥25% on this metric, versus the old best comp's 0.0%. Two squads remain documented exceptions the pass's levers couldn't reach without re-inflating the other 18 back out of band: `rook+vex+ward` (no tank, weak healer, ~0%) and `bracer+cairn+ward` (near-zero real damage output — Cairn's own `damage` stat is decorative, it never attacks while `healPerBeat` is set — ~5-8%). Both are pinned individually in `checks/chaindist.ts`'s new "no dominant squad" sweep rather than silently ignored.
- **Replaces:** Closes the open gap left by the 2026-08-08 "difficulty retuned so the best squad can actually lose" entry below, which explicitly named this as unsolved and requiring a hero-stat-level change. Also flips `checks/projection.ts`'s "default roster bands comfortable" assertion to "bands tight" (the default pick is deliberately no longer a blind-safe win) and retires the old "risk dial: comfortable > tight > greedy" strict-ordering check in `checks/chaindist.ts` — Hollow's higher chainAffinity is now a genuine alternate path to survival rather than a strictly worse HP trade, so "tight" (hollow+rook+cairn) now completes MORE runs than "comfortable" (bracer+rook+cairn), 37.0% vs. 22.6% at n=2000. That ordering assumption no longer holds by design, not by accident.

## [2026-08-08] [game] Every hero gets a visible chainAffinity stat — squad choice becomes the cascade's steering wheel; the hero pool is rebalanced off a dominance ladder

- **Decision:** Every hero in the pool now carries a `chainAffinity` value, shown as pips at squad-pick time, that multiplies both how fast that hero's heat accrues (how *often* it gets a shot at the cascade) and how big its chain hits land (how *big* the payoff is). Rook and Vex are re-cut to trade on this axis instead of Vex simply out-DPS-ing Rook for free (Rook: highest affinity, frequent/modest chains; Vex: high damage, moderate affinity, rare/enormous chains); Hollow and Bracer likewise split on the same axis for the tank role, and Cairn/Ward for support. Ward additionally gains `attacksWhileHealing` — it now attacks and heals on the same beat instead of the heal replacing the attack, so a two-support comp is no longer an automatic loss.
- **Why:** The player's own diagnostic, given directly: they could see the cascade happen "once in a while" and could name the shape of the moment they wanted (low-HP near-wipe turned around by a damage spike), but had no way to *aim* for it — the explicit reference was a Dota player choosing to build Daedalus on Gyrocopter, or picking Phantom Assassin, because he knows that choice buys a specific kind of fun. Measured against the running build: squad choice moved the cascade's full-spectacle rate by only ~4 points across all 20 possible 3-hero squads (21–25%) — there was no steering wheel. Separately, the pool itself was a dominance ladder rather than a set of tradeoffs: Vex out-DPS'd Rook 17.1 vs 6.7 for near-zero cost, and every comp containing both Cairn and Ward completed 0% of runs (two non-attacking supports is a guaranteed loss). After the fix, chainAffinity spread the full-spectacle rate to 20–68% across squads (a ~47-point range), and Rook/Ward both appear in the top 5 comps by spectacle rate — squad choice now visibly changes the cascade's odds and size, not just whether the run survives.
- **Replaces:** Nothing structural — extends the 2026-08-06 "squad pick is the risk dial" entry with a second, cascade-specific axis (that entry's projection/risk-band mechanism is about survival odds; this is about the cascade's odds and size specifically). Also fixes a stale docstring in `heroes.ts` that had documented a Hollow-vs-Bracer dip-rate tuning gap now superseded by this re-cut (see the new pool docstring for the current, still-open gap).

## [2026-08-08] [game] Heat is spent on every ignition roll, not latched once per fight — ties the cascade to danger instead of decoupling from it

- **Decision:** The ignition eligibility check no longer latches after one roll per fight. Instead, whichever living hero has the *highest* heat (not simply the first one over threshold in role order) rolls, and its heat resets to 0 immediately after the roll — win or lose — so it must rebuild before it can roll again. A single persistent PRD counter (`ignitionChanceByAttemptsSinceIgnition`, replacing the old per-fight `ignitionChanceByFightsSince`) tracks failed attempts across rolls rather than across fights, since a fight can now contain several.
- **Why:** The player's cherished moment, stated directly: "my only DPS or Tanker HP gets very low, but then the damage gets much higher, like a critical buff, and they wipe the enemies with near death" — a cascade firing *from a losing position*, not a routine one. Under the previous one-roll-per-fight rule, winning squads took 0.00 deaths per run, so a fight's danger and its cascade opportunity could never co-occur — the cascade was common (~24% of fights) but the *moment* the player wanted was absent. Because heat already accrues partly from damage *soaked*, a squad taking real punishment now rebuilds heat and earns multiple attempts within one fight, while a fast clean win earns one — the tie between danger and the cascade falls out of the mechanism rather than being scripted. Batch-verified on the default squad: `fractionChainsWhileLosing` (ignition firing while the pool is below 40% of its fight-start max) went from ≈0% to 43.6%, against a ≥35% target.
- **Replaces:** The `heatFired` once-per-fight latch introduced in the 2026-08-07 fight-causality rebuild (see that entry, backfilled below) — the heat *mechanism* (per-hero meter, weighted by dealt/soaked/restored) is unchanged, only how many times it can fire per fight.

## [2026-08-08] [game] Auto-recovery between fights is a fraction of each hero's own max HP, not a flat amount — fixes an inverted risk dial and restores real attrition

- **Decision:** `autoRecoverHp` (a flat HP amount added to every hero between fights, capped at their own max) is replaced by `autoRecoverFraction` (a fraction of each hero's *own* max HP recovered instead). The difficulty ramp also gained a second, much gentler axis: enemy per-hit damage now scales slightly per fight index (`difficultyDamageRampFactor`) alongside the existing HP-only ramp (`difficultyRampFactor`, raised 1.06 → 1.12).
- **Why:** Two problems, found in sequence while retuning difficulty upward to fix the "the game cannot be lost" complaint (below). First: at any flat recovery amount low enough to matter, every hero with maxHp below that amount (Rook, Vex, Ward) was topped off to full every single fight regardless of squad, while the tank (by far the highest-maxHp hero) alone carried forward permanent attrition — so cutting the flat amount from 200 toward something meaningful *inverted* the intended risk dial: the tank-based "comfortable" squad collapsed to 3.5% run completion while the glass-cannon "greedy" squad rose to 65.9%, exactly backwards. A fraction-of-own-max recovery heals every hero proportionally instead. Second: even after that fix, two squads (bracer+vex+cairn, vex+cairn+ward — the safest tank, the highest-damage dealer, and a real healer, together) stayed near-100% run completion regardless of how hard the HP-only ramp was pushed, because they kill fast enough that neither more enemy HP nor more exposure time bites — a small damage-ramp axis is what actually threatens a fast, well-protected comp, since it lands regardless of fight length.
- **Replaces:** Nothing named directly, but is the mechanism behind retuning the underlying complaint that the default squad (and 4 others) completed 100% of runs with 0.00 deaths — see the umbrella entry below.

## [2026-08-08] [game] Difficulty retuned so the best squad can actually lose — "the game cannot be lost" was the root cause of "it feels like a solved puzzle"

- **Decision:** Retuned `difficultyRampFactor` (1.06 → 1.12) and `difficultyDamageRampFactor` (new, 1.05) together with the autoRecoverFraction change above, targeting the default/"comfortable" squad landing around 45–65% run completion instead of ~100%. Also redefined the batch harness's `greedy` squad preset (`vex+rook+hollow`, a true no-healer glass build) since Ward's new `attacksWhileHealing` made the old preset (`vex+rook+ward`) nearly as safe as "comfortable."
- **Why:** The player's diagnosis, given directly: "the optimal choices are obvious from the start... the rest is garbage... I just abuse these combinations round to round and get bored." Measured against the running build: the default squad, and 4 of the 20 possible 3-hero squads, completed 100% of runs with 0.00 deaths — the run was structurally unlosable for a well-built comp, which is what makes any single choice feel "solved" rather than risky. After retuning: default squad run completion 65.4%, mean deaths per run 1.18 (was 0.00), and the risk-dial regression (comfortable > tight > greedy by a real margin) holds with comfortable at 65% vs. tight at 16.9% and greedy at 5.3%.
- **Replaces:** Nothing directly — this is the umbrella motivation for the two entries above (chainAffinity's rebalance and the recovery-model fix), which are the actual mechanisms. One known gap remains, undecided and left open: `bracer+vex+cairn` and `vex+cairn+ward` still complete ~100% of runs regardless of ramp (see `heroes.ts`'s pool docstring) — fixing it needs a hero-stat-level change, not another global-ramp pass.

## [2026-08-07] [game] Fight causality rebuild (backfilled 2026-08-08): the tank-break pity gate is replaced by a per-hero heat meter; a bruiser wind-up and an in-fight enrage clock are added

- **Decision:** Backfilled into the log after the fact — this rebuild shipped in code on 2026-08-07 but was never logged as a decision at the time; reconstructed here from the shipped code's own docstrings (`sim/config.ts`, `sim/fight.ts`) so DECISIONS.md stops being behind the code it's supposed to explain. Four changes, shipped together: (1) the 2026-08-06 ignition gate — reachable only once the player's tank line had broken, or the squad was tankless — is replaced by a per-hero HEAT meter (accruing from each hero's own dealt/soaked/restored, weighted by `heatWeightDealt/Soaked/Restored`); the first living hero to cross `heatThreshold` (110) triggers one ignition roll for the fight (later revised same-day-plus-one, see the 2026-08-08 "heat is spent" entry above). (2) The enemy bruiser gains a telegraphed wind-up: it periodically stops attacking, telegraphs against a weighted-random target for `windupTelegraphSec`, then lands `windupDamageMultiplier`× its own damage. (3) An in-fight enrage clock ramps enemy damage 1× → higher, linearly, after `enrageStartSec`, resetting every fight (not compounding across the run). (4) The chain's bonus-hit damage becomes multiplicative off the hot hero's own damage stat (`chainHitMultiplier` × hit index), replacing a flat 20/40/60/80/100 table, with a hard cap (`chainMaxHits`) added after the multiplicative version was found to run chains to 15-16 hits unchecked.
- **Why:** Per the shipped docstrings: the 2026-08-06 tank-break gate made the cascade structurally unreachable on a winning path, and *inverted* — the fastest, riskiest squad had the LOWEST full-spectacle rate (batch-verified at 0.5–0.9%) because it killed the enemy before its own pool could fall far enough to open the gate. Heat-based eligibility lets a fast dealer earn its shot by doing its own job, not by the squad nearly losing. The wind-up and enrage clock were added as the mechanisms that make fragility and slowness cost something now that the tank-break gate no longer structurally forces jeopardy.
- **Replaces:** The 2026-08-06 "squad pick is the risk dial" entry's ignition-gate mechanism (that entry's projection/risk-band framing is unaffected; only what makes a fight *eligible* to ignite changed). Superseded in turn by the 2026-08-08 "heat is spent" entry above, which keeps this heat mechanism but removes the once-per-fight latch.

---

## [2026-08-06] [game] The squad pick becomes the run's risk dial; the cascade is only reachable from a broken tank line

- **Decision:** The player's squad composition determines how dangerous a fight is, via a pre-fight projection (comfortable / tight / losing) computed from mean-value DPS/HP math. The ignition gate (see the same day's "spectacle" entry) is only reachable once the squad's own tank line has broken (or, for tankless comps, the squad is projected to lose from the current position) — not from arithmetic pool-draining alone.
- **Why:** The player named the missing ingredient directly: "these moments have value because they happen once in a while, and the player needs to take a risk to earn that." A safe, balanced comp (tank/damage/support) should win clean and boring, with no cascade available to it. A greedy comp (e.g. two damage dealers, no tank) buys access to the big moment by accepting real danger. This gives "assemble your squad" a mechanical consequence beyond flavor, partially answering the open question of what the optional layer is allowed to modify in the fight.
- **Replaces:** Nothing directly, but changes how the eligibility gate (2026-07-29) is reached — see the "spectacle gated on payoff" and "jeopardy no longer mandatory" entries below, which this decision depends on.

## [2026-08-06] [game] Spectacle (shake, callout, glow, escalating numbers) is gated on the chain's actual length, not on the ignition roll

- **Decision:** The full visual spectacle — screen shake, name callout, permanent hero glow, escalating damage font — fires only once a chain reaches a length threshold (3+), not the instant the ignition roll succeeds. A length-1 chain gets a slightly bigger damage number and nothing else; a length-2 chain adds a small callout and a glow. Ordinary attacks and heals gain their own small damage/heal numbers so they're legible without needing the spectacle vocabulary at all.
- **Why:** Measured directly from the running build: `npm run check:chaindist` showed an ignition rate of 64.65% against a chain≥3 rate of 7.30% — meaning the full light show fired roughly nine times for every one time the payoff it advertised actually happened (confirmed in a sampled run: two consecutive fights returned `ignited=true, chain=0` — full fireworks, zero effect). The player reported exactly the predicted consequence: "I don't even know what they are... it feels like a script fight." Gating spectacle on the outcome rather than the trigger means the rare, real payoff is the only time the game performs it, which is what makes it legible as rare.
- **Replaces:** The 2026-08-04 legibility rewrite's ignition tell (`fightView.ts`'s `showIgnition`, which fired shake+callout+permanent-glow on every successful ignition roll regardless of resulting chain length).

## [2026-08-06] [game] In-fight jeopardy is no longer mandatory every fight

- **Decision:** The eligibility gate — and therefore the possibility of a dip/comeback beat at all — is no longer guaranteed to open every fight. Whether a fight has jeopardy now depends on the squad's composition (see the same day's "squad pick is the risk dial" entry): a comfortable comp can win a fight with no dip, no gate, no ignition roll, ever. Target funnel: roughly 3 in 4 fights are completely undramatic.
- **Why:** Reverses the 2026-07-28 stakes-shape decision's "in-fight jeopardy mandatory" clause. The player's own diagnosis: "these moments have value because they happen once in a while... right now it happens every fight so I feel no emotion for that and feel scripted." Verified in the code: the eligibility gate (pool ≤ 40% of fight-start max) was reached by arithmetic in nearly every fight regardless of play; `checks/beatsheet.ts` had to hand-pick a seed specifically because the gate didn't open on 4 of the first 10 seeds tried. A guaranteed near-loss is not a comeback — it's a cutscene the player learns to sit through. Rarity, bought with an elected risk at squad-pick time, is what restores the moment's value.
- **Replaces:** The mandatory-jeopardy clause of `[2026-07-28] Stakes' shape`. The run-scoped economy, permanent-loss ban, and both PRD tables named in that entry are unaffected.

## [2026-08-06] [game] Per-hero HP bars replace the two aggregate side meters

- **Decision:** Both sides render six (or fewer, post-attrition) individual, proportionally-sized HP bars instead of one aggregate meter per side. Bar width scales with each hero's maxHp, so a 200 HP tank's bar is visibly ~4x a 45 HP glass cannon's — this gives a shared scale across bars (total bar-pixels on a side still reads as that side's total remaining HP) while also making each hero's individual state legible.
- **Why:** The player's core complaint — "I never know if my tanker takes damage... my dealer deals good damage... my healer is doing his job" — is a direct consequence of per-hero HP being encoded as circle opacity between 0.4 and 1.0, the least legible channel available, while the only prominent readout (the two aggregate meters) throws away exactly the per-hero information the player's squad plan needs to be checked against. Per-hero HP bars, plus job counters (soaked/dealt/restored) added the same day, are what let the player verify their plan actually happened.
- **Replaces:** `STATE.md`'s design-spine reasoning against per-hero bars ("not per-hero bars — six bars have no shared scale, so a glancing player can't tell who's winning") — proportional bar widths are the fix that reasoning didn't consider.

---

## [2026-08-04] [game] Legibility rewrite: per-hero combat, a visible enemy bruiser, and wipe-only resolution replace side-level DPS, the timed dip, and the coin-flip tie-break

- **Decision:** Replace the fight's side-level DPS model with per-hero attack beats (attacker → target, visible); replace the enemy-DPS-decay curve with a single dominant "bruiser" enemy as the dip's cause; resolve every fight by wipe instead of a 30s timer; add three hero roles (tank/damage/support); add a run-start squad pick (3 of 6, default pre-filled) and a pre-fight enemy read.
- **Why:** The first playable build was judged not fun — no visible cause for HP loss, an unexplainable turnaround, nothing to assemble. Root cause: the fight had no actors, only two meters moved by a hidden formula. This is a change to the fight's mechanism, not to the lead moment itself; it puts real pressure on "the cascade is the big win, not the only win" (per-hero combat can snowball), guarded by a new batch metric (`fractionWinsWithNoChain`, currently ≈79%) rather than by hope.
- **Replaces:** The fight-level mechanism described in `FIGHT_SCRIPT.md` §3's DPS-decay dip and the run wrapper's 30s-timer/coin-flip resolve (2026-07-29/31 entries). The lead moment, the run shape, the coin economy, and both PRD tables are unchanged.

---

## [2026-07-31] [game] Prototype #1 scoped: a vehicle covering a full 5-fight run, with attrition, an in-run coin economy, and one optional-layer lever

- **Decision:** Nine commitments that turn the specified *fight* into a buildable *loop*, and fix what the first build is for:
  1. **Prototype #1 is a vehicle, not a hypothesis test.** Its job is to actualize the lead moment so it can be judged and adjusted, not to pass or fail a stated claim. Its success criteria are correspondingly different: it works if watching it produces **specific, differentiated reactions** ("the chain ended flat," "the dip is too long"), and if it can **surprise its makers** — if it can only show what was already specified, it is a rendering of the docs rather than an instrument.
  2. **It covers a full run, not a single fight.** Five fights. Win all five to complete the run; run out of living heroes and the run ends.
  3. **Attrition: HP and death both carry between fights.** Option B of the two on the table, over "fresh every fight."
  4. **HP is recoverable; bodies are not.** Max squad HP is 100 × *living* heroes, so a death permanently removes a third of the ceiling for the rest of the run. A free auto-recovery tick between fights (no input required) keeps the passive path viable.
  5. **Coin is earned and spent inside the run, with two sinks** — heal now, or bank toward a damage upgrade. Nothing carries between runs.
  6. **One optional-layer lever is in scope** — exactly one decision point (the coin spend), with a viable accept-default. Not zero, and not three.
  7. **Q6 answered — a bonus hit does more damage than the last**, crit-style, fired by the same hero, retargeting when its target dies.
  8. **The dip costs HP; a hero falling is the bad-case dip, not every dip.**
  9. **Enemies do not cascade in the prototype** — but the cascade is written side-agnostically so enabling it later is a flag, not a rewrite.
- **Why:**
  - **Vehicle over test (1)** because the makers could not answer hero-level design questions in the abstract and correctly perceived every option as equally reasonable. Taste about texture is downstream of a percept; deliberating it before there is something on screen is the failure the standing 2026-07-26 "learn by building" rule exists to prevent. The two criteria exist because a vehicle has no pass/fail and therefore no natural completion point — without them it sprawls.
  - **A run, not a single fight (2), for two independent reasons.** First, *"far bigger than I expected"* is not observable in one fight: expectation is a baseline, and the baseline only exists after watching the chain fizzle repeatedly. PRD also counts across fights by construction. Second, and more decisive: **jeopardy is not testable without stakes, and stakes are run-scoped** (2026-07-28). Strip the run and losing costs nothing, so the dip becomes animation no matter how real the sim state under it is — and *"looked like it might fail first"* is load-bearing. A single-fight build would also have manufactured a confound: the maker playing it first would find it non-renewing and be unable to tell whether that was the expected core-loop thinness or simply the absence of anything to lose.
  - **Attrition (3)** was chosen deliberately over the simpler alternative, taking the friend's Darkest Dungeon inspiration, and STATE already anticipated its home ("DD's attachment stakes are candidate content for the optional layer"). **Named cost, accepted going in:** attrition compounds — a body lost in fight 2 makes fight 3 more losable, and with win-all-five that can spiral. Point 4 is the brake.
  - **Point 4 is what stops the spiral.** Recoverable HP plus permanent bodies is the DD split: you can always claw back condition, but never capacity. Free auto-recovery is what keeps the passive default *viable* rather than merely *present* — without it, recovery becomes mandatory management and the optional layer stops being optional, which is the exact failure that went 0/4 in probing (2026-07-26).
  - **Two sinks, not one (5).** A single heal sink collapses to "heal whoever is lowest" — one repeatable dominant move, which is failure mode 3 on the project's own 2026-07-26 decision-density filter. Heal-now versus bank-for-upgrade is a real short-term-survival-against-long-term-power tension and resists a dominant answer.
  - **One lever (6)** because the layered structure is this project's central bet and it makes three claims: the core loop alone pays off; the optional layer raises the ceiling; the passive default is never worse. A layer-1-only build tests only the first — it is structurally incapable of failing the bet, and therefore of confirming it. Attrition had already forced recovery into the build, so putting a single toggle on it is nearly free. Capping it at *one* keeps the accept-default path honest and the result readable.
  - **Q6 as growing damage (7)** satisfies three separate constraints at once: it makes the chain escalate *visibly* (without it, bonus hit #5 looks identical to #1 and the chain is just a fast normal attack), it keeps attribution on a single unmistakable body, and it is the only one of the four candidate answers that reaches the existing magnitude target — flat repeats cannot deliver "5s of chain ≈ 20s of normal exchange" in 4–6 hits, geometric growth does.
  - **Point 8 is forced arithmetic, not taste.** The beat sheet has a hero falling every fight. With permanent death and three heroes, that empties the squad by fight 3 and makes fight 5 unreachable by construction.
  - **Point 9** keeps the cascade the player's signature rather than a weather system, and keeps the win-rate math tractable for a first build. Deliberately cheap to reverse.
- **Replaces:** **Supersedes** the "fresh every fight" strawman for hero persistence in the core loop. **Reverses** [2026-07-11] "unit attrition deferred" — attrition is now in scope. **Partially resolves OQ-13**: retry is per-*run*, not per-fight. **Answers STATE's top open question** — what the optional layer is allowed to modify — as: coin, spent on healing and damage upgrades. **Executes** the 2026-07-28 run-scoped stakes decision by giving it its first concrete devices. **Pulls forward** the bench question (deferred in `FIGHT_SCRIPT.md` §5): DD-style permanent death is survivable in DD because of a large roster, and with three heroes and no bench it may spiral — to be settled by building. **Leaves to the build**, per the standing 2026-07-26 rule: all tuning constants (now drafted in `FIGHT_SCRIPT.md` and the prototype build doc), whether the passive completion rate lands near its ~25% target, and whether the dip still reads as losing.

## [2026-07-29] [game] The core loop's fight is specified: 30s, two HP meters, escalating proc chain, PRD-gated ignition, and the cascade as the big win rather than the only win

- **Decision:** Five commitments that turn the core loop from a set of relationships ("RNG triggers, emergence amplifies") into a buildable fight. Drafted as strawmen in `FIGHT_SCRIPT.md`, reacted to, and settled:
  1. **Fight length is ~30 seconds**, beat-sheeted as: opening exchange (~8s) → visible dip (~8s) → ignition (~4s) → chain (~7s) → resolve (~3s). Accepted as drafted, without a competing case being argued.
  2. **The scoreboard is HP-remaining, shown as two aggregate meters — one per side.** Not six per-hero bars, and not a Balatro-style accumulating score against a target. Per-hero state is conveyed as bodies (a hero at zero falls over), not as a second set of tracked numbers.
  3. **The cascade is an escalating crit/proc chain** — option C of the three drafted. One hero goes "hot"; each of its hits rolls for a bonus hit; each landed bonus hit raises the chance of the next. A chain therefore usually fizzles immediately and occasionally runs away exponentially. Rejected: chain-kill snowball (A) and revive/rally wave (B).
  4. **Ignition is gated by mandatory jeopardy plus a pseudo-random-distribution roll, capped below 100%.** Two stages: a *deterministic* eligibility gate (the cascade is not rollable at all until the sim reaches a real jeopardy state through normal combat resolution), then a *random* ignition roll whose chance climbs with every fight that ended without an ignition and never reaches certainty. The cascade does not fire every fight: the dice decide **whether**, not merely **when**. The PRD counter is read as running across fights — it persists between fights and resets on ignition — rather than per-tick within one.
  5. **The cascade is the big win, not the only win.** Jeopardy is escapable by ordinary combat resolution; a player can grind back out of the dip with no cascade at all.
- **Why:**
  - **Aggregate meters over per-hero bars** because six bars have no shared scale — a glancing player would have to read and compare them to learn who is winning, which violates the core loop's defining zero-reading requirement (2026-07-26 layering). Two aggregates give a single tug-of-war read, and they carry the beat sheet directly: the dip *is* the player's meter falling, the chain *is* the enemy's collapsing. **HP-remaining over accumulating-score** because the shared lead moment is a comeback (defense-flavored) rather than a jackpot (offense-flavored).
  - **Option C** because it is the friend's own originally-cited Dota/crit reference and is the closest squad-fight expression of the RNG-only probe shape that already earned his lean-in (200+ unprompted rounds, 2026-07-26). Adopted with a cost named going in: C is a *trigger, not a decision*, and scored weakest on Tu's decision-density read. That cost is acceptable precisely because of the layered structure — the core loop is explicitly the friend/casual half, and decision-density is the optional layer's job, not the core loop's.
  - **PRD capped below 100%** because a cascade that fires reliably once eligible is not a cascade, it is a scripted comeback, and a scripted rescue destroys the lead moment's "couldn't fully predict" clause. PRD is the cheapest device that supplies a *floor* without supplying a *guarantee*: a drought self-corrects, so the player is never abandoned for long, but no fight is ever safe.
  - **Points 3 and 4 together deliberately create two independent dice** — whether it ignites, and how long the chain runs — so **a cascade can fire and the fight can still be lost**. This is what keeps the jeopardy real rather than ceremonial.
  - **Point 5 exists to break a coupling that point 4 would otherwise force.** If in-fight jeopardy is mandatory (2026-07-28) *and* the cascade is the only exit from it, then cascade-fire-rate and win-rate become the same number by construction — one dial for two jobs, which is this project's recurring failure shape (see the floor/ceiling blend, 2026-07-26, and the two-jobs split in the stakes entry below). On the drafted constants it would also imply a ~35–45% loss rate, too punishing for a casual mobile audience whose observed behavior is gain-chasing. Decoupling lets ignition rate be tuned for *how often the lead moment lands* while difficulty is tuned separately.
  - **Accepted cost of point 5, named going in:** if the dip is sometimes survivable by ordinary play, it is not reliably *scary*. This puts real pressure on the mandatory-jeopardy commitment (2026-07-28) — the "looked like it might fail first" clause now depends on the dip being tuned so it still *reads* as losing even when it is in fact escapable. If that tuning proves impossible, point 5 is the piece to revisit first.
- **Replaces:** Replaces nothing — this is the first specification of the core loop's fight at the mechanic level, and it supersedes only the corresponding strawmen in `FIGHT_SCRIPT.md` §1–§4. **Executes** the 2026-07-28 stakes-shape decision's mandatory-jeopardy commitment by giving it a concrete mechanism (the deterministic eligibility gate is what makes "looks lost first" true without staging it). **Advances** STATE.md "Next up" step 1. **Leaves open, to be settled by building rather than by further specification** (per the standing 2026-07-26 "learn by building, not by pre-validating" rule): the eligibility threshold; all specific PRD and chain constants, which are strawmen for tuning by feel; what the optional layer is permitted to modify in the proc chain (base chance, escalation step, cap, which hero can go hot, or what a bonus hit does); and the squad-pick step, explicitly deferred.

## [2026-07-28] [game] Stakes shape chosen: in-fight jeopardy is mandatory, and the stakes economy is run-scoped, never permanent

- **Decision:** The stakes mechanism left open on 2026-07-26 is resolved at the level of **shape** (concrete devices still to be picked during the build). Two commitments:
  1. **In-fight visible jeopardy is mandatory.** The fight must *look* like it is being lost before the cascade turns it — squad down, health in the red, then the dice fire. This is a pacing/presentation constraint on cascade timing, not an economy: it costs the player nothing, requires zero reading, and is what actually delivers the lead moment's "looked like it might fail first" clause.
  2. **The stakes economy is run-scoped and never permanent.** What can be lost is accumulated *within a run* — winnings, progress, a stack built this session. Ruled out: permanent or account-level loss of any kind (energy systems, item destruction, permanent resource drain, difficulty that ratchets past what a non-reading player can clear).
- **Why:** The two commitments exist because stakes were being asked to do **two different jobs**, and — the same lesson as the failed floor/ceiling blend (2026-07-26) — one mechanic doing both is the failure shape. Job A is *moment-level dread* (the lead moment's clause, which lives inside the ~30 seconds of watching a fight); Job B is *run-level meaning* (the standing "free same-difficulty retry costs nothing, so winning means nothing" diagnosis from 2026-07-19, which lives in the economy between fights). Splitting them lets each be solved with the cheapest correct device.
  - Jeopardy is mandatory rather than optional because the core loop is **watch-only with zero required decisions**, so the usual tension source ("can I execute?") was removed by design; what is on the line is the only remaining source, and near-loss-then-recovery is also the cheapest **attribution generator** for a player who does not self-attribute — "I was nearly dead and pulled through" reads as *my story* even when the dice did all the work, which partially serves "claim as mine" inside the core loop rather than only in the optional layer.
  - Permanence is ruled out because it would break the standing **"mastery is a ceiling, never a gate"** rule (2026-07-19): any stake that makes the non-reading player progressively worse off inverts the ceiling into a gate, and on a casual mobile game it is also a retention bug — a bad session must never cost something the player cannot re-enter in ~30 seconds.
- **Replaces:** Resolves the top-priority "Stakes mechanism" open question in STATE.md (the loss-on-fail / jackpot / bot-comparison fork) at the shape level, and closes the "mechanism not chosen" flag on the Stakes row of STATE.md's Design status table. Executes, does not reopen, the 2026-07-26 adoption of stakes in principle. Leaves open, deliberately and per that same entry's "learn by building, not by pre-validating" rule: whether an **elected bank-or-push** escalation button is included (it would be the one decision allowed in an otherwise zero-decision core loop — nerve, not reading — and would need a safe auto-default), whether a **rival-bot scoreboard** is added as a legibility skin on the score, and whether **attachment/permadeath stakes** appear in the optional layer as ceiling content. Also leaves open whether run-scoped loss satisfies the friend's unprompted "lose something on failure" ask or whether that ask meant permanent loss — worth one cheap direct question, given this project's standing rule that observed play outranks self-report (observed play was gain-chasing: 200+ rounds for a bare high score).

## [2026-07-26] [game] Stop probing, adopt stakes, and stop trying to blend floor and ceiling into one mechanic — move to building the real game

- **Decision:** Three things adopted together, closing the discovery-phase probe loop opened 2026-07-18/19:
  1. **Stakes** (the shared moment's untested "looked like it might fail first" clause) is adopted without a further dedicated probe. The friend asked for it unprompted (lose something on failure / a casino-style big reward / compete against a bot for score), it matches a long-observed pattern in him (Darkest Dungeon stress-reversal was his own independently-named design ideal, per the 2026-07-19 alignment entry), and Tu has no objection. The exact mechanism (loss-on-fail vs. jackpot-style reward vs. bot-comparison) is left open to be decided during build, not pre-specified here.
  2. **Floor and ceiling are split into layers, not blended into one mechanic.** Four attempts at a single wired mechanic meant to serve both makers at once (base wired, plus the draft/routing/spend decision-layer sketches, all logged 2026-07-24/26) failed in structurally related ways — either the added decision collapses to one dominant repeatable move, or it reads as effortful/off-putting to the low-agency player regardless of how much dice remain underneath (see the friend-validation entry immediately below). Read together, this is treated as evidence that blending is the wrong *shape*, not that the right blend hasn't been found yet. Adopted structure instead: a **mandatory core loop that needs zero reading or deliberate choice** to deliver its full payoff (RNG-triggered escalating outcome + stakes — the friend/casual-audience half of the shared moment), with the **emergent-combination/decision-density layer sitting fully optional on top** (Tu's half), never required to touch the core loop's payoff. Modeled on Balatro (already this project's #1-ranked reference game): a first-time player can watch the score climb and feel the spike without reading a single joker, while a deeper player mines synergies underneath.
  3. **Stop building disposable throwaway probes.** The next build is treated as a real prototype of the actual game under this layered structure, not another one-off toy — further learning happens by building and playing the real thing, not by pre-validating every remaining piece in isolation first.
- **Why:** The project's own history (the "fun = mastery + chaos" reset, DECISIONS 2026-07-18) already showed a plausible, agreed-on-in-conversation idea can fail once built — so the bar for "stop probing" isn't zero remaining uncertainty, it's having independently validated the two halves separately (ceiling: emergence-only lean-in, 2026-07-22; floor: RNG-only lean-in, tonight — see entry below) plus a structural reason (four failed blend attempts) to expect further blending probes to keep failing the same way. Open-ended re-probing of the blended-mechanic shape was the actual risk raised; the fix is changing the shape being tested, not testing longer.
- **Replaces:** Supersedes the "wired-together" arm as the target shape for combining floor and ceiling (STATE.md Probe status table, all rows) — the wired arm and its decision-layer iterations are not pursued further as-is. Does not reopen the 2026-07-19/07-20 floor/ceiling division-of-labor finding — confirms and executes it, via layering instead of blending. Advances STATE.md "Next up" step 3 ("cast the lead, derive further mechanics, resync").

## [2026-07-26] [game] Friend-validation session run — RNG confirmed cleanly; friend's behavior shows he doesn't self-generate variety

- **Decision:** Ran the friend-validation session (`probe/FRIEND_TEST_PROTOCOL.md`), fixed order RNG → Emergence → Wired-base, blind framing, ~10-20 rounds per arm. Session logs weren't captured; Tu observed directly instead (shared screen + face on a live call). Results, read against the protocol's own outcome tables:
  - **RNG-only:** clean confirmation of the predicted result. Strong engagement (200+ unprompted rounds, played while carrying on a separate conversation) plus attribution absent — "realized it's RNG after all," stopped reading card text, just spammed Play for a high score. Matches §8's "chases hard but 'the dice did it'" row: the cleanest possible result, confirms RNG-alone fails "claim as mine" on its own and motivates pairing it with a ceiling layer rather than shipping it solo.
  - **Emergence-only and Wired-base:** inconclusive as isolated arm verdicts, but produced a stronger, unplanned finding. In the emergence game (deterministic — same input always gives the same output), the friend repeatedly pressed Play on the *same unchanged sequence* expecting a new result each time, which is structurally impossible; he had not read the cards closely enough to know that. Observed directly, not inferred from self-report, and consistent with an independently-observed, long-running pattern in his general gaming behavior (collapsing StarCraft/Dota/WoW into one repeated action played on muscle memory; stopping at Hades' final boss rather than hunting new weapon combos, unlike Tu). Tu judges this cross-context pattern strong enough to settle without a formal reach-depth re-test of the emergence/wired arms specifically.
- **Why:** Per the protocol's own §0, the friend is the fresh, trustworthy judge for the emergence/building moment specifically. Watching him take an action that could structurally never produce the outcome he expected is stronger evidence than either arm's self-reported "too complex" reaction, because it rules out "he'd have kept exploring if the rules were just less dense" and instead points at a stable trait: he expects the game to supply variety to him rather than generating it himself through deliberate choice-changing.
- **Replaces:** Resolves the two "Tu-only, unverified against the friend" flags on the RNG-only and Wired-together rows of STATE.md's probe table (RNG side: confirmed; wired side: superseded by the finding above rather than independently re-verified as "flat"). Feeds directly into the entry above.

---

## [2026-07-26] [game] Decision-density criterion sharpened: three ways a "recurring decision" turns out fake

- **Decision:** Tu played all three decision-layer sketches in `probe/wired/layers.html` and rejected all three, but the rejections aren't scattered complaints — each names a different, specific way a recurring decision fails to deliver decision-density (the sustaining pleasure named 2026-07-24) even though a decision is nominally there every round. **Draft** (swap a token into the row each round) failed because the offered tokens are drawn from the same pool the row/reroll already ranges over — nothing new enters the space, so the "choice" is a reroll wearing a decision costume; Tu's own fix instinct (offer only tokens never seen at setup, capped to 3, revealed gradually) independently re-derives Balatro's expanding-joker-pool pattern, this project's #1 reference game. **Routing** (aim every spark/surge as it fires) failed because the no-choice default — a trigger firing all events at once — is strictly more powerful than any routed outcome; a decision that only costs power relative to doing nothing is a tax, not agency, and directly inverts the existing "mastery is a ceiling, never a gate" clause into a gate. **Spend** (rescue a roll with scarce charges) failed because, even with real scarcity nominally present (5 charges), the dominant play — find the single highest-EV piece, dump every charge as force-surge into it — is discoverable and then correct every round, the same collapse-to-a-solved-policy failure already diagnosed in the emergence-only (2026-07-22) and RNG-only (2026-07-24) arms; Tu's own read ("could be better if more limited") names tighter scarcity as the fix. **The sharpened criterion:** a recurring decision only produces real decision-density if it (a) draws on genuinely new information/options not already inferable from the current state, (b) never leaves the passive/default outcome better than engaging, and (c) resists converging to one repeatable optimal move.
- **Why:** Without this, "add a recurring decision" is not an actionable design constraint — all three sketches nominally added one and all three still felt bad, for three different mechanical reasons. Naming the three failure shapes (recombination-without-novelty, choice-as-tax, spammable-to-a-solve) turns "decision-density" from a diagnosis into a checkable filter for the next iteration of this probe, and for any future mechanic proposed against the shared lead moment.
- **Replaces:** Sharpens (does not overturn) the 2026-07-24 "Tu's core pleasure is decision-density" entry — that entry established *that* an open recurring-decision space is the sustaining pleasure; this entry establishes *what makes a proposed decision space fake* even when a decision is nominally present every round. Does not resolve STATE.md's open "pick which decision-layer shape to build first" question — narrows the design space that next pick must satisfy.

## [2026-07-24] [game] Tu's core pleasure is decision-density, not chance or comprehension per se — RNG is seasoning, not the engine

- **Decision:** Reflecting on the wired probe (`probe/wired/`), Tu named the actual defect for himself: playing it felt like "spam spark and hope for surge," and after several attempts he felt dread because "there's not much more to explore" — the dominant strategy resolves to defaulting Berserker first (highest rate of triggering the amplifier chain) and re-rolling. He initially attributed this to bad RNG design and asked to be proven wrong. The diagnostic move: propose three sketches that each add exactly one *recurring* decision on top of the exact same, untouched surge dice (between-round draft / live event-routing / spend-after-you-see interventions) and check Tu's reaction. Result: **all three excited him, despite none being built or played yet**, and specifically because they "give the game more room to explore, to think strategically" — with the RNG held constant across all three. Since the one shared variable was "a decision was added" and the one thing *not* varied was randomness, the excitement isolates **decision-density / size of the strategic space** as Tu's sustaining pleasure — not the dice, and not raw comprehension-of-a-solved-system either (which is what the emergence-only arm supplied, and which also burned out once solved, per 2026-07-22). This refines rather than contradicts the 2026-07-24 RNG-only-arm entry ("comprehension/mastery of an open problem" was the read there) — the sharper version is: Tu is pulled by an **open space of decisions**, and dread/boredom is what happens once that space is fully mapped, regardless of whether RNG or a deterministic build was what closed it.
- **Why:** Tu asked to be proven wrong that the RNG itself is the flaw. The proof is structural, not rhetorical: three sketches held the randomness bit-for-bit fixed and varied only "is there a recurring decision," and excitement tracked the decision, not the dice. This reframes the wired probe's flatness — it isn't that the surge mechanic is bad, it's that the probe hands the player exactly one decision (build the row) and then only re-rolls it forever, so the roll is *terminal* (nothing sits between dice and outcome) and the space is *non-renewing* (solve it once, every future run is the same row re-rolled). Both defects trace to "one decision, never revisited," which is now read as the actual thing to fix, with RNG's role narrowed to seasoning/floor rather than primary surprise source — consistent with, and now given a mechanism for, the 2026-07-20 floor/ceiling division of labor.
- **Caveat — this is Tu-only, unverified against the friend.** The friend's stated floor need ("a highlight reachable even playing badly") could be satisfied by exactly the low-agency jackpot-chase feeling Tu is describing as boring for himself (same asymmetry flagged in the 2026-07-24 RNG-only entry) — a design that maximizes decision-density for Tu risks *raising* the skill floor and eroding the friend's half of the shared moment. Also, per this project's own standing rule, excitement at an untried idea is weaker evidence than play (Tu felt the same pull about the original prototype from a design doc, which then bored him once built) — this entry records a taste signal to point the next probe at, not a validated result.
- **Replaces:** Sharpens (does not overturn) the 2026-07-24 "RNG-only arm" entry's framing of Tu's sustaining pleasure from "comprehension/mastery of an open problem" to the more specific "decision-density / recurring strategic choice." Does not close the wired-together arm (still "not built" per STATE.md Probe status) — motivates its next iteration and the still-open choice of which recurring-decision shape (draft / routing / spend-after) to build first.

## [2026-07-24] [workflow] STATE.md restructured for redundancy; CLAUDE.md gains a "live status lives in one place" rule + a stable section skeleton

- **Decision:** STATE.md had grown to ~190 lines partly because live facts were being restated in multiple sections — most visibly, each probe arm's result was told 3–4 times (in "How we decide," "The shared lead moment," OQ-0, and "Next up"), and the floor/ceiling and RNG-triggers/emergence-amplifies resolutions were each stated 2–3 times. This was a full STATE regeneration (not a line-edit) that: (1) collapsed all probe-arm results into a single **Probe status** table, the sole source of truth, with every other section pointing to it instead of restating it; (2) moved rationale/evidence that already lives in DECISIONS (the "why it felt flat" essay, the `toy.mjs explore` numbers, the who-can-judge-what note) out of STATE into one-line pointers; (3) compressed the working-hypotheses list and reference-games table to one line each, dropping elaboration but keeping every fact checkable. Result: 191 → 130 lines, no content lost, no new file (stayed two-file: STATE + DECISIONS — a third REFERENCE.md was considered and rejected, see Why). CLAUDE.md's Guardrails section gains two additions to keep this from re-bloating: **"Live status lives in exactly one place"** (an evolving fact gets one home; other mentions point to it, never restate it) and a **fixed 11-section skeleton** that a future resync regenerates into.
- **Why:** Redundancy isn't just length — it's a correctness risk. When the same fact lives in four places, a future sync can update some copies and miss others, producing silent contradictions, which is exactly what the existing "never repeat a fact in STATE" guardrail already warned against; this decision makes that guardrail concrete (one table, not a rule with no mechanism) and extends it with a named skeleton so section structure stays stable across rewrites. A separate REFERENCE.md was considered for the bulkier hypothesis/reference-game detail but rejected: it would break the clean present-truth/history binary between STATE and DECISIONS, create a third document with no `Last synced` audit contract (this project already has two such casualties — STRATEGY.md and PROTOTYPE_PLAN.md are both stale), and fall outside the READ protocol's "STATE first" default, meaning the AI would either read it every session (no context savings) or skip it and silently lose filters it currently uses to reject proposed mechanics (e.g. the working-hypotheses list).
- **Replaces:** No prior decision reversed — this is a structural/process change to how STATE.md and CLAUDE.md's guardrails work, not a change to any game-design content. All probe results, hypotheses, and reference-game facts carried forward unchanged in meaning, only in shorter form.

## [2026-07-24] [game] RNG-only arm played: fun is real but non-renewing — mastery/comprehension, not chance, sustains Tu

- **Decision:** Tu's own play of the RNG-only probe is fun but on different terms than emergence, and the difference is diagnostic, not just a vibe note. The RNG probe's fun moment is a **jackpot chase**: a light strategic choice (pick the highest-reward pieces to sequence) followed by repeated Play-spam hoping for the top score. That fun is real (a genuine jackpot high) but **collapses fast** — around 30-40 rows, once Tu concludes he can't beat his high score *and* the "best sequence" is solved (just pick the biggest pieces). Diagnosis: the boredom trigger isn't "luck ran out," it's "the strategy space closed" — once the optimal policy is nameable, only chance is left, and chance alone doesn't hold Tu's attention. This reads as a **player-type signal, not just a probe-tuning note**: Tu's sustaining pleasure is comprehension/mastery of an *open* problem, not the reward hit itself — which lines up with why the emergence arm hooked him (2026-07-22 entry) even though it produced its own, later burnout. Provisional read pending the wired-together arm: **RNG is a weak primary surprise source for Tu specifically** (finite, external, exhausts itself once modeled) vs. **emergent combination is a stronger one** (structural, renews as long as the interaction space stays unsolved) — RNG's likelier role is seasoning the inputs to the emergent puzzle, not carrying the moment on its own.
- **Why:** Same session, same instinct as the 2026-07-22 emergence entry — Tu's own reaction to a toy he built is useful signal but knowingly asymmetric: this is **Tu's read of his own play only**, not yet checked against the friend (the RNG-favoring half of the team per the 2026-07-19 alignment). The friend's floor need is explicitly "a highlight reachable even playing badly" — that could be satisfied by exactly the jackpot-chase feeling Tu is describing as boring for himself. So this entry records a real, load-bearing observation about Tu-as-player, but it is **not** a verdict that RNG-only fails as an arm until the friend's play is checked.
- **Replaces:** Adds a second data point to the three-arm probe alongside the 2026-07-22 emergence-only finding; does not close arm 2 (RNG-only) the way arm 1 was closed, and does not yet resolve the 2026-07-20 "both, wired together" division-of-labor question — that resolution still waits on the RNG-triggers-emergence arm and, importantly, on the friend's independent play of these same probes.

## [2026-07-22] [game] Emergence-only arm complete — burnout is the structural ceiling, not a balance problem

- **Decision:** The emergence-only arm of the three-arm probe (`probe/emergence/toy.mjs`, `play.html`, `rules.mjs` v2) is judged **complete** based on Tu's own play, not further balance passes. Tu reported a genuine lean-in — "the desire to play more to find the best combo" — which is the exact positive signal this arm existed to test for. The burnout that followed ("only Crit combo is strong," rules felt too complex to parse) is diagnosed as the arm's **predicted structural ceiling**, not a tunable imbalance: a deterministic system means same input → same output forever, so once a build is solved it is solved *permanently* — there is no amount of token rebalancing that keeps a solved puzzle replayable. This is exactly the failure mode the three-arm plan's bridge hypothesis exists to fix (RNG decides *whether/when* a cascade fires, so a known-best build can't go stale on repeat). **Stop optimizing/rebalancing this toy; move to building the RNG-only arm next, then the wired-together arm.**
- **Why:** Two signals from the same session point opposite directions and had to be weighed differently. The lean-in is trustworthy self-report — Tu is the emergence-*skeptical* half of the team by his own stated favorite (RNG), so building hooking him even briefly is real evidence for the shared moment. The burnout is *not* equally trustworthy on its own terms: per the 2026-07-19 alignment finding, a maker who designed the puzzle already knows the solve, so his own boredom is unreliable evidence against the building/puzzle moment specifically — it needed to be checked against what the arm was structurally capable of before treating it as a verdict. Checked via `node toy.mjs explore 5 200000`: the v2 redesign (5 slots/15 tokens, real scarcity, cost/anti-synergy tokens) already passed its own diversity bar (top-decile runaway 6.0x, obvious build only 43% of best, 2 build families) — so the "only Crit is strong" feeling isn't an undiscovered balance bug so much as every token in the pool being scaffolding around one underlying crit/kill engine (confirmed: only F/B/U/T score anything solo; every other token is inert outside the crit chain). Further tuning would not change that a deterministic engine, once solved, stays solved — the ceiling is structural, not numeric.
- **Replaces:** Executes STATE.md's "Next up" step 2 (three-arm comparison) — closes out **arm 1 of 3 (emergence-only)** with a verified result and redirects the active work to arm 2 (RNG-only). Does not reopen or overturn the 2026-07-20 "division of labor" decision — it supplies the empirical confirmation for *why* emergence needs RNG paired with it, rather than being a standalone viable arm.

## [2026-07-20] [game] The RNG-vs-emergence knob is not a fork — both, with a division of labor

- **Decision:** Reframe the "open knob" from a *choice* (RNG **or** emergent combination as the surprise source) to a **wiring diagram**: the game uses **both**, each doing a different job. **RNG triggers** — decides *when/whether* a cascade fires (the friend's need, and the source of the floor: a highlight reachable even playing badly). **Emergent combination amplifies** — decides *what the cascade becomes* once triggered (Tu's need, and the source of the ceiling: reward for playing better). This is the same shape already committed in the 2026-07-19 floor/ceiling resolution (RNG = floor, synergy-depth = ceiling) and the same shape as every 🥇 reference game (Balatro, Slay the Spire, Into the Breach all run RNG + emergent systems together, never one alone). The probe step is **not** reframed as "pick RNG or emergence" — it now tests **execution of the bridge hypothesis** (does a dice-triggered cascade satisfy both the RNG-lover and the emergence-lover?) via a three-arm comparison: RNG-only, emergence-only, and RNG-triggers-emergence-together, judged by lean-in for *both* makers.
- **Why:** "Choose one" was never actually forced by the design — it conflated two different things (a *source* of unpredictability vs. a *structure* of system interaction) that aren't mutually exclusive, and the shared-moment work already resolved the underlying maker-taste tension as floor-vs-ceiling, not an either/or. Treating "both" as a real division of labor (not a treaty where each maker gets his favorite mechanic bolted on separately) keeps the probe's attribution discipline intact — the risk being guarded against is unattributable fun (the original flat-prototype failure), not the number of engines used, so a probe testing the *wired-together* bridge hypothesis explicitly (not each half in isolation as the deliverable) is what preserves that discipline.
- **Replaces:** Sharpens (does not overturn) the 2026-07-19 "open knob" language in STATE.md and the "Co-founder alignment reached" DECISIONS entry — the underlying floor/ceiling finding is unchanged; only the "RNG vs. emergence, unresolved" framing of the probe question is corrected to "both, wired together, execution is the open question."

## [2026-07-19] [game] Co-founder alignment reached: one shared lead moment found

- **Decision:** Both makers' independent recalls (Tu's in `ALIGNMENT_PREP.md`; friend's given verbally — Dota Gyrocopter/Daedalus, RNG-skill heroes, Darkest Dungeon stress-reversal, WoW/Dota battleground "I told you so") converge on **one shared lead moment**: *"I assemble my squad, press play, and watch it pay off far bigger than I expected — a cascade I set in motion but couldn't fully predict, that looked like it might fail first, and that I can still claim as mine."* Sub-findings that make up this convergence:
  - **Attribution is shared** — both makers want legible credit when the payoff lands (Tu: "unmistakably mine to have built"; friend: "I decided to build Daedalus," "my call was right"). **Skill-gating is not shared** and is resolved as **floor vs. ceiling, not a fork**: variance/RNG is the **floor** (a highlight is reachable even playing badly — the friend's stated need), synergy-depth is the **ceiling** (rewards playing better — Tu's need). **Mastery is a ceiling, never a gate**, on this game.
  - Tu's own "want to play better" instinct is scoped down: it applies to competitive/PvP mastery (Dota-as-esport) and is **not** a core need for this single-player watch-only game.
  - **Open knob, now the active probe question:** source of the "couldn't fully predict" surprise — **RNG** (friend's stated favorite: bash/crit/non-targeted-skill procs) vs. **emergent combination** (Tu's stated favorite: deterministic systems colliding into unplanned behavior). Bridge hypothesis to probe: **RNG triggers legible chains** — the dice decides *when/whether* a cascade fires, the player's setup decides *what it becomes*, so both the "chaos-lover" and the "system-engineer" get their beat from the same event.
  - The friend supplies a **stakes/dread→relief** pole Tu's own recall under-weighted (Darkest Dungeon near-death-turned-win), which independently confirms STATE's existing diagnosis that free-same-difficulty-retry costs nothing and therefore winning means nothing. Refinement carried from the friend's battleground moment: the payoff should feel **earned through adversity** — it should look like it might fail before it lands.
  - The friend independently named *this exact game* as his own design ideal (Darkest Dungeon, but auto-combat, simpler decisions, faster pace) — an unprompted validation of the project's core premise from the collaborator, not just the primary maker.
  - Checked and dismissed: the shared moment reads as "obvious"/universal at the headline level ("small input, big payoff" is close to a universal reward-spike shape), but the two makers converging is evidence of **correlated taste** (shared reference games), not evidence the moment is what *everyone* wants — a competitive-mastery, pure-puzzle/control, or narrative-first player would have named a different moment and did not surface here. The moment still functions as a real filter via its **load-bearing clauses** (watch-native; "run away past what I planned" rejects mere scaling; emergent chain rejects illegible coin-flip *and* rejects a fully-solved deterministic puzzle; "looked like it might fail first" requires real stakes; "mine to have built" rejects unattributable chaos) — those clauses, not the headline, are what a mechanic must pass. The remaining risk is understood to be **execution** (can a synergy system be built deep enough to keep surprising its own author, à la Balatro) rather than moment-novelty.
- **Why:** Closes the alignment step opened by the 2026-07-18/07-19 decisions — both makers have now independently recalled and revealed, and the outcome is convergence (not the flagged divergence risk), with one genuine open knob (RNG vs. emergence) rather than a fork in the lead moment itself.
- **Replaces:** Resolves the co-founder-alignment sub-part of OQ-0 (STATE.md). Does **not** resolve OQ-0's personal/probe-validation sub-part — that remains open and becomes the next active work (fun probes, testing the RNG-triggers-legible-chains bridge hypothesis with stakes restored). Supersedes the "friend's recall still pending" status recorded in the 2026-07-19 alignment-candidate working notes.

## [2026-07-19] [game] The alignment deliverable is a single lead *moment*, not an engine or a mechanic

- **Decision:** The co-founder alignment step produces **one shared lead *moment*** — a concrete, remembered *felt beat* (a few seconds, with a shape: anticipation→payoff or dread→relief) that the game exists to deliver — **not** a "lead engine" and **not** a mechanic/feature. The three-engine lens (watching / building / gambling / character-drama) is **demoted from the thing you choose to a sorting label**: you name moments first, then tag each with an engine afterward and use the lens only to check whether the two makers' moments secretly match or secretly conflict. Process: **both makers** (not just the friend) each **independently** recall **3–5 moments** — *only moments they have actually felt in a game they played*, not moments they imagine could be fun — reveal, then **rank to one lead moment or name an explicit divergence**. Mechanics are derived *after* the moment is chosen and judged by one test: does this serve the moment?
- **Why:** Naming a pole ("mastery") or a mechanic first can **reject no feature**, so it fails to constrain design — the exact altitude that produced the flat prototype (a pile of locally-justified mechanics — hex sim, full-info, deterministic, free retry — aimed at no shared feeling). A *moment* is concrete enough to say no to features, so mechanics fall out of it instead of piling up under it. It also **exposes co-founder divergence that an engine/mechanic list hides**: two makers can agree on mechanics ("a draft, positioning, watch the fight") while secretly wanting different feelings, and converge on a compromise that is "technically fine, secretly boring." An engine is a category with the same rejection-nothing weakness as "mastery"; it survives only as a post-hoc label.
- **Replaces:** Sharpens the 2026-07-18 discovery decision: the alignment output is now a **moment**, with **engine demoted to a sorting label**, and the recall **scope broadened from the friend's homework to both makers** with an explicit 3–5-candidates / one-lead / only-felt-moments discipline. Does not reopen the 2026-07-18 "fun is unverified / building not theorizing" stance — it operationalizes it.

## [2026-07-18] [workflow] Fun is unverified — demote the "Settled" list to hypotheses; switch to discovery-by-probes + co-founder alignment

- **Decision:** The core fun was **theorized, never verified by play**; STATE's "core insight" is a hypothesis, not a finding. Therefore: (1) the entire **"Settled — do not re-litigate" list is demoted to working hypotheses**, reopenable until play earns each one back; (2) **no new do-not-re-litigate decisions** are minted until play produces a lean-in; (3) the next work is **discovery, not construction** — starting with co-founder alignment, then small disposable probes that each isolate one autobattler fun-engine (watching / building / gambling), judged only by "do I not want to stop?"; (4) because this is a two-person team, a **co-founder alignment step runs first** to surface where the two makers' visions diverge before anything is built.
- **Why:** An extensive design + a faithful prototype produced boredom — evidence that more theorizing is the wrong tool and fun is empirical. Keeping the "Settled" list binding protects an *unverified* direction, which is worse than no discipline. The reference games (Balatro/StS/ItB) were themselves found by play, and two of them contradict the settled determinism + free-same-difficulty-retry choices. Two makers with fuzzy, possibly divergent visions (friend's DD + TFT + "chaos" clips point at three different engines) risk a compromise that is "technically fine, secretly boring."
- **Replaces:** Does not delete prior entries (append-only) but **suspends the binding force** of the 2026-07-11 → 2026-07-15 "Settled" decisions (education-primary, watch-only, deterministic sim, same-difficulty retry, on-map hex placement, etc.) — they revert to hypotheses. Supersedes STATE's "prototype-spec gate is cleared, nothing blocks building" — building is now blocked pending the fun-lead decision.

---

> ## ARCHIVE — entries below predate the 2026-07-18 pivot
> Everything below this line describes the pre-pivot game design (hex-grid tactics, elevation, authored deploy zones, timed-ultimate mid-fight decisions, fog-of-war, a 5-hero-plus-bench roster). The entry immediately above suspended all of it. Kept for the historical record of *why* the pivot happened — not current, not live rationale.

## [2026-07-15] [game] OQ-6 (form) resolved: pre-fight setup is on-map placement into an authored bounded deploy zone

- **Decision:** Squad setup happens **on the battle map itself**, not on a separate screen — setup and battlefield share one view so the player places while reading the terrain they're countering. The player **drag-places** each fielded hero onto **any legal hex inside an authored, bounded deployment zone** (free placement *within* the zone, TFT-style). This rejects three alternatives at once: the current **separate-screen dropdown** setup (illegible — you pick a lane name blind to the map), **coarse row×lane slots**, and **free-place-anywhere**. The **deployment zone is the per-encounter balancing knob** — its size and shape control elevation access, whether any single setup is a dominant no-brainer, and how much placement can carry relative to the draft. Legal hexes exclude walls, the enemy side, and (by default authoring) enemy-held high ground; the zone is authored per map. Zone *size/expressiveness* is a dial tuned in the prototype, not fixed here.
- **Why:** The old separate-screen dropdown setup contradicts the game's own spine — the whole premise is *reading and countering a visible board* with positioning-as-the-solve, yet the player was setting up blind to the terrain. On-map placement fixes that directly and cheaply. **Free-within-zone over coarse row×lane** is required because the encounter model authors *specific* terrain counters — a flank gap, a chokepoint, a route onto elevation — and row×lane is too coarse to express "get an archer onto *that* hex"; the prototype's deployment slots already had to be hand-pinned to exact meaningful hexes, so the coarse abstraction was already leaking. **Bounded over free-place-anywhere** because an unbounded space is where players find author-unintended degenerate positions that trivialize the puzzle and break the 4-point authoring test, and because the zone is the single knob that also governs elevation access and the placement-vs-draft power balance. TFT is the proof the input is casual-mobile-viable and the placement decisions are conscious and attributable; the residual attribution risk of a large continuous placement space is a *zone-size* concern, not a reason to go coarse. A cheap safeguard for clean between-retry attribution (surface a ghost of the previous attempt's placement so the player's change is visible) is noted but not committed.
- **Replaces:** Resolves the **FORM** half of OQ-6 and **overturns the PROTOTYPE_PLAN.md provisional answer** ("row × lane — coarse placement, not free hex-drop"), which was an unexamined default rather than a considered decision. Narrows OQ-6 to one remaining dial: **how large/expressive the deploy zone is** — the attribution↔expression tradeoff, and whether rich placement starts to **swallow the draft** as the lever that decides fights (mastery must stay distributed, not collapse onto positioning). Interacts with the elevation decision logged alongside this one.

## [2026-07-15] [game] Elevation is intrinsically risk/reward, not pure upside

- **Decision:** High ground (and elevation generally) must grant its advantage **and a matching exposure** — a unit on high ground reaches/sees further **but also takes more incoming / is targetable from more of the map.** It is never pure upside. Concretely in the prototype sim, the existing `+range` bonus gains a symmetric downside (e.g. no cover, increased damage taken, or greater visibility to enemies); the **specific parameter values are a prototype tuning dial**, not fixed here. Consequence: **occupying high ground is a bet** (more reach for more risk), so neither starting on it nor racing to it is ever a free or dominant choice — the balance is intrinsic to the tile, independent of the map.
- **Why:** A choice is a no-brainer only when it has upside and no cost; the sim's current high-ground bonus (`+1 range`, `combat.ts`) is exactly that — pure upside — which is what would make "put the archer on the hill" a dominant, puzzle-collapsing pick. The clean fix is **not** a global "can't start on high ground" rule (a blunt ban that would be wrong on maps where starting elevated is the intended fair setup) but making elevation **self-balancing**: attach a downside that scales with the upside so it is a risk/reward decision on *every* map automatically, without the author having to remember to punish it. This directly satisfies the standing OQ-16 test — *a terrain feature must raise a question with several answers, never announce its own answer.* Because combat is watch-only, the exposure must be **legible** at placement time and in the recap ("my archer took the hill and got focused down"), which the range-ring telegraph and attribution recap already support.
- **Replaces:** Rejects the floated "players cannot start on high ground" rule. Sharpens the OQ-16 terrain-as-structure and OQ-19 anti-solution model (elevation is a counter-paired lever, not a stat). Deploy-zone authoring (from the OQ-6 form decision) remains the per-encounter control over *whether* the high ground is a start option; this decision governs *what standing there costs.*

## [2026-07-14] [game] OQ-19 resolved: encounters are authored as anti-solutions — terrain+threat counter-pairs, validated by "the deathball dies legibly"

- **Decision:** An encounter is authored by designing **anti-solutions, not solutions.** Each encounter = **one primary threat + a terrain feature the enemy exploits + a different terrain feature that lets the player counter** (terrain authored in *counter-pairs*). The set of setups that avoid every anti-solution *is* the solution space — which makes it multi-solution automatically and makes each death point at one fixable cause. Threats are composed from a small reusable **library of "threat primitives"** (AoE artillery → punishes clumping; backline assassin → punishes exposed squishies; tank wall → punishes a frontal DPS race; high-ground archers → punish ignoring elevation; kite/skirmisher → punishes a slow deathball). **Difficulty scales by the number of *simultaneously interacting* threats, never by bigger stats** — early rounds = one threat / one lesson; later rounds = two threats that make a single counter insufficient so levers must be combined. Every authored encounter must pass a **4-point authoring test**: (1) name the intended lesson in one sentence; (2) the naive deathball loses, and loses *to that named lesson*, loudly — not to a diffuse stat gap; (3) ≥2 *distinct* setups win (genuinely different levers — where you stand / who you send / how you bait — not two flavors of one); (4) a wrong setup loses *readably* (one dominant cause of death). Because the sim is deterministic (hex, no in-fight hazards), this test is runnable, not a vibe: run the deathball + candidate solves and check.
- **Why:** With annihilate contributing zero spatial pressure (OQ-15) and terrain-as-structure carrying the whole positioning burden (OQ-16), the open risk was authoring stat-checks or single-solution key-locks by accident. Designing anti-solutions instead of solutions is what *structurally guarantees* the three required properties at once — deathball fails, multiple solves exist, and the loss is attributable — which is exactly what the watch-only retry loop needs to teach cleanly. It also turns authoring into **composition** (pick primitives + a counter-paired map) rather than per-encounter invention, and the 4-point test is a concrete gate a 2-person team can actually apply. This directly discharges the "raise a question with several answers, never announce its own answer" test handed forward from OQ-16.
- **Worked example (illustrative, not locked):** "The Plaza" — enemy AoE **Mage** + 2 tanky Grunts on a map whose obvious route funnels the player through a **narrow gap into an open plaza** (the kill zone), with **side walls** offering a longer flank route. Naive deathball clumps in the plaza and dies to two telegraphed fireballs landing on the bunched squishies (healer first → cascade). Three distinct solves: **split the approach** (positioning), **flank-snipe the Mage with a fast unit** (who-you-send), **bait the AoE onto the tank** (composition). Escalation: round 2 adds a backline **Assassin** that makes split-and-snipe conflict, forcing combined levers. The 5 illustrative starter heroes used to sanity-check this (tank / melee-DPS / fast-flanker / archer / healer) and the specific map are **illustrations, not committed content** — the *method* is what's decided here.
- **Replaces:** Resolves OQ-19, the last of the 🔨 prototype-spec gate ({OQ-16, OQ-17} → OQ-19). The prototype spec is now unblocked; next step is building the minimal core-loop prototype. Consumes the "several answers, not one" test from the OQ-16 entry and the positioning-burden constraint from OQ-15.

## [2026-07-13] [game] OQ-17 resolved: discrete hex-grid simulation + continuous MOBA-style rendering (sim/skin split)

- **Decision:** Spatial resolution is a **fine hex grid at the simulation layer**, rendered as **continuous, real-time, MOBA-style motion at the presentation layer** — the two layers are deliberately decoupled. The engine reasons in discrete hex cells (range, AoE, pathing, adjacency, chokepoints); the player sees smooth interpolated movement over an arena skin, with the **grid hidden except on telegraph** (range rings, AoE footprints, aggro lines). The grid is **fine-grained** so interpolated motion reads continuous, not steppy. Chosen resolution is **hex, not square.** Both **continuous-2D-as-a-simulation-model** and **square grid** are dropped. Visual anchors: **Heroes 3** (hex/turn logic under an arena skin) and **TFT** (hex outlines fade out in combat + smooth hex-to-hex movement).
- **Why:** The player wants the MOBA look, **not** a continuous-positioning *mechanic* — and a look can be painted over a discrete sim, so there was never a real conflict; the two just live on different layers. A discrete sim is what the load-bearing constraints need: readability, authorability, determinism, and clean attribution for the watch-only retry loop. Continuous *simulation* is uniquely toxic here because combat is **watch-only** — the AI, not the player, makes every pathing choice and the player can't correct it, so fine-grained continuous space becomes an unreadable black box ("was it my setup or the pathfinder?"), which breaks attribution. Real-time interpolated rendering beats Heroes 3's turn-based snapping, so we expect to read *less* boardgamey than Heroes 3, not merely as good. **Hex over square** because hex's 6 equidistant neighbors give uniform distance and roughly **circular** ranges/AoE — directly serving the make-or-break readability constraint and the MOBA look — whereas square forces the diagonal-distance compromise (blocky diamonds or unrealistically cheap diagonals); hex also reads more organic and animates more fluidly. Accepted cost: hex is harder to author/tool (axial/cube coordinates, custom map editor), but it's a bounded, one-time, well-documented cost, small given only a *small* hand-authored map library.
- **Replaces:** the prior **"lean toward continuous 2D"** recorded under OQ-17. Resolves OQ-17 and sharpens OQ-10 (combat look). The continuous MOBA feel survives strictly as a **visual/presentation** layer, consistent with "chaos = visual-only."

## [2026-07-13] [game] OQ-16 resolved: terrain-as-structure in the prototype, hand-authored, in-fight hazards deferred

- **Decision:** **Terrain-as-structure is in the first prototype** — real authored geometry (chokepoints, thin corridors, high ground, impassable walls) that gives positioning consequence and carries the positioning burden the annihilate win condition can't (per the OQ-15 constraint). Terrain is **hand-authored**, drawn from a **small library of maps** — **not procedural.** **"Variance" here means a different authored map per round** (a new puzzle each round), **not** in-fight random hazards. **In-fight random hazards (the OQ-8 sense of terrain-as-variance) stay deferred/parked** and are not mixed into the prototype. Standing design test for terrain features: a terrain feature must **raise a question with several answers, never announce its own answer** — a chokepoint that only rewards AoE is a single-solution stat-check, not a puzzle.
- **Why:** With annihilate contributing zero spatial pressure, terrain must supply it, and *structural* geometry (not random hazards) is what creates readable, authorable positioning consequence. Hand-authored over procedural because the Into the Breach model (our #1 ref) hand-authors precisely because reliably generating *fair, multi-solution* puzzles procedurally is an unsolved hard problem; a small authored library also keeps difficulty controllable for the same-difficulty retry loop. Hazards are deferred because dropping random in-fight events on top of structure would **muddy attribution** (was it my squad change or the random hazard?) and add build cost — they're a good *later* injector, not a prototype ingredient. The "different map per round" reading is what keeps each round a fresh puzzle without touching within-round determinism (retries stay same-difficulty because the map is fixed across retries and varies only between rounds).
- **Replaces:** Resolves OQ-16 and keeps it distinct from OQ-8 (terrain-as-variance/hazards, still deferred). Carries forward the OQ-15 constraint and hands the "several answers, not one" test into OQ-19 (puzzle authoring).

## [2026-07-13] [game] OQ-15 resolved: annihilate is the prototype win condition; alternate objectives deferred as a per-encounter variety lever

- **Decision:** The fight's win condition for the prototype is **annihilate** — wipe the enemy squad. The other three candidates (**rout-the-commander, breakthrough-to-the-edge, hold-or-survive**) are **not dropped**; they are **deferred as a per-encounter variety/content lever** to add later. A standing constraint follows from this choice: because annihilate is the most stat-dominant objective and contributes **zero** spatial pressure of its own, **terrain (OQ-16) and encounter authoring (OQ-19) now own 100% of the positioning burden** — they must be what makes the naive deathball fail and multiple solves exist.
- **Why:** The objective type is not where strategic depth lives — Slay the Spire (a 🥇 reference) is pure-annihilate and deeply strategic; the depth is in the composition puzzle, not the goal. Annihilate is the *honest* prototype baseline precisely because it injects no free positional structure: an objective like rout-the-commander can paper over weak encounter design by handing you an artificial spatial goal, whereas annihilate forces terrain + authoring to carry the puzzle — testing the hardest thing first. Deferring the other three costs almost nothing in reachable design space: they return later as encounter-type variety ("this one is breakthrough, the boss is rout-the-commander"), which is *content*, not *depth*.
- **Replaces:** Resolves OQ-15 (previously "never actually decided"). Feeds a hard constraint into the still-open OQ-16 and OQ-19.

## [2026-07-11] [game] Primary prototype loop = watch-only combat + retry-and-tune; mid-fight decision demoted to a secondary experiment

- **Decision:** The first prototype's core loop is **watch-only combat + a retry-and-tune learn loop**: the player sets up a squad, watches a readable fight resolve autonomously, and if it fails, **diagnoses why, adjusts the squad, and retries.** The **mid-fight tactical decision is demoted from a hard constraint to a parked secondary experiment** — revisited only if the retry-and-tune loop proves too thin. **Substitution is dropped** as the committed mid-fight form.
- **Why:** Retry-and-tune is the tightest expression of the education hook — watch → diagnose → change one thing → retest, with feedback in seconds instead of a whole round. It answers the old worry that PvE setup-only is too thin (it is *many* setup iterations with instant feedback, not one shot). Substitution lost its meaning once fog-of-war was dropped, and whether combat *develops* emergently enough to make any mid-fight reaction worthwhile is a prototype question, not a whiteboard one — so mid-fight is parked, not killed.
- **Replaces:** [2026-07-11] "Mid-fight decision retained — but it is NOT the timed ultimate," which made a mid-fight decision a **hard constraint**. Mid-fight is no longer a hard constraint; it is a secondary experiment. Distributed mastery still holds, but mastery now spans **draft + pre-fight setup + between-attempt tuning** rather than an in-fight call.

## [2026-07-11] [game] Retry loop rationed by a limited number of attempts; unit attrition deferred

- **Decision:** The retry-and-tune loop is rationed by a **limited number of attempts** at a round, chosen so that **each retry is the same difficulty** (constant-difficulty retries → the loop teaches cleanly and outcomes stay attributable to the player's change). **Unit attrition** (units wearing out / being lost across the run) is **deferred to a later, separate mechanic**, added only after the core loop is proven fun.
- **Why:** Attrition-per-attempt curves experimentation backwards (abundant when content is easy, scarce when it's hard), risks a death spiral for the very player trying to learn, and muddies attribution by changing roster strength between tries. A flat attempt budget keeps difficulty constant across retries, so the player can isolate *their* change as the variable. Attrition is a good *second* economy (buy/upgrade trade-offs, stories-from-failure) but must not sabotage the core learn loop, so it comes later and separate.
- **Replaces:** Narrows the open "how is the retry loop rationed?" question. Leaves open whether the attempt budget is **per-round or per-run**.

## [2026-07-11] [game] OQ-11 resolved: roster model — unlock widens the pool, every run starts from a default starter, power is built in-run

- **Decision:** This is a **roguelike, not a collection RPG.** Every run **starts from a fixed default starter squad**; all hero power is **built inside the run** via the draft. The unlocked hero **pool is unlimited** and grows via **run-completion rewards and buying** — but unlocking/buying only **widens the variety of heroes that can appear**, it never hands over pre-leveled power. Before a run, the player **brings a limited subset** of the unlocked pool as this run's draftable heroes (a strategic pre-run choice).
- **Why:** Keeps power inside the run, so mastery stays in *play*, not in an out-of-run wallet — avoiding the Heroes Charge trap where all mastery leaks into the collection/gear meta. Unlocking-as-variety is exactly the education refill bill (more combinatorial offers) without turning the game into a gacha.
- **Replaces:** OQ-11's open "where do new heroes come from / is this a collection game" framing. Leaves open **how tight the pre-run curation is** (the "adapt to what's offered" vs "pre-plan a build" dial) and the exact default-starter composition.

## [2026-07-11] [game] OQ-11 resolved: per-hero persistence (build-up welds to the individual)

- **Decision:** Within a run, run-long build-up **attaches to the individual hero**, not to the fielded slot. A benched hero **keeps everything they earned** and returns to the field **fully built**. (Everything resets to the default starter at the start of each new run.)
- **Why:** Makes rotating heroes cheap and keeps the bench meaningful — a hero you invested in is still worth what you put in when you bring them back. Aligns with "the 5 are individual characters": investment sticks to a person.
- **Replaces:** OQ-11's open "per-hero persistence vs. lost-on-bench" sub-question.

## [2026-07-11] [game] OQ-12 resolved (info model): fog-of-war dropped; opponent squads are readable puzzles with multiple solutions

- **Decision:** The player **always sees the opponent squad** — no hidden-information / fog-of-war. Enemy squads are designed as **readable puzzles with multiple valid solutions**, and building a counter should reward **creativity** (multiple viable ways to crack each encounter). The skill is **reading and countering a visible board**, not guessing a hidden one. This is the Into the Breach model.
- **Why:** "Guess the hidden enemy and bet" is a *suspense* mechanic (demoted to secondary) and, in PvE, evaporates on replay once the authored encounter is learned — and losing to hidden information isn't attributable to a player decision, which breaks the primary education/attributability hook. A visible, multi-solution puzzle keeps outcomes attributable and refills via combinatorial depth.
- **Replaces:** The fog-of-war / "guess and bet on the opponent's strategy" idea floated under OQ-12. Confirms education-primary (OQ-5) rather than reopening it.

## [2026-07-11] [game] OQ-1 resolved: squad vs. squad on contained terrain

- **Decision:** The 5 are an **attacking squad that meets an enemy squad** on a contained battlefield — two squads meet in the middle of a terrain, no long march. Medieval-war framing: frontline tanks, backline ranged, mobile flankers striking from the side. *Not* a defended point holding off waves (no "hold the throne").
- **Why:** Resolves the foundational spatial question. A contained meeting-on-terrain keeps the fight watchable (no march) and gives positioning/role structure (front/back/flank) something to bite on, while leaving room for terrain-as-variance.
- **Replaces:** OQ-1's open defense-vs-offense framing (the "9 Kings hold-the-throne" option is dropped).

## [2026-07-11] [game] OQ-2 resolved: run-long build-up = draft offers feeding the fielded 5 + the bench

- **Decision:** The run-long build-up is a **9 Kings-style draft** — one simple choice per round, deep outcome. It feeds **both** the fielded 5 **and** the bench (recruit new heroes / upgrade existing ones). It is *one* choice per round, not three parallel systems.
- **Why:** Keeps the simple-input / deep-output draft rhythm as the roguelike variety engine, now reconciled with the bench accepted on 2026-07-11: the draft is where both fielded and benched heroes get built up. Adapt to what's offered, not execute a pre-planned build.
- **Replaces:** OQ-2's open framing (upgrade-5 vs. non-hero elements vs. recruit-from-bench). Narrows it to draft-offers feeding heroes (fielded + bench); leaves bench *scope* (size, source, build-up attachment) as the open follow-on question.

## [2026-07-11] [game] Mid-fight decision retained — but it is NOT the timed ultimate

- **Decision:** A mid-fight decision layer is a **hard constraint** (PvE without PvP makes pre-fight setup alone too thin to carry depth). It is **not** ultimate-timing — that reflex-timing model is dropped. It is a small number of **rationed / condition-gated**, low-attention tactical calls. Candidate forms (not yet narrowed): re-instruct team strategy/stance, mid-fight items/consumables, terrain alteration, and FM-style substitutions. A **bench is accepted as in-scope**, so substitutions is a live candidate.
- **Why:** Setup-only depth works in TFT / Super Auto Pets *only because they're (async) PvP* — the opponent keeps setup unsolved. In single-player PvE, all three reference games (Into the Breach, Slay the Spire, Balatro) put real decisions *inside* combat; removing ours makes the game more passive than its models. Rationing/gating keeps the attention cost that killed ult-timing from returning.
- **Replaces:** [2026-07-04] "Mid-fight form = the Timed Ultimate." Leaves [2026-07-04] "Mastery is distributed" **valid** — mastery again spans draft + setup + mid-fight; only the mid-fight *form* changed. **Opens a new question:** accepting a bench reopens roster/bench scope (bench size, where bench heroes come from, how run-long build-up attaches to benched vs. fielded heroes).

## [2026-07-11] [game] Combat must be readable; "chaos" is visual-only

- **Decision:** Combat must be **readable** — education (the core watch-hook) requires the player to trace what happened. "Chaotic/destructive" is redefined to mean **visual liveliness only**: free movement, multiple terrains, varied skills and unit types — *not* outcome-unpredictability, *not* illegibility. Light RNG stays wanted, but capped at the point where it never makes the fight unreadable.
- **Why:** You can't learn a transferable lesson from an illegible swirl or a coin-flip. Readability is a precondition of the education loop.
- **Replaces:** [2026-07-04] "Dropped: clean, readable, MOBA-style combat" (which said combat should be chaotic/destructive and *not* readable). Readability is now required; only the visual surface stays lively.

## [2026-07-11] [game] OQ-5 resolved: education-primary, PvE — not suspense/PvP

- **Decision:** The primary reason to watch a fight is **education** — the player reads what happens and applies the lesson to the next setup. The game is **single-player PvE**. **Suspense** ("will I win?") is demoted to a *secondary* effect (early-run, before content is learned; and execution-level, "can I pull the solve off under this random draw"), not the core hook. Primary references become **Into the Breach, Slay the Spire, Balatro**.
- **Why:** PvE + education is a proven, small-team-shippable path (ItB, StS, Balatro — none PvP; Balatro was one dev). PvE + suspense is structurally hard: authored content stops surprising once learned, so *durable* suspense needs an adaptive opponent (PvP/async — every setup-and-watch suspense autobattler, e.g. Super Auto Pets / Mechabellum, is async-PvP for exactly this reason). Education's refill bill is *content*, not an opponent: combinatorial depth (synergy × enemy × terrain) + difficulty tiers that force re-solving. This also matches the "watch to learn for next setup" instinct held from the start.
- **Replaces:** OQ-5's open "FM-style spectacle vs. 9 Kings-style solver" framing, and the implicit assumption that spectacle/suspense is the primary watch-hook. Sets aside the async-PvP autobattler cluster (Super Auto Pets, Mechabellum, Backpack Battles, The Bazaar) as PvP-dependent; async ghosts remain an optional *later* bolt-on, never the foundation.

## [2026-07-04] [game] Mastery is distributed, not concentrated in the ultimate

- **Decision:** Player mastery spans the whole run — run-long build-up (the draft) + pre-fight setup + mid-fight ultimate timing. The ultimate is one lever among several.
- **Why:** If all mastery rode on the ultimate, the rest of the loop would be passive. Distributing it keeps every phase meaningful.
- **Replaces:** the earlier implicit assumption that the ultimate carried the whole mastery load.

## [2026-07-04] [game] Mid-fight form = the Timed Ultimate

- **Decision:** Each character has an ultimate that charges as they fight; the player's mid-fight decision is *when to fire it*. One simple tap; the "should I have waited?" tension is the mastery lever, chain reactions supply the chaos.
- **Why:** Satisfies "simple input, deep decision." Heroes Charge / Dota Legends proves a charged manual-cast ultimate is readable and casual-viable.
- **Replaces:** the open question of what the mid-fight control actually is. Note the cautionary half of the Heroes Charge lesson: its ult timing was so shallow it was auto-castable, so all mastery lived in the collection/gear meta. Our ultimate must have a trade-off that makes "fire the instant it's ready" sometimes wrong (see open question in STATE).

## [2026-07-04] [game] The 5 are individual characters, not anonymous groups/archetypes

- **Decision:** The unit of play is an individual character.
- **Why:** The ultimate-charging mechanic sticks to a *character*, so the unit must be an individual. Individuals also keep the Darkest Dungeon morale/rally drama available — a group can't have a personal breakdown you remember as a story.
- **Replaces:** the earlier open framing of squads-as-groups/archetypes.

## [2026-07-04] [game] Core insight reframed: fun = the tension between mastery and chaos

- **Decision:** The core fun is the balance between mastery (decisions visibly shape outcomes) and chaos (surprise, spectacle, replayability). An engaging outcome is both *surprising AND attributable*.
- **Why:** Randomness alone isn't fun (a coin flip is max variance, zero fun); solved mastery is stale. The fun lives in the balance — pure chaos is a slot machine, pure mastery is a solved puzzle.
- **Replaces:** the earlier framing that leaned on chaos/randomness as the primary fun source.

## [2026-07-04] [game] The "5 seconds to understand" rule is ad-creative-only, not a gameplay rule

- **Decision:** The 5-second-comprehension metric applies to whether a video *ad* reads in 5 seconds — not to the core gameplay loop.
- **Why:** Applied to gameplay it wrongly caps decision depth. Inputs stay simple, but the decision *behind* an input should out-complex the input.
- **Replaces:** the old use of "5 seconds to understand a screen" as a core-loop design constraint (now deprecated as a gameplay rule).

## [2026-07-04] [game] Dropped: clean, readable, MOBA-style combat

- **Decision:** Combat should feel chaotic and destructive, not organized.
- **Why:** Watching the fight is half the fun; a clean MOBA readout undercuts the spectacle.
- **Replaces:** earlier preference for MOBA-style legible combat.

## [2026-07-04] [game] Dropped: top-down view as a core experience

- **Decision:** Top-down is still aesthetically preferred but not a hill to die on.
- **Why:** It's a look, not a load-bearing design choice.
- **Replaces:** top-down-as-core-experience.

## [2026-07-04] [game] Dropped: scaling player actions for depth

- **Decision:** Depth comes from making the *few* actions (pre-fight and mid-fight) impactful — not from adding more actions.
- **Why:** More actions = more cognitive load = bad for casual mobile.
- **Replaces:** the earlier "scale actions for depth" direction.

## [2026-07-04] [game] Dropped: TFT as a primary reference (synergy is KEPT)

- **Decision:** TFT is no longer a primary reference (economy game, shared shop, trait synergies; too complex for the target audience, different fun source).
- **Why:** The fun we're chasing (watchable, attributable chaos) differs from TFT's economy/optimization fun.
- **Replaces:** TFT-as-primary-reference. **Important scope note:** this drops only the *TFT framing*. Synergy between characters/items is explicitly still wanted (see STATE) — it was never deprecated.

## [2026-07-04] [workflow] STRATEGY.md deprecated pending rewrite

- **Decision:** `STRATEGY.md` is deprecated and will be rewritten from scratch later when needed. Do not treat it as current.
- **Why:** Superseded by the current design direction; keeping it as-is avoids conflicting sources of truth.
- **Replaces:** STRATEGY.md's status as an active document.

---

> **Backfill note:** all entries above are dated 2026-07-04 (the last working session before this log existed). They were migrated from the previous `CONTEXT.md` (rev 5) when it was split into STATE.md + DECISIONS.md on 2026-07-05. Exact original dates for each individual decision are not recorded; 2026-07-04 is used as the best-known timestamp.
