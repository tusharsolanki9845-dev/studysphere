import type { PyqPaper, StudyNote, Subject } from './types';

type AktuSubjectDefinition = {
  code: string;
  name: string;
  courseId: string;
  branchIds: string[];
  semester: number;
  credits: number;
  category: Subject['category'];
  summary: string;
  units: [string, string, string, string, string];
};

const RAW_AKTU_SUBJECTS: AktuSubjectDefinition[] = [
  { code: 'BCS602', name: 'Compiler Design', courseId: 'course-aktu-btech', branchIds: ['br-cse', 'br-it'], semester: 6, credits: 4, category: 'Core', summary: 'Lexical analysis, parsing, semantic analysis, intermediate code, optimization, and code generation.', units: ['Lexical Analysis', 'Syntax Analysis', 'Semantic Analysis', 'Intermediate Code and Optimization', 'Code Generation'] },
  { code: 'BCS604', name: 'Machine Learning', courseId: 'course-aktu-btech', branchIds: ['br-cse', 'br-it'], semester: 6, credits: 4, category: 'Core', summary: 'Supervised and unsupervised learning, model evaluation, dimensionality reduction, and neural networks.', units: ['Learning Fundamentals', 'Regression and Classification', 'Unsupervised Learning', 'Model Evaluation and Ensembles', 'Neural Networks'] },
  { code: 'BCS702', name: 'Information Security', courseId: 'course-aktu-btech', branchIds: ['br-cse', 'br-it'], semester: 7, credits: 4, category: 'Core', summary: 'Cryptography, network security, access control, vulnerabilities, and secure system design.', units: ['Security Foundations', 'Symmetric and Public-Key Cryptography', 'Authentication and Access Control', 'Network and Web Security', 'Security Engineering'] },
  { code: 'BCS703', name: 'Artificial Intelligence', courseId: 'course-aktu-btech', branchIds: ['br-cse', 'br-it'], semester: 7, credits: 4, category: 'Core', summary: 'Search, knowledge representation, probabilistic reasoning, planning, and intelligent agents.', units: ['Intelligent Agents', 'Search and Constraint Satisfaction', 'Knowledge Representation', 'Planning and Uncertainty', 'Natural Language and Learning'] },
  { code: 'BEC601', name: 'Digital Signal Processing', courseId: 'course-aktu-btech', branchIds: ['br-ece', 'br-ee'], semester: 6, credits: 4, category: 'Core', summary: 'Discrete-time signals, Z-transform, FFT, FIR/IIR filters, and digital filter implementation.', units: ['Discrete-Time Signals', 'Z-Transform and Frequency Response', 'Discrete Fourier Transform', 'Digital Filter Design', 'FFT and Applications'] },
  { code: 'BEC701', name: 'VLSI Design', courseId: 'course-aktu-btech', branchIds: ['br-ece', 'br-ee'], semester: 7, credits: 4, category: 'Core', summary: 'MOS scaling, CMOS logic, fabrication, timing, layout, and low-power VLSI design.', units: ['MOS Devices', 'CMOS Inverter and Logic', 'Logic and Interconnect Delay', 'Fabrication and Layout', 'VLSI Timing and Power'] },
  { code: 'BEC801', name: 'Embedded and IoT Systems', courseId: 'course-aktu-btech', branchIds: ['br-ece', 'br-ee'], semester: 8, credits: 4, category: 'Elective', summary: 'Microcontrollers, real-time operating systems, sensors, communication protocols, and IoT architecture.', units: ['Embedded Architecture', 'Microcontroller Programming', 'RTOS and Scheduling', 'Sensors and Interfaces', 'IoT Communication and Security'] },
  { code: 'BEE601', name: 'Power System Analysis', courseId: 'course-aktu-btech', branchIds: ['br-ee'], semester: 6, credits: 4, category: 'Core', summary: 'Power system components, load flow, fault analysis, stability, and protection fundamentals.', units: ['Power System Components', 'Per-Unit Systems and Load Flow', 'Symmetrical Faults', 'Unsymmetrical Faults', 'Stability and Protection'] },
  { code: 'BEE701', name: 'Control Systems', courseId: 'course-aktu-btech', branchIds: ['br-ee', 'br-ece'], semester: 7, credits: 4, category: 'Core', summary: 'Transfer functions, block diagrams, time/frequency response, stability, and controller design.', units: ['Mathematical Modelling', 'Time-Domain Response', 'Root Locus', 'Frequency-Domain Analysis', 'Compensators and State-Space'] },
  { code: 'BEE801', name: 'Power Electronics', courseId: 'course-aktu-btech', branchIds: ['br-ee'], semester: 8, credits: 4, category: 'Core', summary: 'Power semiconductor devices, rectifiers, choppers, inverters, and AC-DC conversion systems.', units: ['Power Devices', 'Phase-Controlled Rectifiers', 'DC-DC Converters', 'Inverters', 'Motor Drives and Applications'] },
  { code: 'BME601', name: 'Manufacturing and Industrial Engineering', courseId: 'course-aktu-btech', branchIds: ['br-me'], semester: 6, credits: 4, category: 'Core', summary: 'Machining, forming, casting, metrology, plant layout, and production planning.', units: ['Casting and Forming', 'Machining and Tooling', 'Welding and Surface Processes', 'Metrology and Inspection', 'Production Planning'] },
  { code: 'BME701', name: 'Refrigeration and Air Conditioning', courseId: 'course-aktu-btech', branchIds: ['br-me'], semester: 7, credits: 4, category: 'Core', summary: 'Vapour compression and absorption systems, psychrometry, load calculation, and HVAC components.', units: ['Refrigeration Cycles', 'Refrigerants and Compressors', 'Psychrometry', 'Cooling Load Calculation', 'Air Distribution and HVAC'] },
  { code: 'BME801', name: 'CAD, CAM and Machine Design', courseId: 'course-aktu-btech', branchIds: ['br-me'], semester: 8, credits: 4, category: 'Core', summary: 'Geometric modelling, CAD/CAM integration, NC machining, machine design principles, and fatigue.', units: ['CAD Geometry', 'Computer-Aided Manufacturing', 'NC and CNC Systems', 'Machine Elements', 'Fatigue and Design'] },
  { code: 'BCE601', name: 'Geotechnical Engineering', courseId: 'course-aktu-btech', branchIds: ['br-ce'], semester: 6, credits: 4, category: 'Core', summary: 'Soil classification, compaction, seepage, consolidation, shear strength, and foundation design.', units: ['Soil Classification', 'Compaction and Seepage', 'Effective Stress and Consolidation', 'Shear Strength', 'Foundations and Earth Pressure'] },
  { code: 'BCE701', name: 'Transportation Engineering', courseId: 'course-aktu-btech', branchIds: ['br-ce'], semester: 7, credits: 4, category: 'Core', summary: 'Highway planning, geometric design, traffic engineering, pavement design, and railways.', units: ['Transportation Planning', 'Highway Geometric Design', 'Traffic Engineering', 'Pavement Materials and Design', 'Railways and Airports'] },
  { code: 'BCE801', name: 'Environmental Engineering', courseId: 'course-aktu-btech', branchIds: ['br-ce'], semester: 8, credits: 4, category: 'Core', summary: 'Water and wastewater treatment, air pollution, solid waste management, and environmental assessment.', units: ['Water Quality', 'Water Treatment', 'Wastewater Treatment', 'Air and Noise Pollution', 'Solid Waste and EIA'] },
  { code: 'BCA201', name: 'Database Systems and SQL', courseId: 'course-bca', branchIds: ['br-bca-core', 'br-bca-ds'], semester: 2, credits: 4, category: 'Core', summary: 'ER modelling, relational algebra, SQL, normalization, transactions, and basic database administration.', units: ['Database Concepts', 'ER and Relational Modelling', 'SQL and Querying', 'Normalization and Transactions', 'Database Administration'] },
  { code: 'BCA401', name: 'Database Management Systems & SQL', courseId: 'course-bca', branchIds: ['br-bca-core', 'br-bca-ds'], semester: 4, credits: 4, category: 'Core', summary: 'SQL design, relational theory, normalization, transactions, indexing, and backup/recovery.', units: ['Relational Foundations', 'SQL and Constraints', 'Normalization', 'Transactions and Concurrency', 'Indexing and Recovery'] },
  { code: 'BCA601', name: 'Software Project and Testing', courseId: 'course-bca', branchIds: ['br-bca-core', 'br-bca-ds'], semester: 6, credits: 4, category: 'Core', summary: 'Software lifecycle, requirements, agile practice, testing levels, quality assurance, and project delivery.', units: ['Software Processes', 'Requirements and Planning', 'Agile and Configuration', 'Testing Strategies', 'Project Monitoring and Delivery'] },
  { code: 'KCA201', name: 'Data Structures & Analysis of Algorithms', courseId: 'course-mca', branchIds: ['br-mca-se', 'br-mca-ai'], semester: 2, credits: 4, category: 'Core', summary: 'Abstract data types, trees, graphs, sorting, searching, complexity, and algorithm design techniques.', units: ['Complexity and Arrays', 'Linked Lists and Stacks', 'Trees and Hashing', 'Graphs and Sorting', 'Greedy, Divide-and-Conquer and Dynamic Programming'] },
  { code: 'KCA302', name: 'Advanced Database Systems', courseId: 'course-mca', branchIds: ['br-mca-se', 'br-mca-ai'], semester: 3, credits: 4, category: 'Core', summary: 'Advanced SQL, query optimization, transactions, distributed databases, and NoSQL foundations.', units: ['Advanced SQL', 'Query Processing and Optimization', 'Transactions and Concurrency', 'Distributed Databases', 'NoSQL and Data Warehousing'] },
  { code: 'KCA401', name: 'Cloud Computing and DevOps', courseId: 'course-mca', branchIds: ['br-mca-se', 'br-mca-ai'], semester: 4, credits: 4, category: 'Core', summary: 'Cloud service models, virtualization, containers, CI/CD, observability, and deployment automation.', units: ['Cloud Models', 'Virtualization and Containers', 'Distributed Cloud Systems', 'CI/CD and Infrastructure as Code', 'Security and Monitoring'] },
  { code: 'KMBN301', name: 'Human Resource and Strategic Management', courseId: 'course-mba', branchIds: ['br-mba-fin', 'br-mba-mkt'], semester: 3, credits: 4, category: 'Core', summary: 'HR planning, recruitment, performance, leadership, strategy formulation, and implementation.', units: ['Strategic Management', 'HR Planning and Recruitment', 'Performance and Development', 'Organizational Leadership', 'Change and Strategy Implementation'] },
  { code: 'KMBN401', name: 'Business Analytics and Decision Making', courseId: 'course-mba', branchIds: ['br-mba-fin', 'br-mba-mkt'], semester: 4, credits: 4, category: 'Core', summary: 'Decision models, descriptive and predictive analytics, dashboards, forecasting, and data ethics.', units: ['Decision Frameworks', 'Descriptive Analytics', 'Predictive Analytics', 'Forecasting and Optimization', 'Analytics Governance'] },
];

