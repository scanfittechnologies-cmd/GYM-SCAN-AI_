import { MachineExercise } from '../types';

export const MACHINE_EXERCISES_MAP: Record<string, MachineExercise[]> = {
  'incline-smith-machine': [
    {
      id: 'incline-smith-press-standard',
      name: 'Incline Smith Machine Press',
      mainMuscle: 'Upper Chest, Front Delts & Triceps',
      secondaryMuscles: ['Anterior Deltoids', 'Triceps Brachii'],
      description: 'Guided vertical-track incline barbell press targeting the clavicular upper chest with built-in safety hooks.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Set bench to a 30–45° incline centered under the Smith barbell.',
        'Lock both bottom safety stops just below your lowest chest press position.',
        'Grip slightly wider than shoulder width and rotate wrists to unhook.'
      ],
      movementSteps: [
        'Lower the bar slowly over 3 seconds to your upper chest / collarbone.',
        'Press upward forcefully along the vertical guide rails without locking elbows.',
        'Twist wrists forward to engage frame safety hooks at the end of your set.'
      ],
      breathingCues: 'Inhale on the controlled 3-second descent; exhale as you press upward.',
      commonMistakes: [
        {
          mistake: 'Setting the bench angle above 45 degrees',
          fix: 'Keep the bench at 30–45° so upper pectorals take the primary load instead of front delts.',
          correction: 'Keep the bench at 30–45° so upper pectorals take the primary load instead of front delts.'
        }
      ],
      safetyReminder: 'Always confirm both safety hooks are locked on the frame pegs before releasing the bar.'
    }
  ],
  'barbell-bench-press': [
    {
      id: 'barbell-bench-press-standard',
      name: 'Standard Barbell Bench Press',
      mainMuscle: 'Mid Chest, Front Delts & Triceps',
      secondaryMuscles: ['Anterior Deltoids', 'Triceps Brachii', 'Core Stabilizers'],
      description: 'Foundational free-weight compound press building mid-chest mass, lockout power, and upper-body strength.',
      difficulty: 'Intermediate',
      setupGuidance: [
        'Set rack J-hooks so you can unrack with a slight bend in your elbows.',
        'Secure plates with collars on both ends of the Olympic barbell.',
        'Plant feet flat, retract shoulder blades into the bench, and align eyes under the bar.'
      ],
      movementSteps: [
        'Unrack cleanly and position the bar over your mid-chest.',
        'Lower under control to your mid-sternum with elbows tucked ~45° from your torso.',
        'Drive feet into the floor and press the bar back up over your shoulders.'
      ],
      breathingCues: 'Inhale as you lower the barbell to mid-chest; exhale powerfully as you press up.',
      commonMistakes: [
        {
          mistake: 'Flaring elbows out to 90 degrees or bouncing off the chest',
          fix: 'Keep elbows tucked ~45° and touch the chest lightly under control before pressing.',
          correction: 'Keep elbows tucked ~45° and touch the chest lightly under control before pressing.'
        }
      ],
      safetyReminder: 'Use collars on both sides and train with a spotter or safety arms on heavy sets.'
    }
  ],
  'seated-chest-press': [
    {
      id: 'chest-press-standard',
      name: 'Standard Horizontal Chest Press',
      mainMuscle: 'Pectoralis Major (Mid Chest)',
      secondaryMuscles: ['Anterior Deltoids', 'Triceps Brachii'],
      description: 'The foundational horizontal press focusing on overall chest strength and pushing power.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Set seat height so handles line up with mid-chest / nipple line.',
        'Choose starter weight with magnetic pin.',
        'Keep spine neutral and feet flat on the gym floor.'
      ],
      movementSteps: [
        'Exhale and push handles forward smoothly until arms are extended.',
        'Squeeze chest muscles for 1 second at full extension.',
        'Inhale and control the descent back over 3 seconds.'
      ],
      breathingCues: 'Exhale while pressing handles away from body; inhale while returning to chest stretch.',
      commonMistakes: [
        {
          mistake: 'Flaring elbows outward at 90 degrees',
          fix: 'Keep elbows tucked at 45-60 degrees from your torso.',
          correction: 'Keep elbows tucked at 45-60 degrees from your torso.'
        }
      ],
      safetyReminder: 'Keep your lower back against the back pad; do not arch aggressively.'
    },
    {
      id: 'chest-press-neutral-grip',
      name: 'Neutral Grip Chest Press',
      mainMuscle: 'Pectoralis Major (Inner/Mid Fibers)',
      secondaryMuscles: ['Triceps Brachii', 'Front Delts'],
      description: 'Uses vertical handles to reduce shoulder strain and emphasize triceps and lower pec recruitment.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Grasp vertical parallel handles with wrists straight.',
        'Retract shoulder blades back into the pad.'
      ],
      movementSteps: [
        'Drive elbows forward in a close-grip pressing pattern.',
        'Lock in upper body tension without shrugging shoulders.'
      ],
      breathingCues: 'Exhale on press, inhale on controlled descent.',
      commonMistakes: [
        {
          mistake: 'Bending wrists backwards',
          fix: 'Keep knuckles pointing forward and wrists rigid.',
          correction: 'Keep knuckles pointing forward and wrists rigid.'
        }
      ],
      safetyReminder: 'Excellent shoulder-friendly variation if horizontal grips cause shoulder impingement.'
    }
  ],
  'lat-pulldown': [
    {
      id: 'lat-pulldown-wide',
      name: 'Wide-Grip Front Lat Pulldown',
      mainMuscle: 'Latissimus Dorsi (Back Width)',
      secondaryMuscles: ['Biceps Brachii', 'Rhomboids', 'Rear Delts'],
      description: 'The standard vertical pulling movement for developing upper back width and posture.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Lock thigh pads firmly over your legs.',
        'Grip bar slightly wider than shoulder width with overhand grip.',
        'Sit tall with slight 10-15 degree backward lean.'
      ],
      movementSteps: [
        'Depress shoulder blades down before bending arms.',
        'Pull bar down smoothly to upper chest level.',
        'Hold for 1 count and return slowly overhead.'
      ],
      breathingCues: 'Exhale as you pull down to chest; inhale as bar ascends.',
      commonMistakes: [
        {
          mistake: 'Pulling bar behind the neck',
          fix: 'Always pull in front to upper chest to safeguard cervical spine and rotator cuff.',
          correction: 'Always pull in front to upper chest to safeguard cervical spine and rotator cuff.'
        }
      ],
      safetyReminder: 'Never release the bar abruptly at the top of the repetition.'
    },
    {
      id: 'lat-pulldown-close-grip',
      name: 'Close-Grip Underhand Pulldown',
      mainMuscle: 'Lower Lats & Biceps',
      secondaryMuscles: ['Biceps Brachii', 'Middle Traps'],
      description: 'Underhand reverse grip emphasizes lower lats and provides high bicep activation.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Grip bar shoulder-width with palms facing you (supinated).',
        'Secure thighs under roller pads.'
      ],
      movementSteps: [
        'Pull bar down into collarbone while driving elbows down into ribs.',
        'Resist bar back to full overhead extension.'
      ],
      breathingCues: 'Exhale down, inhale up.',
      commonMistakes: [
        {
          mistake: 'Swinging torso excessively',
          fix: 'Keep torso stationary and pull with back muscles.',
          correction: 'Keep torso stationary and pull with back muscles.'
        }
      ],
      safetyReminder: 'Maintain a soft wrist position to avoid forearm tendonitis.'
    }
  ],
  '45-leg-press': [
    {
      id: 'leg-press-standard',
      name: 'Standard Stance 45° Leg Press',
      mainMuscle: 'Quadriceps & Gluteus Maximus',
      secondaryMuscles: ['Hamstrings', 'Calves'],
      description: 'Heavy compound lower body press providing massive leg development without direct spinal compression.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Place feet shoulder-width apart in center of sled platform.',
        'Keep lower back and tailbone pressed flush into backrest.',
        'Disengage side safety lock handles.'
      ],
      movementSteps: [
        'Lower sled slowly until knees reach 90 degrees.',
        'Drive through mid-foot and heels to push sled up.',
        'Stop just before full knee lockout (maintain soft micro-bend).'
      ],
      breathingCues: 'Inhale while lowering sled down; exhale while driving sled upward.',
      commonMistakes: [
        {
          mistake: 'Hyperextending and slamming knees locked out',
          fix: 'CRITICAL: Never lock knees straight under load; always keep a soft bend at the top.',
          correction: 'CRITICAL: Never lock knees straight under load; always keep a soft bend at the top.'
        }
      ],
      safetyReminder: 'Always re-engage safety handles before taking feet off the platform.'
    },
    {
      id: 'leg-press-high-stance',
      name: 'High Foot Placement Leg Press',
      mainMuscle: 'Glutes & Hamstrings',
      secondaryMuscles: ['Quadriceps', 'Adductors'],
      description: 'Placing feet higher on the footplate increases hip flexion, shifting emphasis to posterior chain.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Place feet near top edge of sled platform, shoulder-width apart.',
        'Ensure heels stay grounded on the plate.'
      ],
      movementSteps: [
        'Descend with knees tracking in line with toes.',
        'Push firmly through heels to return sled.'
      ],
      breathingCues: 'Inhale on descent, exhale on drive.',
      commonMistakes: [
        {
          mistake: 'Allowing heels to peel off platform',
          fix: 'Keep entire foot planted firmly to protect knees.',
          correction: 'Keep entire foot planted firmly to protect knees.'
        }
      ],
      safetyReminder: 'Do not allow tailbone to tuck or round off seat pad at bottom.'
    }
  ],
  'seated-cable-row': [
    {
      id: 'cable-row-v-grip',
      name: 'V-Bar Seated Cable Row',
      mainMuscle: 'Rhomboids, Lats & Mid-Back',
      secondaryMuscles: ['Biceps', 'Erector Spinae'],
      description: 'Horizontal pulling exercise essential for mid-back thickness and upright posture.',
      difficulty: 'Beginner',
      setupGuidance: [
        'Attach V-handle to low cable pulley.',
        'Place feet on footrests with knees slightly bent.',
        'Sit upright with proud chest.'
      ],
      movementSteps: [
        'Pull handle into lower abdomen / navel.',
        'Pinch shoulder blades together for 1 second.',
        'Extend arms forward slowly with straight spine.'
      ],
      breathingCues: 'Exhale while pulling into navel; inhale while extending arms.',
      commonMistakes: [
        {
          mistake: 'Rounding lower back while reaching forward',
          fix: 'Keep core tight and maintain natural spinal arch.',
          correction: 'Keep core tight and maintain natural spinal arch.'
        }
      ],
      safetyReminder: 'Bend knees when retrieving or releasing handle.'
    }
  ]
};

