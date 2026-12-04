export type ExerciseTuple =
  | readonly [name: string, sets: number, reps: string, muscle: string]
  | readonly [name: string, sets: number, reps: string, muscle: string, isAbs: 1];

export interface DayPlan {
  readonly d: string;
  readonly n: string;
  readonly f: string;
  readonly w: readonly string[];
  readonly e: readonly ExerciseTuple[];
}

export type StretchTuple = readonly [
  name: string,
  duration: string,
  muscle: string,
  instruction: string,
];

export interface DayAccent {
  readonly hex: string;
  readonly lightTextHex: string;
  readonly inkHex: string;
  readonly rgb: string;
  readonly label: string;
}

// Preserved verbatim from Lean Strength PPL — do not alter exercise names, sets, reps, or order
export const DAYS: readonly DayPlan[] = [
  {
    d: 'Mon',
    n: 'Push A',
    f: 'Chest, shoulders, triceps',
    w: [
      'Arm circles, 10 each way',
      'Scapular push-ups, 10',
      'Slow push-ups, 10',
      'Bench ramp-up: bar x10, 50% x5, 70% x3, 85% x1',
    ],
    e: [
      ['Barbell bench press', 4, '5', 'Chest, triceps (main lift, rest 3 min)'],
      ['Incline dumbbell press', 3, '8–10', 'Upper chest'],
      ['Lateral raises', 3, '12–15', 'Side delts for shoulder width'],
      ['Triceps pushdown', 3, '10–12', 'Triceps'],
      ['Cable crunch', 3, '12–15', 'Upper abs', 1],
    ],
  },
  {
    d: 'Tue',
    n: 'Pull A',
    f: 'Back, biceps, rear delts',
    w: [
      'Cat-cow, 8',
      'Dead hang or scapular pull-ups, 8',
      'Bodyweight hip hinge, 10',
      'Deadlift ramp-up: 50% x5, 70% x3, 85% x1',
    ],
    e: [
      ['Deadlift', 3, '4', 'Back, glutes, hamstrings (main lift, rest 3 min)'],
      ['Pull-ups (assisted if needed)', 3, '6–8', 'Lats for V-taper'],
      ['Seated cable row', 3, '8–10', 'Mid-back, lats'],
      ['Face pulls', 3, '15', 'Rear delts, shoulder health'],
      ['Barbell curl', 3, '8–10', 'Biceps'],
      ['Hanging knee or leg raise', 3, '10–12', 'Lower abs', 1],
    ],
  },
  {
    d: 'Wed',
    n: 'Legs A',
    f: 'Quads, hamstrings, calves',
    w: [
      'Bodyweight squats, 10',
      'Leg swings, 10 each leg',
      'Glute bridges, 12',
      'Squat ramp-up: bar x10, 50% x5, 70% x3, 85% x1',
    ],
    e: [
      ['Back squat', 4, '5', 'Quads, glutes, core (main lift, rest 3 min)'],
      ['Leg press', 3, '10', 'Quads'],
      ['Leg curl', 3, '10–12', 'Hamstrings'],
      ['Standing calf raise', 3, '12–15', 'Calves'],
    ],
  },
  {
    d: 'Thu',
    n: 'Push B',
    f: 'Shoulders, upper chest, triceps',
    w: [
      'Arm circles, 10 each way',
      'Scapular push-ups, 10',
      'Light overhead press, 10',
      'Press ramp-up: bar x10, 50% x5, 70% x3, 85% x1',
    ],
    e: [
      ['Overhead press', 4, '5', 'Shoulders, triceps (main lift, rest 3 min)'],
      ['Incline bench press', 3, '6–8', 'Upper chest'],
      ['Lateral raises', 3, '15', 'Side delts'],
      ['Overhead triceps extension', 3, '10–12', 'Triceps long head'],
      ['Ab wheel rollout', 3, '8–10', 'Whole core', 1],
    ],
  },
  {
    d: 'Fri',
    n: 'Pull B',
    f: 'Lats, arms, rear delts (easy on lower back)',
    w: [
      'Cat-cow, 8',
      'Dead hang or scapular pull-ups, 8',
      'Arm circles, 10',
      'Pulldown ramp-up: 50% x8, 75% x4',
    ],
    e: [
      ['Lat pulldown', 4, '6–8', 'Lats (main lift, rest 3 min)'],
      ['One-arm dumbbell row', 3, '8–10', 'Back thickness, each arm'],
      ['Rear delt fly', 3, '15', 'Rear delts'],
      ['Incline dumbbell curl', 3, '10–12', 'Biceps'],
      ['Cable or weighted crunch', 3, '12–15', 'Upper abs', 1],
    ],
  },
  {
    d: 'Sat',
    n: 'Legs B',
    f: 'Glutes, hamstrings, quads, core',
    w: [
      'Bodyweight squats, 10',
      'Leg swings, 10 each leg',
      'Glute bridges, 12',
      'Hip thrust ramp-up: bar x10, 50% x6, 75% x3',
    ],
    e: [
      ['Hip thrust', 4, '8–10', 'Glutes, hamstrings (main lift, rest 3 min)'],
      ['Walking lunges (each leg)', 3, '10', 'Quads, glutes, balance'],
      ['Leg extension', 3, '12–15', 'Quads'],
      ['Seated calf raise', 3, '15', 'Calves'],
      ['Plank', 3, '45–60 sec', 'Deep core', 1],
    ],
  },
];