export const AKTU_EXPANDED_SUBJECTS: Subject[] = RAW_AKTU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  return {
    id: `sub-${slug}`,
    code: def.code,
    name: def.name,
    universityId: 'uni-aktu',
    courseId: def.courseId,
    branchIds: def.branchIds,
    semester: def.semester,
    credits: def.credits,
    category: def.category,
    summary: def.summary,
    units: def.units.map((title, index) => ({
      id: `u-${slug}-${index + 1}`,
      unitNumber: index + 1,
      title,
      topics: [
        { id: `t-${slug}-${index + 1}-1`, title: `Definitions and scope of ${title}` },
        { id: `t-${slug}-${index + 1}-2`, title: `Key principles, methods, and diagrams for ${title}` },
        { id: `t-${slug}-${index + 1}-3`, title: `Applications and exam-oriented numerical or analytical problems` },
      ],
    })),
  };
});

export const AKTU_EXPANDED_NOTES: StudyNote[] = RAW_AKTU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  const unitSections = def.units
    .map((title, index) => `## Unit ${index + 1}: ${title}\n- Review the formal definitions and governing principles.\n- Draw labelled diagrams or process flows where applicable.\n- Work one numerical or analytical example and verify units and assumptions.`)
    .join('\n\n');
  return {
    id: `note-${slug}-complete`,
    title: `${def.code} Complete Units 1–5 Revision Guide`,
    subjectCode: def.code,
    authorName: 'StudySphere Editorial Team',
    license: 'Original StudySphere',
    summary: `Original exam-oriented revision guide for ${def.name} covering definitions, methods, diagrams, and application-oriented review points.`,
    contentMarkdown: `# ${def.code} — ${def.name}\n\n${def.summary}\n\n## Exam Strategy\n- Start with a precise definition.\n- State assumptions and use a labelled diagram where relevant.\n- Show formulas and substitutions clearly, then verify the final result.\n\n${unitSections}\n\n## Final Revision Checklist\n- Revise all five unit objectives.\n- Solve at least one short and one long question per unit.\n- Recheck terminology, units, edge cases, and standard notations.`,
    featured: def.code === 'BCS602' || def.code === 'BEE601' || def.code === 'BCA601',
    publishedAt: '2026-12-07',
  };
});

