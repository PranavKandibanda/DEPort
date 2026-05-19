export const units = [
  {
    id: 'unit-1',
    tag: 'Unit 1',
    title: 'Foundations in Electronics',
    summary:
      'Build the language of electronics through voltage, current, resistance, breadboarding, and timing circuits.',
    topics: ['Analog vs. Digital', 'Ohm’s Law', 'Series / Parallel Circuits', 'Breadboarding', '555 Timer Circuits'],
  },
  {
    id: 'unit-2',
    tag: 'Unit 2',
    title: 'Combinational Logic',
    summary:
      'Model logic with truth tables and Boolean algebra, then simplify and implement designs using universal gates and PLDs.',
    topics: [
      'AOI Gates',
      'Truth Tables',
      'Boolean Algebra',
      'K-Maps',
      'NAND / NOR Only Logic',
      'PLDs / Vivado',
    ],
  },
  {
    id: 'unit-3',
    tag: 'Unit 3',
    title: 'Sequential Logic',
    summary:
      'Introduce memory, timing, and count progression with latches, flip-flops, clocks, and counter design.',
    topics: ['Latches & Flip-Flops', 'D and J/K Devices', 'Clock Signals', 'Ripple Counters', 'Synchronous Counters'],
  },
  {
    id: 'unit-4',
    tag: 'Unit 4',
    title: 'Controlling Real-World Systems',
    summary:
      'Connect logic design to real inputs and outputs with state machines, sensors, actuators, and embedded control.',
    topics: ['State Machines', 'State Diagrams', 'Transition Tables', 'Microcontrollers', 'Sensors & Actuators'],
  },
]

export const projects = [
  {
    title: 'Random Number Generator',
    unit: 'Unit 1',
    objective:
      'Use timing and oscillation concepts to create a simple random-number style output circuit and analyze its behavior.',
    tools: '555 Timer, Multisim',
    image: '/assets/images/distance-code.svg',
  },
  {
    title: 'Fireplace Control Circuit',
    unit: 'Unit 2',
    objective:
      'Convert a design brief into minimized logic with K-maps and NAND-only implementation for a compact control solution.',
    tools: 'K-Maps, NAND-only Optimization',
    image: '/assets/images/escape-room-diagram.svg',
  },
  {
    title: 'Now Serving Deli Display',
    unit: 'Unit 3',
    objective:
      'Drive a numbered queue display with counter logic that updates reliably through asynchronous and synchronous sequencing.',
    tools: 'Asynchronous / Synchronous Counters',
  },
  {
    title: 'Escape Room Challenge',
    unit: 'Unit 4',
    objective:
      'Coordinate sensors, logic, and motion control to build a puzzle experience that responds to user actions.',
    tools: 'State Machines, Microcontrollers, Servos',
  },
]

export const resources = [
  'PLTW Digital Electronics notes and labs',
  'Truth table and K-map reference sheets',
  'Multisim / circuit simulation practice',
  'Xilinx Vivado workflow notes',
  'Embedded systems and microcontroller reference examples',
]