// Preserved verbatim in Hinglish — do not modify
export const HOW: Readonly<Record<string, string>> = {
  'One-arm dumbbell row':
    'Ek haath aur ghutna bench par rakho, peeth seedhi aur zameen ke barabar. Doosre haath mein dumbbell lekar kohni ko kamar ki taraf khicho, kandhe ki haddi paas laao. Dheere neeche. Har side poora set karo.',
  'Hip thrust':
    'Upar ki peeth bench ke kinare par tikao, bar ya dumbbell hip par rakho. Pair zameen par, ghutne 90 degree. Hip ko upar dhakelo jab tak ghutne se kandhe tak seedhi line ho, glutes tight. Upar 1 second ruko, dheere neeche. Chin seene ki taraf rakho.',
  'Barbell bench press':
    'Bench par let jao, aankhein bar ke neeche. Bar ko kandhe se thoda wide grip se pakdo, kandhe peeche aur neeche dabake rakho. Bar ko seene ke beech tak dheere laao, phir tezi se upar dhakelo. Pair zameen par jame rakho.',
  'Overhead press':
    'Seedhe khade ho, bar kandhe ke upar rakho. Pet aur glutes tight rakho. Bar ko seedha sir ke upar dhakelo, sir thoda peeche karke. Upar kohni lock karo, phir dheere neeche laao. Kamar ko peeche mat modo.',
  'Incline dumbbell press':
    'Bench ko halka sa upar karo (30 degree). Dono hath mein dumbbell lekar seene ke upar dhakelo. Neeche laate waqt kohni body se 45 degree par rakho, seene mein stretch aane tak. Phir upar dhakelo.',
  'Lateral raises':
    'Dono hath mein halke dumbbell lekar khade ho. Kohni thodi mudi hui rakho. Hath ko side se kandhe ki height tak uthao, jaise pankha. Dheere neeche laao. Jhatka mat do, halka weight lo.',
  'Triceps pushdown':
    'Cable machine ke saamne khade ho, rope ya bar pakdo. Kohni apni kamar ke paas chipka kar rakho. Hath ko neeche dhakelo jab tak seedhe na ho jaye. Dheere upar laao, kohni mat hilao.',
  'Cable crunch':
    'Rope ko sir ke paas pakdo, ghutne zameen par rakho. Kamar ko gol karo aur pasliyan hip ki taraf laao, jaise pet ko sikodna. Hip ko mat hilao. Dheere wapas upar aao.',
  Deadlift:
    'Pair kandhe jitne chaude rakho, bar pair ke beech mein. Neeche jhuko, peeth seedhi, bar ko pakdo. Seena upar, pet tight. Zameen ko pair se dhakelo aur bar ko jaangh ke paas se uthao. Upar khade hokar kamar peeche mat modo. Bar ko dheere neeche rakho.',
  'Pull-ups (assisted if needed)':
    'Bar ko kandhe se thoda wide pakdo, hatheli aage. Kandhe neeche dabao, kohni neeche khicho aur upar chadho jab tak chin bar ke upar. Dheere neeche aao. Mushkil ho to assist machine ya band use karo.',
  'Barbell row':
    'Bar pakdo, kamar se aage jhuko (lagbhag 45 degree), peeth seedhi. Bar ko pet ke neeche tak khicho, kohni peeche. Kandhe ki haddiyan paas laao. Dheere neeche. Kamar gol mat karna.',
  'Face pulls':
    'Cable ko sir ki height par rakho, rope pakdo. Thoda peeche hato. Rope ko chehre ki taraf khicho, kohni upar aur bahar. Kandhe ke peeche wale hisse ko dabao. Dheere wapas. Halka weight lo.',
  'Barbell curl':
    'Seedhe khade ho, bar ko neeche se pakdo. Kohni body ke paas chipki rakho. Bar ko kandhe tak curl karo, dheere neeche laao. Kamar se jhatka mat do.',
  'Hanging knee or leg raise':
    'Bar se latak jao. Ghutne mod kar seene ki taraf uthao, ya pair seedhe karke uthao (mushkil). Kamar ko halka sa upar mod do. Jhoolna nahi. Dheere neeche.',
  'Back squat':
    'Bar ko peeth par kandhe ke upar rakho. Pair kandhe jitne chaude, panje halke bahar. Seena upar, pet tight, ghutne pair ki direction mein. Kursi par baithne jaise neeche jao jab tak jaangh zameen ke barabar ho. Phir zameen dabakar upar aao.',
  'Romanian deadlift':
    'Bar hath mein, seedhe khade ho. Ghutne thode mude, hip ko peeche dhakelo. Bar ko jaangh par se neeche sarkao jab tak hamstring mein stretch aaye. Peeth seedhi rakho. Hip aage dhakel kar wapas khade ho.',
  'Leg press':
    'Machine par peeth lagakar baitho. Pair platform par kandhe jitne chaude. Weight ko neeche laao jab tak ghutne 90 degree. Phir pair se dhakelo, ghutne pura lock mat karo. Kamar seat se mat uthao.',
  'Leg curl':
    'Machine par let ya baith jao, pad ko takhne ke upar rakho. Pair ko hip ki taraf khicho. Hamstring tight karo, dheere wapas jao. Hip ko mat uthao.',
  'Standing calf raise':
    'Panje ke bal platform par khade ho. Edi neeche tak laao (stretch), phir tezi se panje par upar uthao. Upar 1 second ruko, dheere neeche aao.',
  'Hanging leg raise':
    'Bar se latak jao. Pair seedhe ya halke mude hue, kamar ki height tak uthao. Kamar ko halka sa upar mod do. Jhoola mat jhoolo. Dheere neeche laao.',
  'Incline bench press':
    'Bench ko 30 degree par rakho. Bar ko upar seene (collarbone ke paas) tak laao, phir upar dhakelo. Kandhe peeche, pair zameen par. Bench press jaisa hi hai, bas upar wale seene par zor padta hai.',
  'Close-grip bench press':
    'Bench par let jao. Bar ko kandhe jitni chaudai se pakdo. Kohni body ke paas rakho, bar ko seene ke neeche wale hisse tak laao. Phir upar dhakelo. Triceps par zor aayega.',
  'Cable fly':
    'Dono cable ke beech mein khade ho, handle pakdo. Thoda aage jhuko, kohni halki mudi. Hath ko aage laao jaise kisi ko gale lagana ho. Seena tight karo. Dheere wapas, stretch feel karo.',
  'Overhead triceps extension':
    'Ek dumbbell dono hath se sir ke peeche pakdo. Kohni upar aur paas rakho. Dumbbell ko sir ke upar dhakelo jab tak hath seedhe ho jaye. Dheere wapas neeche. Kohni mat failao.',
  'Ab wheel rollout':
    'Ghutne par baitho, wheel pakdo. Pet tight rakho. Wheel ko aage rolo jab tak kamar seedhi rahe. Kamar neeche mat girne do. Pet se khichte hue wapas aao. Shuru mein thoda hi aage jao.',
  'Barbell row (heavy)':
    'Barbell row jaisa hi: bar ko pet ke neeche tak khicho, peeth seedhi, kohni peeche. Weight bhaari rakho lekin form saaf rakho, jhatka mat do.',
  'Lat pulldown':
    'Machine par baitho, jaangh pad ke neeche. Bar ko wide grip se pakdo. Seena upar karke bar ko seene ke upar tak khicho. Kohni neeche aur peeche. Dheere upar jaane do. Peeche zyada mat jhuko.',
  'Seated cable row':
    'Baith kar handle pakdo, pair platform par. Peeth seedhi. Handle ko pet ki taraf khicho, kandhe ki haddiyan paas laao. 1 second ruko, dheere wapas. Kamar se jhatka mat do.',
  'Rear delt fly':
    'Dumbbell lekar aage jhuko ya machine par baitho. Kohni halki mudi. Hath ko side mein uthao jaise pankhe khulte hain. Kandhe ke peeche wale hisse ko dabao. Dheere neeche. Halka weight lo.',
  'Incline dumbbell curl':
    'Bench ko 45 se 60 degree par rakho, peeth lagakar baitho. Hath neeche latke hue. Dumbbell ko kandhe tak curl karo. Dheere neeche, pura stretch lo. Kohni peeche rakho.',
  'Hammer curl':
    'Dumbbell ko aise pakdo ki hatheli andar ki taraf ho (hammer ki tarah). Kohni body ke paas. Dumbbell ko kandhe ki taraf curl karo. Dheere neeche laao.',
  'Cable or weighted crunch':
    'Cable crunch ki tarah pasliyan hip ki taraf mod kar sikodo. Ya zameen par let kar plate seene par rakho aur crunch karo. Gardan se mat khicho, pet se karo.',
  'Trap-bar or lighter deadlift':
    'Trap bar ke andar khade ho, side ke handle pakdo. Seena upar, peeth seedhi. Zameen ko dabate hue upar khade ho. Weight halka rakho (lagbhag 75%), tezi se uthao, dheere neeche rakho.',
  'Front squat or leg press':
    'Front squat: bar ko kandhe ke aage rakho, kohni aage. Seena upar, neeche baithkar wapas khade ho. Mushkil lage to leg press karo (upar jaisa).',
  'Walking lunges (each leg)':
    'Ek pair aage rakho, doosra ghutna zameen ke paas tak neeche laao. Aage wale pair se dhakelo aur doosra pair aage laao. Chalte hue lunge karo. Seena upar rakho. Har pair se 10.',
  'Leg extension':
    'Machine par baitho, pad ko takhne ke upar rakho. Pair ko seedha karo jab tak ghutna lock ho. Quads ko dabao, dheere neeche laao.',
  'Seated calf raise':
    'Machine par baith kar ghutne ke upar pad rakho. Panje platform par. Edi neeche tak laao, phir tezi se upar uthao. Upar ruko, dheere neeche.',
  Plank:
    'Kohni ke bal ho jao, kohni kandhe ke neeche. Sir se pair tak ek seedhi line banao. Pet aur glutes tight. Kamar neeche mat girne do. 45 se 60 second tak ruko.',
};

