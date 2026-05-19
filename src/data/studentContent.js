export const sampleReflections = [
  "I could have prototyped on the breadboard earlier to catch wiring errors sooner.",
  "I should've written smaller test cases for my combinational logic before combining modules.",
  "Pairing with a classmate during debugging helped me see assumptions I missed.",
]

export const adviceBullets = [
  'Start each lab by sketching the expected signal flow and labeling pins.',
  'Keep a one-page lab notebook with test steps and observed behavior.',
  'Use simulation (Multisim) before building on the breadboard to catch logic mistakes.',
  'When debugging, isolate one section at a time and verify inputs/outputs.',
  'Practice boolean simplification with small K-Map problems daily.',
]

export const faqs = [
  {
    q: 'What tools should I practice with before labs?',
    a: 'Familiarize yourself with Multisim, basic breadboarding kits, and a logic probe or multimeter. Practice simple circuits and simulations before the lab session.',
  },
  {
    q: 'How do I approach a large project like the Escape Room Challenge?',
    a: 'Break the problem into states and smaller modules (sensor input handling, state transitions, output control). Implement and test modules independently before integrating.',
  },
  {
    q: 'What common mistakes should I watch for in combinational logic?',
    a: 'Watch out for omitted terms in truth tables, incorrect simplifications, and mis-wired inputs. Always confirm truth tables with test vectors.',
  },
  {
    q: 'Can I use microcontrollers for every project?',
    a: 'Microcontrollers are powerful but may be overkill for purely combinational designs. Use them when you need stateful behavior, complex timing, or sensor integration.',
  },
]