export const AKTU_EXPANDED_PYQS: PyqPaper[] = RAW_AKTU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  return {
    id: `pyq-${slug}-2026`,
    title: `${def.code} ${def.name} — 70-Mark Practice Blueprint`,
    subjectCode: def.code,
    examYear: 2026,
    examSession: def.semester % 2 === 1 ? 'Odd Semester' : 'Even Semester',
    paperType: 'Original Practice Blueprint',
    authorNote: `Original practice paper for ${def.name}. Questions are newly written and not copied from an official AKTU question paper.`,
    durationMinutes: 180,
    maxMarks: 70,
    featured: def.code === 'BCS602' || def.code === 'BEE601' || def.code === 'BCA601',
    publishedAt: '2026-12-07',
    sections: [
      {
        name: 'Section A — Short Answer (7 × 2 = 14 Marks)',
        instruction: 'Attempt all questions briefly.',
        questions: def.units.map((title, index) => ({
          number: `Q1(${String.fromCharCode(97 + index)})`,
          text: `Define or compare the key concept from ${title}.`,
          marks: 2,
          unitNumber: index + 1,
        })).concat([{ number: 'Q1(f)', text: `State two practical applications of ${def.name}.`, marks: 2, unitNumber: 5 }, { number: 'Q1(g)', text: 'Explain one common exam mistake and its correction.', marks: 2, unitNumber: 5 }]),
      },
      {
        name: 'Section B — Long Answer (Attempt Any 3 × 7 = 21 Marks)',
        instruction: 'Answer any three questions from this section.',
        questions: def.units.slice(0, 3).map((title, index) => ({
          number: `Q2(${String.fromCharCode(97 + index)})`,
          text: `Explain ${title}, including a worked example or labelled diagram.`,
          marks: 7,
          unitNumber: index + 1,
        })),
      },
      {
        name: 'Section C — Analytical/Application (5 × 7 = 35 Marks)',
        instruction: 'Attempt five questions for 35 marks.',
        questions: [
          { number: 'Q3(a)', text: `Develop a complete conceptual solution for an application involving ${def.units[0]} and ${def.units[1]} under practical constraints.`, marks: 7, unitNumber: 1 },
          { number: 'Q3(b)', text: `Analyse a problem that combines ${def.units[1]} with ${def.units[2]}, showing assumptions and verification.`, marks: 7, unitNumber: 2 },
          { number: 'Q3(c)', text: `Compare suitable methods for ${def.units[2]} and justify the best method for a stated scenario.`, marks: 7, unitNumber: 3 },
          { number: 'Q3(d)', text: `Design a structured solution using ${def.units[3]} and discuss one limitation of the approach.`, marks: 7, unitNumber: 4 },
          { number: 'Q3(e)', text: `Case-study: apply ${def.units[4]} to solve a realistic problem and evaluate the result.`, marks: 7, unitNumber: 5 },
        ],
      },
    ],
  };
});
