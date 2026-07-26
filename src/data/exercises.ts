import { ExerciseItem } from '../types';

export const EXERCISE_LIBRARY: ExerciseItem[] = [
  {
    id: 'ex-1',
    title: 'High-Intensity Interval Sprinting (HIIT)',
    category: 'hiit',
    met: 11.5,
    muscleGroups: ['Quads', 'Hamstrings', 'Calves', 'Core'],
    equipment: 'Bodyweight / Treadmill',
    difficulty: 'Advanced',
    instructions: [
      'Warm up with 3 minutes of light jogging.',
      'Sprint at 90-100% max speed for 30 seconds.',
      'Walk or rest completely for 45 seconds.',
      'Repeat for 8 to 12 cycles.'
    ],
    fatBurningTip: 'Post-Exercise Oxygen Consumption (EPOC) keeps your metabolic rate elevated for up to 24 hours after HIIT sprints.',
  },
  {
    id: 'ex-2',
    title: 'Barbell Back Squats',
    category: 'strength',
    met: 6.0,
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings', 'Lower Back'],
    equipment: 'Barbell & Squat Rack',
    difficulty: 'Intermediate',
    instructions: [
      'Set the bar across your upper trapezius muscle with feet shoulder-width apart.',
      'Inhale deep into your diaphragm, brace core, and bend knees until thighs are parallel to ground.',
      'Drive upward through mid-foot while keeping chest upright.',
      'Perform 4 sets of 8-10 reps.'
    ],
    fatBurningTip: 'Heavy compound lifts recruit large muscle mass, triggering natural growth hormone release and burning maximum calories during recovery.',
  },
  {
    id: 'ex-3',
    title: 'Barbell Deadlift',
    category: 'strength',
    met: 8.0,
    muscleGroups: ['Hamstrings', 'Glutes', 'Lats', 'Erector Spinae'],
    equipment: 'Barbell & Plates',
    difficulty: 'Intermediate',
    instructions: [
      'Stand with feet hip-width apart under loaded barbell.',
      'Hinge at hips, grip bar shoulder-width, flatten lower back, and pull chest up.',
      'Drive through floor with legs, locking hips and shoulders out simultaneously.',
      'Perform 3-4 heavy sets of 5-8 reps.'
    ],
    fatBurningTip: 'The deadlift is the king of posterior chain exercises—burning high calories due to whole-body motor unit recruitment.',
  },
  {
    id: 'ex-4',
    title: 'Jump Rope High-Speed Intervals',
    category: 'cardio',
    met: 12.0,
    muscleGroups: ['Calves', 'Shoulders', 'Forearms', 'Core'],
    equipment: 'Jump Rope',
    difficulty: 'Intermediate',
    instructions: [
      'Hold rope handles loosely with elbows near ribs.',
      'Jump on balls of feet barely 1 inch off ground.',
      'Maintain steady tempo for 1 minute, rest 30 seconds.',
      'Complete 10 total rounds.'
    ],
    fatBurningTip: 'Jumping rope at 120 RPM burns up to 13 calories per minute, making it one of the highest MET cardio options available.',
  },
  {
    id: 'ex-5',
    title: 'Kettlebell Swings',
    category: 'hiit',
    met: 9.8,
    muscleGroups: ['Glutes', 'Hamstrings', 'Shoulders', 'Abdominals'],
    equipment: 'Kettlebell',
    difficulty: 'Intermediate',
    instructions: [
      'Stand feet wider than hips, kettlebell on floor in front.',
      'Hinge at hips, grab handle, hike kettlebell between legs.',
      'Snap hips forward explosively to drive kettlebell to chest height.',
      'Perform 5 sets of 20 rapid reps.'
    ],
    fatBurningTip: 'Dynamic hip snaps build powerful glutes while creating a cardiovascular challenge comparable to rowing or uphill running.',
  },
  {
    id: 'ex-6',
    title: 'Rowing Machine Power Laps',
    category: 'cardio',
    met: 8.5,
    muscleGroups: ['Lats', 'Rhomboids', 'Legs', 'Biceps'],
    equipment: 'Ergometer Rowing Machine',
    difficulty: 'Beginner',
    instructions: [
      'Straps snug around feet, push with legs first, then lean back slightly, then pull handle to sternum.',
      'Reverse motion smoothly: extend arms, hinge torso, bend knees.',
      'Aim for a 500m split time under 2 minutes.',
      'Row 2,000 meters or 4x500m sprints.'
    ],
    fatBurningTip: 'Rowing engages 85% of your bodys muscle mass without high impact on knee or ankle joints.',
  },
  {
    id: 'ex-7',
    title: 'Dumbbell Incline Bench Press',
    category: 'strength',
    met: 5.5,
    muscleGroups: ['Upper Chest', 'Anterior Deltoids', 'Triceps'],
    equipment: 'Incline Bench & Dumbbells',
    difficulty: 'Intermediate',
    instructions: [
      'Set bench to 30-degree incline.',
      'Press dumbbells directly over chest, slowly lower until dumbbells reach chest level.',
      'Press back up forcefully while keeping shoulder blades retracted.',
      '3-4 sets of 10-12 reps.'
    ],
    fatBurningTip: 'Incline press maximizes upper pectoral recruitment for a full, sculpted chest aesthetic while burning solid lifting energy.',
  },
  {
    id: 'ex-8',
    title: 'Incline Treadmill Power Walk',
    category: 'cardio',
    met: 6.5,
    muscleGroups: ['Calves', 'Glutes', 'Hamstrings'],
    equipment: 'Treadmill',
    difficulty: 'Beginner',
    instructions: [
      'Set treadmill incline to 10-12% and speed to 3.0-3.5 mph.',
      'Walk briskly without holding onto side handrails to engage core stabilization.',
      'Maintain steady breathing for 30 to 45 minutes.'
    ],
    fatBurningTip: 'Low-Impact Steady State (LISS) incline walking burns a high percentage of fat calories directly while preserving hard-earned muscle.',
  },
  {
    id: 'ex-9',
    title: 'Hanging Leg Raises',
    category: 'core',
    met: 4.5,
    muscleGroups: ['Rectus Abdominis', 'Hip Flexors', 'Grip Strength'],
    equipment: 'Pull-up Bar',
    difficulty: 'Intermediate',
    instructions: [
      'Grip pull-up bar firmly with arms extended.',
      'Keep legs straight or slightly bent, raise feet until parallel with hips without swinging torso.',
      'Pause at top for 1 second and slowly control the descent.',
      'Perform 4 sets of 12-15 reps.'
    ],
    fatBurningTip: 'Controlling the eccentric lower phase tightens lower abs and builds functional grip power.',
  },
  {
    id: 'ex-10',
    title: 'Dynamic Yoga Flow & Mobility',
    category: 'mobility',
    met: 3.5,
    muscleGroups: ['Full Body Flexors', 'Spine', 'Hips', 'Shoulders'],
    equipment: 'Yoga Mat',
    difficulty: 'Beginner',
    instructions: [
      'Flow smoothly from Downward Dog to Cobra position.',
      'Hold World Greatest Stretch for 30 seconds per side.',
      'Focus on deep diaphragm nasal breathing for 20 minutes.'
    ],
    fatBurningTip: 'Reduces cortisol (stress hormone) levels, preventing stress-induced belly fat storage and speeding up recovery.',
  }
];