// Fallback generator for machines without custom explicit exercises
export const getExercisesForMachine = (machineId: string, machineName: string, category: string): MachineExercise[] => {
  if (MACHINE_EXERCISES_MAP[machineId]) {
    return MACHINE_EXERCISES_MAP[machineId];
  }

  return [
    {
      id: `${machineId}-standard`,
      name: `Standard ${machineName}`,
      mainMuscle: `${category} Muscle Group`,
      secondaryMuscles: ['Stabilizers'],
      description: `Primary guided exercise variation on the ${machineName}.`,
      difficulty: 'Beginner',
      setupGuidance: [
        'Adjust seat and pivot pads to align with your body joints.',
        'Select manageable resistance on weight stack pin.',
        'Maintain stable contact with backrest or chest pad.'
      ],
      movementSteps: [
        'Perform the motion smoothly through full range of motion.',
        'Pause at peak contraction for 1 second.',
        'Resist weight back to start over 3 seconds.'
      ],
      breathingCues: 'Exhale on exertion, inhale on the eccentric return phase.',
      commonMistakes: [
        {
          mistake: 'Using momentum or jerking the weight stack',
          fix: 'Use deliberate, slow cadence to isolate the target muscles.',
          correction: 'Use deliberate, slow cadence to isolate the target muscles.'
        }
      ],
      safetyReminder: 'Start with light weight to test alignment before adding resistance.'
    }
  ];
};