// Preserved verbatim in Hinglish — do not modify
export const STR: readonly StretchTuple[] = [
  [
    'Cat-cow',
    '1 min',
    'Spine and back',
    'Haath aur ghutne par aao. Saans lete hue peeth neeche aur sir upar, saans chhodte hue peeth gol upar. Dheere dheere karo.',
  ],
  [
    'Thoracic rotation',
    '1 min (30 sec each side)',
    'Upper back',
    'Ek haath sir ke peeche rakho, kohni ko chhat ki taraf ghumao, phir neeche laao. Doosra haath zameen par. Dono side karo.',
  ],
  [
    'Hip flexor lunge stretch',
    '2 min (1 min each side)',
    'Hip flexors, quads',
    'Ek ghutna zameen par, doosra pair aage. Hip ko aage dhakelo, seena upar, pet tight. Peeche wale pair ke hip mein stretch aayega.',
  ],
  [
    'Hamstring stretch',
    '2 min (1 min each side)',
    'Hamstrings',
    'Zameen par baitho, ek pair seedha, doosra mudha hua. Seedhe pair ke panje ki taraf aage jhuko, peeth seedhi rakho.',
  ],
  [
    'Figure-4 glute stretch',
    '2 min (1 min each side)',
    'Glutes, hips',
    'Peeth ke bal let jao. Ek pair ka takhna doosre ghutne par rakho. Neeche wale pair ko seene ki taraf khicho.',
  ],
  [
    'Chest doorway stretch',
    '1 min',
    'Chest, front delts',
    'Darwaze ke frame par kohni 90 degree par rakho. Seena aage dhakelo jab tak chest mein stretch aaye. Gehri saans lo.',
  ],
  [
    'Child’s pose lat stretch',
    '1 min',
    'Lats, lower back',
    'Ghutne par baitho, haath aage failao, hip ko edi ki taraf laao. Maatha zameen par. Gehri saans lo.',
  ],
];

