/* Training Week data: gym timetable, the new plan's sessions, and the skill trees. */
window.TW_DATA = (function () {

  /* HITness course plan (from the timetable "ab 04.05.2026"). m = minutes.
     Friday MMA / BJJ times were not on the fetched page: check them at the gym. */
  const TIMETABLE = {
    0: [
      { n: "Thai / Kickboxen", t: "18:00–19:30", r: "Kursraum 1", m: 90 },
      { n: "BJJ", t: "18:00–19:30", r: "Kursraum 2", m: 90 },
      { n: "MMA", t: "19:30–20:30", r: "Kursraum 2", m: 60 },
      { n: "HITness Boxen", t: "19:30–20:30", r: "Kursraum 1", m: 60 }
    ],
    1: [
      { n: "Boxen", t: "18:00–19:30", r: "Kursraum 1", m: 90 },
      { n: "Selbstverteidigung", t: "19:00–20:30", r: "Kursraum 2", m: 90 },
      { n: "Sandsack", t: "19:30–20:30", r: "Kursraum 1", m: 60 },
      { n: "HITness Boxen (morning)", t: "08:00–09:00", r: "Kursraum 1", m: 60 }
    ],
    2: [
      { n: "MMA", t: "18:00–19:00", r: "Kursraum 2", m: 60 },
      { n: "HITness Boxen", t: "18:00–19:00", r: "Kursraum 1", m: 60 },
      { n: "Thai / Kickboxen", t: "19:00–20:30", r: "Kursraum 1", m: 90 },
      { n: "BJJ", t: "19:00–20:30", r: "Kursraum 2", m: 90 }
    ],
    3: [
      { n: "Thai / Kickboxen Basic", t: "18:00–19:00", r: "Kursraum 1", m: 60 },
      { n: "MMA", t: "18:00–19:00", r: "Kursraum 2", m: 60 },
      { n: "HITness & Sandsack Boxen", t: "19:00–20:30", r: "Kursraum 1", m: 90 },
      { n: "BJJ", t: "19:00–20:00", r: "Kursraum 2", m: 60 }
    ],
    4: [
      { n: "Boxen", t: "18:00–19:00", r: "Kursraum 1", m: 60 },
      { n: "Sandsack", t: "19:00–20:00", r: "Kursraum 1", m: 60 },
      { n: "MMA", t: "time: check at gym", r: "Kursraum 2", m: 60 },
      { n: "BJJ", t: "time: check at gym", r: "Kursraum 2", m: 90 }
    ],
    5: [
      { n: "HITness Boxen", t: "09:00–10:00", r: "Kursraum 1", m: 60 },
      { n: "Sparring", t: "11:00–12:00", r: "Kursraum 1", m: 60 }
    ],
    6: []
  };

  const COMBAT_NOTES = [
    "Pick the courses you go to. You can change them any time, even after class.",
    "Every 4th week is an easy week: 3 combat days, no sparring."
  ];

  /* New plan: 5 combat days, 2 full-body sessions, skills, Sunday rest. */
  const newSessions = [
    { id: "n-mon-c", day: 0, type: "combat", flex: true, title: "Combat", dur: 150, notes: COMBAT_NOTES },
    { id: "n-mon-s", day: 0, type: "skill", skill: "warmup", title: "Skill warm-up", dur: 15 },

    { id: "n-tue-c", day: 1, type: "combat", flex: true, title: "Combat", dur: 150, notes: COMBAT_NOTES },
    { id: "n-tue-l", day: 1, type: "lift", title: "Full body A", time: "After class · legs focus", dur: 70,
      notes: ["2 sets per exercise. Add a 3rd on good days.",
              "Rest until you can hit your reps again: about 3–4:30 min.",
              "When both sets reach the top of the range, add weight next time.",
              "Legs are trained here, four days before sparring."],
      blocks: [
        { h: "Legs", items: [
          { n: "Squats", t: "2 × 6–10", l: "Last: 60 kg × 10 · 70 kg × 8" },
          { n: "Deadlift", t: "2 × 5–8", l: "Last: 100 kg × 10 · 110 kg × 7, 7" },
          { n: "Bulgarian split squats", t: "2 × 8–12 /leg", l: "Last: 16 kg · L 7 R 10 · 9 both" },
          { n: "Leg curl", t: "2 × 10–12", l: "New exercise", nw: true },
          { n: "Calf raises", t: "2 × 10–15", l: "New exercise", nw: true } ] },
        { h: "Upper", items: [
          { n: "Bench press", t: "2 × 6–10", l: "Last: 67.5 kg × 9, 7" },
          { n: "T-row machine", t: "2 × 8–12", l: "Last: 110 kg × 5 · 100 kg × 5" },
          { n: "Neck ups / downs / sides", t: "2 × 15", l: "Last: 10 kg × 20, 15" } ] }
      ] },

    { id: "n-wed-c", day: 2, type: "combat", flex: true, title: "Combat", dur: 150, notes: COMBAT_NOTES },
    { id: "n-wed-s", day: 2, type: "skill", skill: "warmup", title: "Skill warm-up", dur: 15 },

    { id: "n-thu-c", day: 3, type: "combat", flex: true, title: "Combat", dur: 150, notes: COMBAT_NOTES },
    { id: "n-thu-s", day: 3, type: "skill", skill: "warmup", title: "Skill warm-up", dur: 15 },

    { id: "n-fri-l", day: 4, type: "lift", title: "Full body B", time: "Fresh day · upper focus", dur: 90,
      notes: ["Your best lifting day: no combat, full rest times.",
              "2 sets per exercise, a 3rd on good days. Rest 3–4:30 min.",
              "Legs stay light here so they're fresh for Saturday."],
      blocks: [
        { h: "Chest & shoulders", items: [
          { n: "Overhead press", t: "2 × 6–10", l: "Last: 20 kg × 7, 4" },
          { n: "Wide chest machine", t: "2 × 8–12", l: "Last: 90 kg × 9, 7" },
          { n: "Pec flys", t: "2 × 10–15", l: "Last: 45 × 11 · 54 × 11 · 63 × 8" },
          { n: "Cable lateral raises", t: "2 × 12–15", l: "Last: 7.5 kg × 8 · 5 kg × 14" } ] },
        { h: "Back", items: [
          { n: "Pull-ups", t: "2 × max", l: "Last: 4 + band 7 · band 9" },
          { n: "Lat machine", t: "2 × 8–12", l: "Last: 65 kg × 10, 10" },
          { n: "Shrugs", t: "2 × 12–20", l: "Last: 34 kg × 22, 15" } ] },
        { h: "Arms", items: [
          { n: "Triceps cable pushdown", t: "2 × 8–12", l: "Last: 32.5 kg × 7 · 40 kg × 5" },
          { n: "Skull crushers", t: "2 × 8–12", l: "Last: 20 kg × 8, 6" },
          { n: "Biceps cable curl", t: "2 × 8–12", l: "Last: 20 kg × 9 · 22.5 kg × 9" },
          { n: "Biceps curls", t: "2 × 8–12", l: "Last: 18 kg × 4 + 16 kg × 4–5" } ] },
        { h: "Light legs & core", items: [
          { n: "Leg extension", t: "2 × 10–15", l: "Last: 59 kg × 9, 9" },
          { n: "Ab crunch machine", t: "2 × 10–12", l: "Last: 99 kg × 10 · 110 kg × 9" } ] }
      ] },
    { id: "n-fri-s", day: 4, type: "skill", skill: "full", title: "Skill block", time: "After Full body B", dur: 30 },
    { id: "n-fri-c", day: 4, type: "combat", flex: true, optional: true, title: "Combat", dur: 120,
      notes: ["Optional. Only when you feel fresh, and never in the easy week."].concat(COMBAT_NOTES) },

    { id: "n-sat-c", day: 5, type: "combat", flex: true, title: "Combat", dur: 120,
      notes: ["Sparring: mouthguard and headgear, keep the first months light and technical."].concat(COMBAT_NOTES) },

    { id: "n-sun-r", day: 6, type: "rest", title: "Rest day", time: "No gym", dur: 0,
      notes: ["Full rest from hard training. Sleep, eat, walk."], blocks: [] },
    { id: "n-sun-b", day: 6, type: "skill", title: "Breaking & mobility", time: "At home", dur: 30,
      notes: ["Light and playful. This is active recovery, not a workout."],
      blocks: [{ h: "Breaking", items: [
        { n: "Toprock", t: "5 min" }, { n: "6-step footwork", t: "8 min" },
        { n: "Baby freeze", t: "5 × hold" }, { n: "Chair freeze", t: "5 × hold" } ] },
        { h: "Mobility", items: [ { n: "Hips, shoulders, wrists", t: "10 min" } ] }] },
    { id: "n-sun-run", day: 6, type: "run", optional: true, title: "Easy run", time: "Outdoors", dur: 50,
      notes: ["Keeps the half marathon open long-term. Easy pace, short quick steps.",
              "If the right knee hurts during the run, stop and see a physio."],
      blocks: [{ h: "Run", items: [ { n: "Easy run", t: "6–10 km", l: "Last: 11 km in 1:55 h (8:30 /km)" } ] }] }
  ];

  /* Skill families: colour and name. */
  const FAMILIES = {
    pull: { label: "Pull" },
    push: { label: "Push" },
    core: { label: "Core" },
    balance: { label: "Balance" },
    legs: { label: "Legs" }
  };

  /* Skill trees. Each level: name, workout [exercise, sets], and the test that unlocks the next level.
     req: other skills that should reach a level first (soft lock). tier: 1 foundation, 2 intermediate, 3 advanced. */
  const SKILLS = [
    { id: "muscleup", name: "Muscle-up", fam: "pull", tier: 1, req: [],
      blurb: "Pull above the bar and press out on top.",
      levels: [
        { n: "Foundation", ex: [["Pull-ups", "3 × 5–8"], ["Dips", "3 × 6–10"], ["Australian rows", "3 × 10"], ["Hollow hold", "3 × 20 s"]], test: "3 × 8 strict pull-ups" },
        { n: "Explosive pull", ex: [["Chest-to-bar pull-ups", "3 × 3–5"], ["Pull-ups", "3 × 8"], ["Straight-bar dips", "3 × 5"], ["Push-ups", "3 × 15"]], test: "3 × 5 chest-to-bar pull-ups" },
        { n: "Transition", ex: [["Band-assisted muscle-ups", "3 × 3"], ["Muscle-up negatives", "3 × 3 slow"], ["Straight-bar dips", "3 × 8"]], test: "3 × 3 clean band-assisted muscle-ups" },
        { n: "First reps", ex: [["Jumping muscle-ups", "3 × 3"], ["Chest-to-bar pull-ups", "3 × 5"], ["Muscle-up negatives", "3 × 3"]], test: "1 strict muscle-up" },
        { n: "Muscle-up", ex: [["Muscle-ups", "3 × 1–3"], ["Pull-ups", "3 × 8"], ["Straight-bar dips", "3 × 10"]], test: "3 × 3 strict muscle-ups" }
      ] },
    { id: "lsit", name: "L-sit / V-sit", fam: "core", tier: 1, req: [],
      blurb: "Hold your legs up straight while supporting on your hands.",
      levels: [
        { n: "Support", ex: [["Parallel-bar support hold", "3 × 30 s"], ["Tuck L-sit", "4 × 10 s"], ["Hanging knee raises", "3 × 10"]], test: "3 × 15 s tuck L-sit" },
        { n: "One leg", ex: [["One-leg L-sit", "4 × 10 s /side"], ["Tuck L-sit", "3 × 20 s"], ["Hanging leg raises", "3 × 8"]], test: "3 × 10 s one-leg L-sit, each side" },
        { n: "L-sit", ex: [["L-sit", "5 × 10 s"], ["Seated pike lifts", "3 × 10"], ["Hanging leg raises", "3 × 10"]], test: "3 × 15 s L-sit" },
        { n: "Compression", ex: [["L-sit", "4 × 20 s"], ["Pike compression lifts", "3 × 8"], ["Toes-to-bar", "3 × 8"]], test: "1 × 30 s L-sit" },
        { n: "V-sit", ex: [["V-sit attempts", "5 × 5 s"], ["L-sit", "3 × 20 s"], ["Pike compression lifts", "3 × 10"]], test: "5 s V-sit" }
      ] },
    { id: "dragonflag", name: "Dragon flag", fam: "core", tier: 1, req: [],
      blurb: "Body straight like a plank, supported only by your shoulders.",
      levels: [
        { n: "Base", ex: [["Hollow hold", "3 × 30 s"], ["Lying leg raises", "3 × 12"], ["Reverse crunch", "3 × 12"]], test: "3 × 30 s hollow hold" },
        { n: "Tuck", ex: [["Tuck dragon flag hold", "4 × 10 s"], ["Lying leg raises", "3 × 15"]], test: "3 × 10 s tuck hold" },
        { n: "Bent-leg negatives", ex: [["Dragon flag negatives, bent legs", "4 × 3"], ["Tuck dragon flag hold", "3 × 15 s"]], test: "3 × 3 slow bent-leg negatives (5 s)" },
        { n: "Straight negatives", ex: [["Dragon flag negatives", "4 × 3–5"], ["Dragon flag hold at 45°", "3 × 5 s"]], test: "3 × 5 straight-leg negatives (5 s)" },
        { n: "Dragon flag", ex: [["Dragon flags", "3 × 3–5"], ["Dragon flag negatives", "2 × 5"]], test: "3 × 5 full dragon flags" }
      ] },
    { id: "handstand", name: "Handstand / HSPU", fam: "balance", tier: 1, req: [],
      blurb: "Balance upside down, then press up from it.",
      levels: [
        { n: "Wall line", ex: [["Wrist prep", "5 min"], ["Chest-to-wall handstand", "4 × 30 s"], ["Pike push-ups", "3 × 8"]], test: "60 s chest-to-wall handstand" },
        { n: "Balance", ex: [["Kick-up practice", "10 min"], ["Wall toe-pulls", "4 × 20 s"], ["Elevated pike push-ups", "3 × 8"]], test: "10 s freestanding handstand" },
        { n: "Freestanding", ex: [["Freestanding practice", "10 min"], ["Wall HSPU negatives", "3 × 3"], ["Elevated pike push-ups", "3 × 10"]], test: "30 s freestanding handstand" },
        { n: "Wall HSPU", ex: [["Wall handstand push-ups", "4 × 3–5"], ["Freestanding practice", "5 min"]], test: "3 × 5 wall handstand push-ups" },
        { n: "Freestanding HSPU", ex: [["Freestanding HSPU attempts", "5 × 1–2"], ["Wall handstand push-ups", "3 × 6"]], test: "1 freestanding handstand push-up" }
      ] },
    { id: "pistol", name: "Pistol squat", fam: "legs", tier: 1, req: [],
      blurb: "Full squat on one leg. Go easy on the right knee.",
      levels: [
        { n: "Box pistol", ex: [["Box pistols", "3 × 8 /leg"], ["Cossack squats", "3 × 8 /side"], ["Calf raises", "3 × 15"]], test: "3 × 8 box pistols, each leg" },
        { n: "Assisted", ex: [["Assisted pistols (hold a pole)", "3 × 6 /leg"], ["Pistol negatives", "3 × 4 /leg"]], test: "3 × 5 slow negatives, each leg" },
        { n: "Counterweight", ex: [["Counterweight pistols", "3 × 5 /leg"], ["Pistol negatives", "3 × 5 /leg"]], test: "3 × 5 counterweight pistols, each leg" },
        { n: "Pistol", ex: [["Pistol squats", "3 × 3 /leg"], ["Bottom-position hold", "3 × 10 s /leg"]], test: "3 × 5 pistols, each leg" },
        { n: "Strong pistol", ex: [["Pistol squats", "3 × 8 /leg"], ["Weighted pistols", "3 × 3 /leg"]], test: "3 × 8 clean pistols, each leg" }
      ] },
    { id: "onearm", name: "One-arm push-up", fam: "push", tier: 1, req: [],
      blurb: "A full push-up on one hand, body square to the floor.",
      levels: [
        { n: "Base", ex: [["Push-ups", "3 × 20"], ["Incline archer push-ups", "3 × 6 /side"], ["Plank", "3 × 40 s"]], test: "3 × 20 push-ups" },
        { n: "Archer", ex: [["Archer push-ups", "3 × 6 /side"], ["High-incline one-arm push-ups", "3 × 5 /side"]], test: "3 × 8 archer push-ups, each side" },
        { n: "Incline", ex: [["Low-incline one-arm push-ups", "3 × 5 /side"], ["One-arm negatives", "3 × 3 /side"]], test: "3 × 5 low-incline, each side" },
        { n: "Negatives", ex: [["One-arm negatives (floor)", "4 × 3 /side"], ["Fingertip-assisted one-arm push-ups", "3 × 5 /side"]], test: "3 × 3 slow negatives (5 s), each side" },
        { n: "One-arm push-up", ex: [["One-arm push-ups", "3 × 3–5 /side"]], test: "3 × 5 one-arm push-ups, each side" }
      ] },
    { id: "frontlever", name: "Front lever", fam: "pull", tier: 2, req: [{ id: "muscleup", lv: 2 }],
      blurb: "Hang from the bar with your body horizontal, face up.",
      levels: [
        { n: "Tuck", ex: [["Tuck front lever", "4 × 10 s"], ["Australian rows", "3 × 10"], ["Scapula pulls", "3 × 10"]], test: "3 × 10 s tuck front lever" },
        { n: "Advanced tuck", ex: [["Advanced tuck front lever", "4 × 8 s"], ["Tuck front lever rows", "3 × 5"], ["Pull-ups", "3 × 8"]], test: "3 × 10 s advanced tuck" },
        { n: "One leg", ex: [["One-leg front lever", "4 × 6 s /side"], ["Front lever negatives", "3 × 3"]], test: "3 × 8 s one-leg, each side" },
        { n: "Straddle", ex: [["Straddle front lever", "5 × 5 s"], ["Advanced tuck rows", "3 × 5"]], test: "8 s straddle front lever" },
        { n: "Front lever", ex: [["Front lever", "5 × 3–5 s"], ["Front lever negatives", "3 × 3"]], test: "8 s full front lever" }
      ] },
    { id: "backlever", name: "Back lever", fam: "pull", tier: 2, req: [{ id: "muscleup", lv: 2 }],
      blurb: "Hang horizontal face down, arms straight behind you.",
      levels: [
        { n: "Skin the cat", ex: [["Skin the cat", "3 × 3"], ["German hang", "3 × 15 s"], ["Tuck back lever", "3 × 8 s"]], test: "3 × 20 s German hang" },
        { n: "Tuck", ex: [["Tuck back lever", "4 × 12 s"], ["Skin the cat", "3 × 5"]], test: "3 × 12 s tuck back lever" },
        { n: "Advanced tuck", ex: [["Advanced tuck back lever", "4 × 10 s"], ["Back lever negatives", "3 × 3"]], test: "3 × 10 s advanced tuck" },
        { n: "Straddle", ex: [["Straddle back lever", "5 × 6 s"], ["Advanced tuck back lever", "3 × 12 s"]], test: "8 s straddle back lever" },
        { n: "Back lever", ex: [["Back lever", "5 × 5 s"], ["Back lever pull-outs", "3 × 3"]], test: "10 s full back lever" }
      ] },
    { id: "humanflag", name: "Human flag", fam: "core", tier: 2, req: [{ id: "handstand", lv: 2 }, { id: "muscleup", lv: 2 }],
      blurb: "Hold your body sideways off a vertical pole.",
      levels: [
        { n: "Side strength", ex: [["Side plank", "3 × 40 s /side"], ["Hanging oblique raises", "3 × 8 /side"]], test: "3 × 40 s side plank, each side" },
        { n: "Vertical flag", ex: [["Vertical flag on a pole", "4 × 10 s"], ["Tuck flag attempts", "4 × 5 s"]], test: "3 × 10 s vertical flag" },
        { n: "Tuck flag", ex: [["Tuck flag", "5 × 6 s"], ["Flag negatives", "3 × 3"]], test: "3 × 8 s tuck flag" },
        { n: "Straddle flag", ex: [["Straddle flag", "5 × 5 s"], ["Tuck flag", "3 × 8 s"]], test: "8 s straddle flag" },
        { n: "Human flag", ex: [["Human flag", "5 × 3–5 s"]], test: "8 s full human flag" }
      ] },
    { id: "planche", name: "Planche", fam: "push", tier: 3, req: [{ id: "handstand", lv: 3 }, { id: "onearm", lv: 2 }],
      blurb: "Body horizontal above the floor, held up on straight arms.",
      levels: [
        { n: "Lean", ex: [["Planche lean", "4 × 15 s"], ["Pseudo planche push-ups", "3 × 8"], ["Frog stand", "3 × 20 s"]], test: "3 × 20 s planche lean" },
        { n: "Tuck", ex: [["Tuck planche", "5 × 8 s"], ["Planche lean", "3 × 20 s"], ["Pseudo planche push-ups", "3 × 10"]], test: "3 × 10 s tuck planche" },
        { n: "Advanced tuck", ex: [["Advanced tuck planche", "5 × 6 s"], ["Tuck planche push-ups", "3 × 3"]], test: "3 × 10 s advanced tuck" },
        { n: "Straddle", ex: [["Straddle planche (band ok)", "6 × 4 s"], ["Advanced tuck planche", "3 × 10 s"]], test: "5 s straddle planche" },
        { n: "Planche", ex: [["Full planche attempts", "6 × 3 s"], ["Straddle planche", "3 × 6 s"]], test: "5 s full planche" }
      ] },
    { id: "hefesto", name: "Hefesto", fam: "pull", tier: 3, req: [{ id: "backlever", lv: 3 }],
      blurb: "From hanging behind the bar, pull up to a support on top.",
      levels: [
        { n: "Shoulder prep", ex: [["German hang", "4 × 20 s"], ["Slow skin the cat", "3 × 5"], ["Advanced tuck back lever", "3 × 8 s"]], test: "3 × 30 s German hang" },
        { n: "Assisted", ex: [["Hefesto with feet on a box", "4 × 3"], ["Back lever pull-outs", "3 × 5"]], test: "3 × 5 foot-assisted hefestos" },
        { n: "Band", ex: [["Band-assisted hefesto", "4 × 3"], ["Hefesto negatives", "3 × 3"]], test: "3 × 3 with a light band" },
        { n: "Negatives", ex: [["Hefesto negatives", "5 × 2 slow"]], test: "3 × 2 slow negatives (5 s)" },
        { n: "Hefesto", ex: [["Hefesto", "5 × 1"]], test: "3 × 1 clean hefesto" }
      ] }
  ];

  return { TIMETABLE, newSessions, FAMILIES, SKILLS,
           skillDefaults: { lv: { muscleup: 1, lsit: 1, dragonflag: 3 }, active: ["lsit", "dragonflag", "muscleup"] } };
})();
