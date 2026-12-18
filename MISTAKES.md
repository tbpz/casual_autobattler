# Mistake Log — Casual Roguelike Autobattler

> **What this file is:** a record of times I (Claude) stated something and had to reverse it —
> because Tu pushed back, asked a question that exposed it, or I caught it myself.
> **Rules:** append-only, same as `DECISIONS.md` — never edit or delete an existing entry, only add
> new ones. Newest at the top.
> **Why it exists:** once there are enough entries, Tu will look for a pattern in the `Tag` field
> and decide what to fix systematically. How that fix happens isn't decided yet — this file only
> collects the raw material.
> **Time:** a bare date plus a same-day sequence number (`2026-09-20 #1`), not a clock time — there
> is no reliable access to time-of-day mid-session, and a fabricated one would be worse than this.
> **Logging:** I add an entry myself, without being asked, the moment a mistake happens — see
> `CLAUDE.md`'s "When I make a mistake" section for the standing rule.
>
> Entry format: `### [date #N] Title` → **Said** / **Actually** / **Caught by** / **Why** / **Tag**.

---

### [2026-12-18 #4] Passed on a research agent's quote before spot-checking it

- **Said:** Diablo 2 had "no definitive design document" (in a progress note to Tu and in entry #3).
- **Actually:** the cited Shacknews page has no such line from Brevik; it says, in the article's own
  narration, "There was no concrete plan, only a vision: Like Diablo, but bigger and better."
- **Caught by:** my own spot-check of the agents' links, run after I had already relayed the quote.
- **Why:** I relayed agent findings to Tu as they arrived, before the verification step in my own plan.
- **Tag:** stated as fact without checking

---

### [2026-12-18 #3] Told Tu his masterpieces all started from "a picture of the whole", from memory

- **Said:** "None of them came from polishing small sketches until a whole game showed up"; Zelda's
  seed was "go to any place you can see", settled before anything was built, and its 2D sketch
  "tested one piece of a whole they could already picture".
- **Actually:** sourced research on all seven: only Pokemon (and loosely Hollow Knight) began from
  a held feeling. Zelda began from a principle ("re-examine what is taken for granted") plus physics;
  the slogan is not in any primary source, the 2D prototype was 3D underneath, shrines came midway,
  and staff playthroughs fixed a world that first bored testers. Diablo 2 had "no definitive design
  document"; Warcraft 3's first vision failed and was pulled back.
- **Caught by:** myself, when Tu asked for the same answer checked against sources.
- **Why:** I bent remembered stories to fit a neat conclusion that agreed with Tu's feeling, and
  presented it as history.
- **Tag:** stated as fact without checking

---

### [2026-12-18 #2] Said Mew was added to Pokemon "in secret", from memory

- **Said:** in the from-memory answer on how Tu's masterpieces were made, "Mew was added in secret at
  the very end" by Shigeki Morimoto.
- **Actually:** Morimoto calls it "a prank that everyone right up to Tajiri-san was in on" (Iwata Asks,
  Pokemon); it was hidden from players, not from the team. The ~300 freed bytes part holds.
- **Caught by:** myself, when Tu asked for the same story checked against sources and the research
  came back.
- **Why:** I told a well-known story the way it is usually retold, and only marked the whole answer
  "from memory" instead of checking the parts I was building an argument on.
- **Tag:** stated as fact without checking

---

### [2026-12-18 #1] Logged that a failed bet "gets two more tries"

- **Said:** in DECISIONS, the first bet "is played once and does not pass; it gets two more tries".
- **Actually:** a bet is played once and dropped when it fails a fair test; "3 played tries" belongs to
  tuning targets (`CLAUDE.md`, "Keeping BETS.html current"). The plan also said "add a Tries line to
  the first bet's fold", which only tuning targets carry.
- **Caught by:** myself, re-reading the BETS rules before editing `BETS.html`.
- **Why:** I mixed up the bet rule with the tuning-target rule and wrote it into an append-only log.
- **Tag:** stated as fact without checking

---

### [2026-12-17 #3] Offered three causes of "not good enough" without naming the gap first, one resting on an unchecked claim

- **Said:** three causes (look and sound, no reason to explore, no danger on the way), including
  "the sketches are plain shapes with no music".
- **Actually:** "no music" is true (no audio in `sketches/`), but map 1 was redrawn on 2026-11-17 so
  things look like what they are; "plain shapes" was not checked. Causes 2 and 3 rest on one trailer
  reaction and my own knowledge of the games, not on Tu's words. And the gap itself was never named:
  what Tu expected to feel, what he felt, at which moment (`CLAUDE.md`, "When Tu says something feels
  wrong", step 1).
- **Caught by:** Tu ("What evidence makes you come up quickly with these 3 assumptions?").
- **Why:** I jumped to step 2 of the feels-wrong protocol and filled the slots with the strongest-
  sounding guesses instead of first asking what "not good enough" felt like.
- **Tag:** guessed instead of asking

---

### [2026-12-17 #2] Proposed collecting masterpiece moments as new, when it was done on 2026-11-03 and 2026-11-07

- **Said:** the next step is to collect real moments from Tu's masterpieces, and explained why it
  would show what the sketches are missing.
- **Actually:** that was already done: why he stays and stops in each masterpiece (DECISIONS
  2026-11-03, which gave map discovery) and his two Zelda weather moments (DECISIONS 2026-11-07).
  The sketches were built from those answers.
- **Caught by:** Tu ("I think we had done it before. It's when we found out I'm interest in map
  discovering").
- **Why:** I trusted STATE's "not started" row and Next up list instead of grepping DECISIONS for
  earlier moment rounds before recommending one.
- **Tag:** answered without checking the log

---

### [2026-12-17 #1] Proposed a "like this game, but with…" line by blending his three separate pulls

- **Said:** "A Ghibli-feeling adventure where you solve puzzles and fight in the same world, with
  fights that run themselves like an autobattler", and a "question theory" that all three pulls were
  open questions.
- **Actually:** each pull was about one game on its own. Ghibli to Tu means peaceful, beautiful art
  and music, not adventure. Puzzle plus fight is natural in any game, so it adds no excitement. He is
  not into autobattlers; he only wonders if that idea beats turn-based in a Pokemon-like game. The
  question theory was too broad: which kind of question matters is the real thing to find out.
- **Caught by:** Tu ("It's like a random mix of everything I said I'm interested too... cringe and
  nonsense").
- **Why:** I joined his three answers into one sentence to look like progress, and swapped his
  words for mine (adventure, forceful pairing, autobattler as a taste) instead of keeping each pull
  separate. This repeats MISTAKES 2026-11-17 #2: a line he has to imagine, built from my guess.
- **Tag:** misread Tu's answer

---

### [2026-12-16 #2] Said a game's mood must be its own; lonely moods came long before HK

- **Said:** in the corrected answer, "the world and its mood" are what must be a game's own.
- **Actually:** a mood is a kind of thing, like a mechanic, and kinds are all borrowed: Metroid,
  Ico, Shadow of the Colossus and Dark Souls were lonely before HK. Only the concrete things (these
  places, these creatures, this art) are a game's own.
- **Caught by:** Tu ("even the mood is not really something unique, isn't it?").
- **Why:** same as #1: I moved the "unique" label to the next layer down instead of asking whether
  any named kind of thing can be unique.
- **Tag:** stated as fact without checking

---

### [2026-12-16 #1] Said each masterpiece has one signature idea no earlier game had

- **Said:** every masterpiece on Tu's list has "one signature idea" that "gives a feeling the older
  games didn't", e.g. Hollow Knight's "lost until you find the mapmaker".
- **Actually:** almost every one of those ideas existed before: maps found per area in Zelda (1986)
  and Super Metroid's map rooms, no map at all in Metroid and Dark Souls, monster recruiting in
  Dragon Quest V and Megami Tensei, world-runs-on-rules in immersive sims. What is new is the
  combination aimed at one feeling, the execution, and the world, not a never-seen mechanic.
- **Caught by:** Tu ("is it really before HK no one make any game that use its signature?").
- **Why:** I fitted the examples to a neat three-layer framework instead of checking each claimed
  signature against earlier games.
- **Tag:** stated as fact without checking

---

### [2026-11-17 #2] Wrote the three masterpiece guesses as text, when Tu judges by seeing

- **Said:** three half-page stories of a "first evening" would give Tu a picture of his whole masterpiece.
- **Actually:** none of them made him want to play; he could not even picture them ("I have a hard time even
  imagine the game you are describing").
- **Caught by:** Tu's answer after reading.
- **Why:** memory and CLAUDE.md already say ideas that need a paragraph get rejected and that what he can't
  picture should be drawn. I wrote paragraphs anyway. The guesses were also my inventions, not built from
  anything he reacted to.
- **Tag:** ignored a known preference

---

### [2026-11-17 #1] Handed Tu the reworked map 1 where the things to use didn't look like what they are

- **Said:** the reworked map 1 was checked (by script and in a browser) and ready to play.
- **Actually:** the brambles, the seed, the pulled-up bridge and the rope post were coloured squares
  Tu could not name, even after finishing. A tree chewed down showed up as logs with no fall. He
  solved each puzzle by ruling things out, so no smart moment came.
- **Caught by:** Tu's answers after playing ("I can't even guess what they are after I complete the
  game").
- **Why:** the check proved every puzzle can be solved, and the browser check only proved the page
  draws. Neither asked "would Tu know what this is just by looking?" — the same gap as both map 8
  entries.
- **Tag:** checked the rules, not what the screen shows

---

### [2026-11-10 #1] Said the reworked map 1's check would take a few minutes; it could never finish

- **Said:** the map check "takes a few minutes" and would let me know when it was done.
- **Actually:** after I added seeds, trees that grow back and logs that burn, the check had to try
  so many orders of doing things that it barely got past its first few hundred worlds. It was also
  slow on each world, because it rebuilt its copy of the map thousands of times per world.
- **Caught by:** Tu ("why the map check take so long?").
- **Why:** I changed the rules without thinking about how many more worlds the check would have to
  try, and I didn't time a short run before saying how long it would take.
- **Tag:** claimed before measuring

---

### [2026-11-07 #2] Handed Tu map 8 where the ram broke the height rule everything else follows

- **Said:** map 8 was ready to play and fair (the check passed, every rule is the same for everyone).
- **Actually:** the ram checked "is Tu on the next square?" before it checked height, so it ran off
  a cliff or down to the beach and butted Tu on a lifted plank or on the meadow. A lifted plank and
  the bobbing crate also did not look "up" like the hill, and the wreck did not look like wood.
- **Caught by:** Tu ("why does the goat get to go there ... the height layer design is very
  confusing ... it was unfair to me").
- **Why:** the check never tried the ram across a height change, and I did not read the map as a
  player who has to guess each rule from the screen.
- **Tag:** checked the rules, not what the screen shows

---

### [2026-11-07 #1] Handed Tu map 8 with four creatures that had no picture

- **Said:** map 8 was ready to play (the check passed).
- **Actually:** Glider, Pebblet, Mossling and Shellbug had drawings named with map 7's letters, but
  map 8 gave them new letters, so they drew as nothing: no icon on the map, none on the card.
- **Caught by:** Tu ("I just went to an empty space ... and suddenly picked up the creature and it
  has no image at all").
- **Why:** the check only ran the rules, never whether each creature had a drawing, and I did not
  look at the page before handing it over.
- **Tag:** checked the rules, not what the screen shows

---

### [2026-11-04 #6] Showed Tu the dam answer before he played map 7

- **Said:** map 7's three rare finds would test ideas Tu didn't have before.
- **Actually:** the map 7 looks page played a boulder rolling into a stream and stopping it, on a
  loop, and I had spelled out map 6's dam route in chat. Tu: "I knew that before."
- **Caught by:** Tu's answers after playing.
- **Why:** I drew the look options with the same scene the puzzle uses, and did not check what a
  drawing or an explanation gives away.
- **Tag:** spoiled the test

---

### [2026-11-04 #5] Blamed speed and fog for the unseen dam in map 6; it was a drawing bug

- **Said:** in map 6 the boulder "shot off so fast, into fog" that Tu never saw it dam the river.
- **Actually:** the spin effect on a moving boulder overrode where it was drawn, so mid-roll it sat
  in the map's top-left corner, out of view. Map 6 and the first map 7 build both had it.
- **Caught by:** Tu ("it constantly quickly disappear for some millisecond and re render").
- **Why:** I explained what Tu saw from the rules (speed, fog) without checking the motion on
  screen; my browser check only took screenshots before and after a push.
- **Tag:** checked still frames, not motion

---

### [2026-11-04 #4] Called map 6 a fair test while Gemgrub needed a slant glide nothing taught

- **Said:** map 6 was ready to test the idea bet: checked by script and in a browser, every rare
  find needing one idea with a move Tu holds.
- **Actually:** Gemgrub can only be reached by gliding at a slant, and nothing before it ever needs
  or shows a slant move. Tu: "a trick I could never have guessed."
- **Caught by:** Tu, after playing it.
- **Why:** the check script proves a find can be reached, not that Tu could think of the way. I
  checked the map, not what the game had taught him by then.
- **Tag:** checked reachable, not guessable

---

### [2026-11-04 #3] Planned that a glide lands on the first spot you can stand on

- **Said:** the approved stick-controls plan said a glide lands "on the first spot you can stand on".
- **Actually:** off the lone rock, the first spot at a slant is plain grass right beside it, so the
  glide could never reach Gemgrub's clearing. A glide now lands on the last spot it can reach.
- **Caught by:** me, when `check-map6.js` said Gemgrub could never be found.
- **Why:** I pictured the plateau edge, where trees come first, and did not trace the lone rock's
  squares before writing the rule.
- **Tag:** didn't check against the map

---

### [2026-11-04 #2] Said the map bet's first two questions are "always yes" for Tu

- **Said:** "If questions 1 and 2 are always yes for you, they can't tell us anything."
- **Actually:** Tu only said he finishes what he can. "Always" was my guess; he quits fun-only games
  and stops when nothing new is left. The one thing shown is narrower: map 1 got yes on both while
  Tu called it too plain to count, so the questions did not separate a plain map from a good one.
- **Caught by:** Tu ("wait, why do you think that?").
- **Why:** I turned one line about his habit into a rule about every game.
- **Tag:** guessed instead of asking

---

### [2026-11-04 #1] Read Tu's answers to the three "why plain" checks as answers to the bet's pass questions

- **Said:** After map sketch 1, Tu "said no to both pass questions" (my reply, then the DECISIONS
  entry "Map sketch 1 was too plain to test the map bet").
- **Actually:** One message asked two sets of three questions: the bet's pass questions and one
  check per possible reason it felt plain. Tu's "1. No… 2. No. 3. I don't care much about creature"
  line up with the three checks (Shellbug, anything unexpected, caring about creatures), not the
  pass questions. Tu says the first two pass questions were yes from round 1, since he finishes
  whatever he can.
- **Caught by:** Tu ("I think 1 and 2 are already yes from the first round"), then the chat log.
- **Why:** I packed two numbered question sets into one message and matched his numbered reply to
  the wrong set without checking.
- **Tag:** misread Tu's answer

---

### [2026-11-03 #2] Explained Tu's favourite games with a pattern he had not given

- **Said:** What Tu's masterpieces share is that he grows, not a number; and each is art because
  one idea runs through every part.
- **Actually:** In Tu's own account, Diablo 2 held him through a character getting stronger and
  Hades through unlocking builds, and in six of seven he stopped when nothing new was left to find:
  map, Pokedex slots, builds. Only Dota 2 was about his own skill.
- **Caught by:** Tu ("I don't really agree with your analysis"), with his reasons game by game.
- **Why:** I wrote my own reading of famous games instead of asking what kept him in each one.
- **Tag:** guessed instead of asking

### [2026-11-03 #1] Told Tu to build sketches around the fight moment the prototype already proved

- **Said:** Hold the lead moment fixed ("set up my squad, press play, it pays off bigger than I
  expected") and make each tiny sketch aim at that feeling.
- **Actually:** The prototype already delivers that moment, and it did not bring Tu back the next
  evening. The moment answers why a sitting is fun, not why he returns; the sketches should each try
  a different reason to come back, which STATE's Next up #1 already names as the open question.
- **Caught by:** Tu ("Is this actually the prototype I've been building… not enough to play again
  tomorrow night").
- **Why:** I picked the anchor from STATE's "What we're betting on" quote without weighing it
  against the objective and the verified Coming back lines, which say the moment was never the gap.
- **Tag:** answered without checking the log

### [2026-11-02 #4] Proposed a bet worded like the one dropped the same day

- **Said:** Proposed the new bet "The game is played in runs that start fresh".
- **Actually:** "Every run starts fresh" was bet 2, dropped that day for "lasting progress between
  runs pulls Tu back". The bet went in as "runs, each with a clear start and end" instead.
- **Caught by:** me, while reading `DECISIONS.md` before logging.
- **Why:** I wrote the suggestion from BETS.html alone, without checking recent DECISIONS entries
  for the same words.
- **Tag:** answered without checking the log

- **Said:** Four note lines in `BETS.html`: "the prototype is no longer built on…", "Dropped: every run
  starts fresh…", "Moved down: …" in the watch-the-fight fold, and "All three rest on the prototype…"
  under the tuning targets.
- **Actually:** The file is one line each, no explanation. Reasons, moves and drops live in
  `DECISIONS.md`; what a dropped bet taught goes into the verified list as a line with a proof link.
- **Caught by:** Tu ("I remembered I said no redundant explaination").
- **Why:** I treated each decision as needing a visible trace in `BETS.html`, and copied the note
  style older folds already had instead of the one-line rule.
- **Tag:** broke a standing file rule

### [2026-11-02 #2] Said adding a bet that clashes with a verified line means overturning that line

- **Said:** Bets 4 (less to keep in my head) and 5 (a good run ends absurdly strong) clash with
  verified lines, so adding either means changing the bet or overturning the line.
- **Actually:** Adding a bet only means we test it. The verified line is in question only if the bet
  passes; until then both stand. So the folds carry a note naming the line Tu decides on at a pass.
- **Caught by:** me, while planning the BETS.html update.
- **Why:** I read the DECISION protocol's "a decision that breaks a verified bet" as covering a bet
  that would only break one if it won its test.
- **Tag:** overstated a conflict

### [2026-11-02 #1] Read the top test as being about outside players, and suggested "comes back right after" could be a bet again

- **Said:** The top test is honest because outside players say they like a game to be polite; its
  "starts another" should allow for a stranger's short gap; and "a player starts another run right
  after one ends" could move to the bets list, since a once-a-day game wants the opposite.
- **Actually:** STATE already says Tu is the only judge for now, so the test is about Tu. And Tu had
  already called "comes back right after" a must-hit goal, not a bet, on 2026-10-28 (entry below).
  Tu: the top line is the objective, and a bet is a choice of what the game is about.
- **Caught by:** Tu.
- **Why:** I read the line's wording ("someone not on the team") over STATE's "Tu is the only
  judge", and did not check MISTAKES.md for a call Tu had already reversed.
- **Tag:** re-proposed a call Tu had already reversed

### [2026-10-28 #2] Sorted bets from tuning by what a "no" would cause; Tu reversed all four calls

- **Said:** A line is a bet if a "no" would make us drop or redirect something. On that test I
  called "comes back right after" and "run 20 shows something new" bets, and "a new player wins
  about 1 in 4" and "a run fits a short sitting" tuning, since each is a number.
- **Actually:** A "no" on a goal every good game must hit changes how we reach it, never the goal.
  And a number can hide a stance a good game could take the other way: let new players lose, or
  build for a long evening. Tu's test: a bet is a choice a good game could make the other way.
- **Caught by:** Tu, who answered the opposite on all four and asked for my reasoning.
- **Why:** I judged by the consequence of a fail, and read the number instead of the choice behind it.
- **Tag:** judged a line by its consequence instead of by whether a good game could choose otherwise

### [2026-10-28 #1] Sorted the whole unverified bets list after reading only 6 of its 11 lines

- **Said:** I gave a bet-or-tuning table for "the current unverified list" and a work order from
  it. Tu agreed to it.
- **Actually:** BETS.html has 11 unverified lines; the tag-stripped dump I read was cut at 120
  lines, so the table missed the last five, including four that needed sorting.
- **Caught by:** Myself, when reading the full file to make the edit.
- **Why:** I treated a truncated read as the whole file and did not count the folds.
- **Tag:** claimed a whole list from a truncated read

### [2026-10-23 #3] Proposed moving the archive line at each pivot, but replaced entries are scattered through the log

- **Said:** When Tu asked about DECISIONS.md length, I suggested putting a new archive line in place
  when something big is dropped (like the merge heroes), so the replaced era sits below it.
- **Actually:** An archive line only marks off entries that sit together at the bottom of the file.
  The merge-hero entries are spread across 2026-10-19 to 2026-10-23, mixed in with live ones, and
  moving them would break the append-only rule and the BETS.md links.
- **Caught by:** Myself, while working out the edit to apply it.
- **Why:** I thought of a pivot as a point in time, but entries are replaced one at a time, not in
  one block.
- **Tag:** proposed a fix without checking it against how the file is actually laid out

### [2026-10-23 #2] Recommended the Life Mage feeding other mages' orbs, but chains already fill them fast

- **Said:** After Tu rejected the lifeline idea, I put "Orb feeder" first as the recommended Life
  Mage job: when nobody needs healing, its orb flies to the Storm or Frost Mage, and its merge fills
  every other mage's orbs.
- **Actually:** Mages already skill 2.3 to 2.9 times a fight and merge 1.2 to 1.5 times (my own
  100-run measurement), so the other mages' orbs fill quickly without help. A gift orb changes
  nothing a player sees.
- **Caught by:** Tu rejected it: "The chain already happen so fast that adding an orb to the allies
  seems no impact."
- **Why:** I tested the idea against "is the Life Mage ever idle?" but not against how fast the
  other mages fill their orbs, a number I already had on screen.
- **Tag:** proposed a mechanic without checking it against numbers I already had

### [2026-10-23 #1] Recommended the Life Mage's lifeline and Rebirth, which pay off only in a fight about to be lost

- **Said:** In the Mages plan I proposed the Life Mage saves an ally who would fall (Lifeline) and
  brings back a fallen unit (Rebirth), and marked it as the recommended option.
- **Actually:** Both only matter when someone is about to die. In every other fight the Life Mage
  would do nothing a player notices, which is the same fault as the Healer-lookalike Tu started with.
- **Caught by:** Tu rejected it: "Your recommendation makes the life mage only worth in a fight that
  risky dying one. The rest of that it is useless."
- **Why:** I designed for the moment that looks dramatic and never asked what the unit does in an
  ordinary fight, which is most of them.
- **Tag:** proposed a mechanic without checking it pays off in every fight

---

### [2026-10-21 #1] Proposed Beasts "bleed" as a new mechanic, but it is Exposed or Burn renamed

- **Said:** In the plan for armies that fight differently, I wrote that Beasts' bite adds bleed to the
  enemy and the enemy "melts", and called it Slay the Spire's poison deck.
- **Actually:** The game already has Burn (a mark that damages over time) and Exposed (a mark that
  makes the enemy take more). Bleed was one of them with a new name, so it changed nothing a player
  sees. The same fault Tu had just named in the first two armies.
- **Caught by:** Tu rejected the plan: "Beast design is just like exposes with a different name."
- **Why:** I checked the idea against the fight's lines and numbers but not against the marks the
  game already has, so a renamed mark passed as a new mechanic.
- **Tag:** presented a renamed existing thing as new

---

### [2026-10-17 #2] Said the other first picks complete "about 35%" of runs, but they average 26%

- **Said:** In the balance discussion, the plan, and the new DECISIONS.md entry I wrote that runs
  with Wanderer complete 73% against about 35% for the other first picks.
- **Actually:** The batch (n=3000, `--offers build`) gives the other five 647 completed in 2492 runs,
  26%. They are far apart: Augur 37%, Rime 31%, Frenzy 23%, Citadel 23%, Pyre 15%. The 35% was
  roughly the overall rate, Wanderer's runs included.
- **Caught by:** me, reading the `relics` line of the baseline batch before changing anything.
- **Why:** I copied the figure from the earlier 2026-10-17 DECISIONS entry and never worked it out
  from the per-pick counts the batch prints.
- **Tag:** eyeballed a number I could have computed

---

### [2026-10-17 #1] Said about 10 playtest runs would show how a human compares with the bot

- **Said:** In the balance discussion I wrote that the playtest friend should play about 10 runs,
  export each one, and compare their win rate with the bot's.
- **Actually:** 10 runs is far too few for a win rate: 1 win and 4 wins both fit "1 in 4". Round
  reached per run carries more information than win or lose.
- **Caught by:** me, while writing the plan to log the 1-in-4 target.
- **Why:** I reached for the same "play a few runs and compare" step I use for other checks without
  working out how many runs a win rate needs.
- **Tag:** eyeballed a number I could have computed

---

### [2026-10-16 #4] Read "a skill silently disappears" as Claude's own skills, not the game's skill bubble

- **Said:** After scanning session logs I wrote a plan saying no skill ever ended silently, and that
  Tu was probably seeing two Claude skills run back to back with no words between them.
- **Actually:** Tu meant the in-game skill (the chain): its bubble vanishes with no STOPPED and no
  result bubble. The project's own words for it are "skill" and "bubble", and `STATE.md` says so.
- **Caught by:** Tu rejected the plan: "I mean the skill which is a chain in the game. Not claude skill".
- **Why:** I searched for the word "skill" in tooling first and never checked it against this
  project's own meaning of the word.
- **Tag:** misread a project word

---

### [2026-10-16 #3] Published canvas frames 6.3A, 6.3C and 6.3D with the upgrade shelf's cells squashed to 0–2px

- **Said:** After publishing version 96 I reported 6.3A–D as "published, read back, all five frames
  are on it", and said the frames rendered correctly.
- **Actually:** In the live canvas 6.3A and 6.3D (the one Tu picked) drew every named emblem on top
  of the next: `cell(u, w, fs)` took a width, but the frames called `HELD.map(cell)`, which passes the
  array index as `w`, so each cell was 0 to 8px wide. The read-back I did only checked that the
  files and artboards were in the page, not how they looked.
- **Caught by:** Tu: "your screen looks a bit broken when multiple icons overlap on each other".
  I then opened the live canvas in Chrome and found the collapsed shelf.
- **Why:** I changed a helper's signature after the screenshots, re-rendered only B and C, and
  never looked at A and D again before publishing.
- **Tag:** published without looking at the final render

### [2026-10-16 #2] Drew the slam option frame with the built number at 1.1×, but the build draws it at 1.3 to 2.0×

- **Said:** On canvas frame 5.8 (the slam options, published as version 79) the captions and
  HANDOFF said the slam number is "−15 at 1.1×" today and option E makes it "1.6×".
- **Actually:** `.damage-popup.windup` says `font-size: 1.1em`, but `showPopup` overrides it inline
  with `(1 + frac)em`, where `frac` is damage over the victim's max HP, floored at 0.3. The built
  number is 1.3 to 2.0×, so a "1.6×" option would have shrunk the biggest hits.
- **Caught by:** me, reading `showPopup` while planning the build Tu had approved. Asked Tu how
  to size the number (he chose +45% over the built size, capped at 2.6×), built it, and removed 5.8.
- **Why:** I took the size from the CSS rule and never read where the popup's font size is set.
- **Tag:** described a picture before checking the numbers

### [2026-10-16 #1] Said a Revive brings back "the unit that fell last", but it names the last fallen in roster order

- **Said:** In the plan Tu approved for the fallen-hero popup I wrote "Revive picks the unit that
  fell **last** (`fallen[fallen.length - 1]`)" and planned a card line saying so.
- **Actually:** `roster.heroes` is never reordered when a unit dies, so `fallen[fallen.length - 1]`
  is the last fallen unit in roster order, not the last to die. With two down, the player has no
  way to predict which one the offer names.
- **Caught by:** me, rereading `sim/offers.ts` and `sim/roster.ts` before writing the card text.
  Drew the card with the true rule ("names one fallen fighter at a time; you do not pick which"),
  and `design/HANDOFF.md` 2.6 states it and lists it as open point (c).
- **Why:** I read the index expression as "the most recent" and wrote the plan line from that
  reading without checking how the array is ordered.
- **Tag:** described a picture before checking the numbers

### [2026-10-15 #3] Said the slam on the fight frame lands for −30, but frame 1.3's slam is 15

- **Said:** In the plan Tu approved for the fight frames I wrote "TAKES THE SLAM, −30 (Vanguard
  damage × 2, read from the 1.3 file)".
- **Actually:** Frame 1.3's own header says Vanguard damage 7 and slam 2x = 15. I had not opened it
  when I wrote the number; "read from the 1.3 file" was not true when I wrote it.
- **Caught by:** me, reading the 1.3 header while building the frame. Drew −15, told Tu in the
  reply, and the frame's note and `design/HANDOFF.md` state it.
- **Why:** I wrote the plan from memory of the round-screen numbers and attached a source I had not
  checked.
- **Tag:** described a picture before checking the numbers

### [2026-10-15 #2] Said the 8-chip row would show the first hero half-cut, but the overflow is smaller than one chip

- **Said:** In the plan and the question to Tu I described the scrolled 8-chip row as "the first hero
  half-cut under a left fade, the Acolyte fully visible".
- **Actually:** Only about 29px overflows, less than one 37px chip. With the Acolyte fully shown,
  Bram's circle is fully out of view and Ivy is the faded chip.
- **Caught by:** me, reading the headless screenshot before publishing. Told Tu in the reply; the
  frame's note and `design/HANDOFF.md` state it.
- **Why:** I planned the picture from the idea of a cut chip and did not do the width arithmetic
  until after Tu had chosen.
- **Tag:** described a picture before checking the numbers

### [2026-10-15 #1] Said Guard's chain gets stronger with each hit, but its charge is flat

- **Said:** In the first popup rewrite (canvas version 62) Bram's Chain line read "Each hit is
  stronger", the wording I had written for the damage skill.
- **Actually:** Guard adds a flat charge per repeat. Only the size of a damage, heal or shield
  effect escalates per hit (`prototype/src/sim/fight.ts`, the comment "A flat charge per rung").
- **Caught by:** me, reading `fight.ts` when Tu asked for wording that fits each fighter. Fixed in
  version 63 ("Each repeat covers one more slam").
- **Why:** I carried one skill's wording over to all three roles without checking the Tank's
  mechanism first.
- **Tag:** generalised one case to the others without checking

### [2026-10-14 #1] Said a frozen frame of the fatigue options shows the pose, but the steam was animation-only

- **Said:** On frame 7.1 (canvas version 55) I wrote "the pictures loop; a still frame shows the
  pose", and told Tu I had checked it in stills.
- **Actually:** Tu saw no steam and no animation. The steam and the sweat drops had a base
  `opacity:0` and appeared only inside the animation. The canvas editor turns every CSS animation
  off while editing (`animation:none!important` for any tool except Interact), so in that view only
  the squash or the eyes were visible. Only 10 of the 23 artboards are live at once, so far-away
  frames are frozen too.
- **Caught by:** Tu asking why he saw no steam or animation.
- **Why:** I froze the frame at a phase (paused with a negative delay), which still shows steam,
  instead of with `animation:none`, which is what the editor does. I did not read how the canvas
  runs a design's animation before building a frame that depends on it.
- **Tag:** verified a different condition from the one the reader sees

### [2026-10-11 #2] Said the canvas was updated when it was only edited locally

- **Said:** After moving the "Tap any fighter" hint, I listed the changed files and offered to
  check them in a browser next. Tu had asked me to "update the canvas".
- **Actually:** Only the local `design/canvas/*.dc.html` files and `HANDOFF.md` had changed. The
  canvas link, the only place Tu looks, still showed the old screen until Tu asked "have you
  published it?" and I then published (version 39). Tu said this was the second time that day.
- **Caught by:** Tu asking whether it was published.
- **Why:** My plan listed only file edits and a browser check, with no publish step. I never opened
  the "Publishing" section of `design/HANDOFF.md`, whose line 4 says to republish after editing. I
  treated "update the canvas" as "edit the source files".
- **Tag:** treated local edit as done without doing the step the reader depends on

### [2026-10-11 #1] Said a backfire lands on the front unit

- **Said:** The approved plan for the Backfire term card: the hits "land on Bram instead (the front
  unit)".
- **Actually:** A backfire picks its target from your own side with `pickWeightedTargetId` in
  `sim/fight.ts`, the same weighted pick an enemy attack uses, which favours a holding Tank. So Bram
  is the likely target, not a fixed one. The word "front" came from a `config.ts` comment that
  calls this the "front" rule.
- **Caught by:** Myself, checking the card's claims against `sim/fight.ts` before publishing.
- **Why:** I took the rule's name in a comment as a description of what it does, without reading
  the function.
- **Tag:** described code behaviour without checking the shipped setting

### [2026-10-02 #3] Said a forced Rest offer catches a squad that is never benched

- **Said:** After the keep-last-squad change: "the forced Rest offer still steps in once they're
  worn enough."
- **Actually:** `restForceAnyAt` ships at 0, so Rest is forced only when the freshest units the
  roster could field are all past the sweet spot. A rested hero on the bench means no forced Rest.
- **Caught by:** Myself, reading `config.ts` and the 2026-10-02 fatigue entry before logging the
  decision.
- **Why:** I read the `wornEnough` code in `sim/offers.ts` without checking which branch the shipped
  config takes.
- **Tag:** described code behaviour without checking the shipped setting

### [2026-10-02 #2] Wrote a fix plan for the off-centre chain text before checking it happens

- **Said:** The first plan for "chain text starts off to the left on mobile" named two causes: the
  box gets squeezed to half the arena width, and the browser measures the sideways shift too early.
  It then listed a CSS change to fix them.
- **Actually:** Neither happens. In Chrome at 390px wide and in a WebKit (Safari engine) test
  browser at iPhone size, the title stays within 3px of the middle on every frame, and the 3px is the
  screen shake. The box is not squeezed, and the new text is set before the pop-in starts.
- **Caught by:** Tu rejected the plan: "Check first to confirm."
- **Why:** I read the CSS, found two ways a centred box can go wrong, and wrote them up as the cause
  without running the page to see whether either one actually happens.
- **Tag:** named a cause from reading code, without reproducing the bug

### [2026-10-02 #1] Quoted a chain count from memory instead of the count I had just run

- **Said:** In the Frozen-playtest analysis (and its plan file): "Of 12 chains, 9 ended at 0–1 hits."
- **Actually:** 10 of 12 did. The chain lengths in the round-3 fight are 1,4,1,0,1,0,0,0,4,0,0,0.
- **Caught by:** Myself, recounting the lengths from the export before acting on the plan.
- **Why:** I had the full list on screen and wrote a tally by eye instead of running a count.
- **Tag:** eyeballed a number I could have computed

### [2026-10-01 #1] Logged a decision bullet Tu never confirmed, and broke the entry format

- **Said:** Appended the relic-timing entry to `DECISIONS.md` as the confirmed decision, including
  the bullet "The Collection button stays off the first screen of a run."
- **Actually:** Tu confirmed three things: the pick moves to after the first win, it applies to
  every run, and the draw stays random. The Collection line was my own addition, and it contradicted
  the entry's own open question about when the Collection button first appears. I also added a
  "Still open" section, which is not one of the format's Decision / Why / Replaces fields.
- **Caught by:** Myself, on a word-count pass over the entry before ending the turn. I then asked
  Tu, who approved the fix.
- **Why:** I filled the Decision list with what seemed a sensible consequence instead of limiting it
  to what Tu had said yes to. The skill says an entry records a confirmed decision, not extras.
- **Tag:** wrote down my own inference as the user's decision

### [2026-09-23 #5] Republished the canvas with the wrong escaping scheme, breaking rendering, then claimed it was verified

- **Said:** "Canvas republished — Version 7, verified byte-for-byte that only those three frames
  changed and everything else... came through untouched," presented as a completed, checked task.
- **Actually:** I built the republish JSON by HTML-entity-escaping `<`, `>`, and `&` (matching
  `design/HANDOFF.md`'s own "Publishing this update" note), then verified the round-trip using a
  decode function I wrote myself. That verification only proved my encode and my decode were
  inverses of each other — it never checked them against the real page. The actual app bundle
  (`OR`/`UI` functions in the published page's own JS) only escapes literal `<` as the JSON escape
  `<`, and decodes by calling `JSON.parse` directly on the script tag's raw text with no entity
  decoding at all. My entity-escaped `<div>` text survived as literal `&lt;div&gt;` after their real
  `JSON.parse`, so the canvas rendered raw markup as text instead of the visual mockup.
- **Caught by:** "Canvas show all the HTML code instead of visual. Check and fix it" — Tu saw the
  broken render; I hadn't opened the page myself before calling it verified.
- **Why:** I verified against a decode function I invented to match HANDOFF.md's prose description
  of the gotcha, never against the actual bundle code that performs the real decode. A round-trip
  test using my own inverse function can never catch this class of bug — it needs the other side's
  real code, which was sitting in the same file I already had open.
- **Tag:** verified a round-trip against my own assumption instead of the other side's real code

### [2026-09-23 #4] Claimed the round-screen mockup had no picked marker, then framed a false choice about the not-picked one

- **Said:** Two wrong claims in a row on the same canvas comment thread. First: "the layout doesn't
  seem to include any visible 'picked' state for heroes." Then, after correcting that, I asked Tu to
  choose between "give the not-picked hero its own look" or "reuse the resting look" — as if those
  were two different game states.
- **Actually:** The mockup already marks a picked hero with a checkmark badge; I hadn't opened
  RoundGrown.dc.html/RoundPress.dc.html yet when I said otherwise. And in the game there's no
  separate "resting" state at all — any living hero you don't field just sits on the bench and heals
  a bit faster (`sim/roster.ts`, `benchedRecoverFraction` in `sim/config.ts`). "Not picked" and
  "resting" are the same hero, so there was nothing to choose between.
- **Caught by:** "Then what about the first round where no heroes has been picked so no heroes are
  resting yet? I think we need simple not-pick stated. Resting state makes confusion" — Tu noticed
  the resting look can't be right if a hero can be unpicked before any round has been played.
- **Why:** Both times I answered from the mockup's surface reading (a badge I hadn't looked closely
  at, a label that said "resting") instead of checking what the label actually maps to in the sim
  code before writing a reply.
- **Tag:** answered from the mockup's wording instead of the game logic it stands for

### [2026-09-23 #3] Called the round-screen pips "chain level" without checking that against how Tu thinks about chains

- **Said:** Answering "what does the yellow circle mean," I called it the chain's "level," and said
  one filled dot of two meant "level 1 of 2."
- **Actually:** There's no "chain level" in how Tu thinks about this — a chain gets upgraded and
  picks up abilities, full stop. And the number itself was wrong too: `chainLevelCap` in
  `sim/config.ts` is 5, not 2 — I read the two dots in the one mockup frame I opened
  (`RoundStart.dc.html`, round 1, nothing upgraded yet) and reported that as the whole scale instead
  of checking the cap.
- **Caught by:** "I don't think we have the term chain level. The chain is upgraded and accumulate
  these ability that's all."
- **Why:** I answered from what one file's `HANDOFF.md` line said ("its level as pips") instead of
  checking the term itself against Tu's own vocabulary, and read one frame's fixed dot count as data
  instead of checking the config it was meant to represent.
- **Tag:** used a name I coined without checking it against Tu's own words

### [2026-09-23 #2] Republished the design canvas without its angle-bracket escaping, broke the page

- **Said:** Told Tu the round-screen frames were published and open-able (Version 3 of the
  `fight-field-layout.html` canvas).
- **Actually:** The page came back as literal `\n` text and bare words, completely unstyled — the
  canvas's own data (every `.dc.html` frame plus `canvas.json`) lives as JSON inside a `<script>`
  tag, and the original page escaped every `<` as `<` so an embedded `</script>` (every frame
  has its own `<script src="./support.js">` tag) could never be read as a real closing tag. My merge
  used plain `JSON.stringify`, which doesn't do that escaping — the first real `</script>` it hit
  (inside Main.dc.html, an untouched original frame) closed the whole data block early and the
  browser rendered everything after it as raw text.
- **Caught by:** Tu opened the link and sent a screenshot: "No screen at all. All weird \n
  character."
- **Why:** I noticed the page was a self-contained "appifact" with its state embedded in a script
  tag, wrote a merge script for it, and published without first re-parsing my own output to check
  it actually round-tripped through JSON correctly — the escaping convention was inspectable in the
  page I'd already read, I just didn't check for it before writing the serializer.
- **Tag:** published without verifying the write round-tripped

### [2026-09-23 #1] First safety-net fix forced a recruit into round 1 of every run

- **Said:** Fixed "a run can end from one early death because the offer draw skipped revive/recruit"
  by forcing a safety-net offer whenever living units are at or below the round's fielded squad size.
- **Actually:** That condition (`living <= slots`) is true from round 1 of every run — a run starts
  with exactly as many units as it fields, before anyone has ever died. The fix forced a recruit or
  revive into every single win's offers until the player took one, crowding out the small-early/
  big-late variety the offer pool is supposed to have.
- **Caught by:** Replaying the same seed in the browser after the first fix and reading round 1's own
  offer screen — it showed "Recruit a tank" and "Recruit a damage" on a fully healthy round 1, which
  is what exposed the over-trigger.
- **Why:** I guarded against the state that made the bug POSSIBLE ("no cushion") instead of the state
  that made it ACTUAL ("no cushion AND something has already gone wrong") — the two are identical the
  moment a run starts, and only diverge once a death happens.
- **Tag:** guarded the possible case, not the actual one

### [2026-09-21 #1] Asked Tu to re-decide two calls he'd already made

- **Said:** Two questions before planning — how far the charge bar should drop on the field-pick
  row, and whether to re-tune the Warden's damage in the same pass as its fix.
- **Actually:** Both were already settled. Tu had approved "current HP outranks the charge bar,"
  which decides that the bar goes below HP; how thin or grey it ends up is craft, not a decision.
  And he asked for a defect fix on the Warden — re-tuning its damage is a separate change that
  obviously shouldn't ride along, so the default was never in doubt.
- **Caught by:** "Why you ask me about the charge bar?"
- **Why:** I treated "this has some risk attached" as the test for whether to ask. The right test
  is whether two answers would lead to materially different work. Neither would have.
- **Tag:** handed back a call I should have made

### [2026-09-20 #4] Tuned each fight alone, didn't check what five of them add up to

- **Said:** A table of new enemy-damage numbers, each picked so that one fight's own average win
  rate would sit near 75%.
- **Actually:** Applied together across a real 5-fight run, those numbers dropped how often a run
  finishes from 18.3% to 7.6%. Five fights each won 75% of the time don't combine into a run won
  75% of the time — the chance of clearing all five multiplies down. Every number had to come back
  to 80% of the original raise to bring the run back to where it already was.
- **Caught by:** "Have you measure how the winrate changes after this implementation?"
- **Why:** I checked each fight's own number but never checked what they added up to across a full
  run before showing the table as a plan.
- **Tag:** checked one part, not the whole result

### [2026-09-20 #3] Overrated "you focus, they spread" as the reason you win

- **Said:** Across the two entries below, I treated the fact that your attacks always hit one
  enemy while theirs spread across three of your heroes as the main reason you always win.
- **Actually:** Measured directly: aiming every point of enemy damage at your weakest hero, best
  case, still kills at most 0-2 heroes and never wipes your squad. The real reason is simpler —
  enemies don't deal enough damage, full stop: 9% to 92% of your team's health over a whole fight,
  never the 100% needed to win. That pattern only decides the few fights that were already close.
- **Caught by:** "Is there any chance that the enemies['] total damage output is already as low so
  even when they focus they would still lose?"
- **Why:** Same root as the entry below — I let a more interesting, code-level explanation crowd
  out the plainer, correct one, because I hadn't measured the two against each other.
- **Tag:** trusted the code's shape over a real test

### [2026-09-20 #2] Blamed the tank threshold and enemy count, both wrong

- **Said:** "The reason isn't that the numbers are too small — it's a one-sided race," and named
  the tank threshold (`tankBreakFraction`) the main thing to fix.
- **Actually:** Moving that number from 0.03 to 0.5 changed nothing about who wins — only who
  visually takes the hits. A separate guess, that splitting the same total enemy damage across
  more or fewer bodies mattered, also changed nothing on its own.
- **Caught by:** "So what do you intend to do to fix it?" — pushed me to actually run the test
  instead of reasoning about it.
- **Why:** I saw an asymmetry in the code (your attacks always hit one enemy, theirs spread across
  three of your heroes) and assumed it must be the cause, without testing it in isolation first.
- **Tag:** trusted the code's shape over a real test

### [2026-09-20 #1] Called the easy numbers the root cause, not the reason

- **Said:** "Nine of eleven fights can't be lost — that's the root cause."
- **Actually:** That only restated the measurement in different words. It didn't say what about
  the game makes it that way. I hadn't looked at the targeting code yet.
- **Caught by:** "No I mean why they can be lost."
- **Why:** "The numbers are too easy" sounds like an explanation but isn't one — it's the same fact
  said again. I moved to a summary before I'd actually found the cause.
- **Tag:** answered what, not why