export const HOW_TO_TRAIN_NOTES: readonly string[] = [
  'Main lift first. Rest 3 minutes after it, 60 to 90 seconds after the rest. Use a timer.',
  'Hit the top reps on every set, then add weight next session: 2.5 kg upper body, 5 kg lower body.',
  'Stop 1 to 2 reps before failure. Never go to failure on squat or deadlift.',
  'Missed reps two sessions in a row? Drop 10% and build back up.',
  'Running late? Skip the last accessory, never the main lift.',
  'Weeks 5, 10, 15 and 20 are deload weeks: 60% of your weights, half the sets.',
  'Sharp or joint pain: stop that exercise and use a lighter variation. See a doctor if it stays.',
];

export const RIPPED_NOT_BULKY_NOTES: readonly string[] = [
  'First 8 weeks: eat near maintenance with 120 to 135 g protein. If your waist is not shrinking by week 8, cut 300 kcal.',
  'Walk 8,000 to 10,000 steps daily. Sleep 7 to 8 hours.',
  'Deadlift is once a week only, so your lower back stays healthy.',
  'Abs show with lower body fat. Diet and steps do most of that work.',
  'Keep it at 6 workouts and 1 stretch. Do not add extra sessions. Sunday is total rest.',
];

export const PROGRAM_SUBTITLE =
  '6 workouts a week (about 60 minutes each) plus one 10-minute stretch at the end of Saturday. Sunday is total rest. Same exercises for 5 months, add weight when you hit the top reps.';

export const REST_MESSAGE =
  'No training, no stretching. Eat your protein, sleep well and recover. This is when muscle grows.';

export const PALETTE = {
  blue: {
    hex: '#4285F4',
    lightTextHex: '#1A63DB',
    inkHex: '#FFFFFF',
    rgb: '66, 133, 244',
    label: 'Blue',
  },
  green: {
    hex: '#34A853',
    lightTextHex: '#197D35',
    inkHex: '#07080B',
    rgb: '52, 168, 83',
    label: 'Green',
  },
  yellow: {
    hex: '#FBBC05',
    lightTextHex: '#9A6700',
    inkHex: '#07080B',
    rgb: '251, 188, 5',
    label: 'Yellow',
  },
  red: {
    hex: '#EA4335',
    lightTextHex: '#C5221F',
    inkHex: '#FFFFFF',
    rgb: '234, 67, 53',
    label: 'Red',
  },
} as const satisfies Record<string, DayAccent>;

// Push = blue, Pull = green, Legs = yellow, rotate with red across the week
export const DAY_ACCENTS: readonly DayAccent[] = [
  PALETTE.blue,   // Mon: Push A
  PALETTE.green,  // Tue: Pull A
  PALETTE.yellow, // Wed: Legs A
  PALETTE.red,    // Thu: Push B
  PALETTE.blue,   // Fri: Pull B
  PALETTE.green,  // Sat: Legs B
  PALETTE.red,    // Sun: Rest
];

export const DOCK_DAYS = [
  { index: 0, short: 'Mon', tag: 'Push A' },
  { index: 1, short: 'Tue', tag: 'Pull A' },
  { index: 2, short: 'Wed', tag: 'Legs A' },
  { index: 3, short: 'Thu', tag: 'Push B' },
  { index: 4, short: 'Fri', tag: 'Pull B' },
  { index: 5, short: 'Sat', tag: 'Legs B' },
  { index: 6, short: 'Sun', tag: 'Rest' },
] as const;

export function youtubeSearchUrl(exerciseName: string): string {
  const query = exerciseName.replace(/\(.*?\)/g, '').trim() + ' proper form tutorial';
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
