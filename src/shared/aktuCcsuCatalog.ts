import type {
  Branch,
  Course,
  PyqPaper,
  StudyNote,
  Subject,
  University,
} from './types';

export const CCSU_UNIVERSITY: University = {
  id: 'uni-ccsu',
  slug: 'ccsu',
  name: 'Chaudhary Charan Singh University, Meerut',
  shortName: 'CCSU',
  type: 'state-university',
  state: 'Uttar Pradesh',
  city: 'Meerut',
  status: 'active',
  description:
    'Active NEP-2020 and professional university hub covering B.A., B.Sc., B.Com., BBA, BCA, LL.B., B.A. LL.B., B.Ed., B.Tech (SCRIET), M.A., M.Sc., M.Com., MBA, and MCA with structured unit syllabi, original study guides, and 70-mark practice blueprints. StudySphere is independent and not affiliated with CCSU.',
  officialDomain: 'ccsuniversity.ac.in',
};

export const AKTU_EXTRA_COURSES: Course[] = [
  {
    id: 'course-aktu-mtech',
    slug: 'aktu-mtech',
    universityId: 'uni-aktu',
    name: 'Master of Technology',
    shortName: 'M.Tech',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'AKTU two-year postgraduate engineering programme covering CSE & AI, VLSI Design, and Power Systems with research methodology and advanced core electives.',
  },
  {
    id: 'course-aktu-mpharm',
    slug: 'aktu-mpharm',
    universityId: 'uni-aktu',
    name: 'Master of Pharmacy',
    shortName: 'M.Pharm',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'AKTU PCI-aligned postgraduate pharmacy programme covering Pharmaceutics, Pharmacology, analytical instrumentation, and drug delivery research.',
  },
  {
    id: 'course-aktu-barch',
    slug: 'aktu-barch',
    universityId: 'uni-aktu',
    name: 'Bachelor of Architecture',
    shortName: 'B.Arch',
    degreeLevel: 'Undergraduate',
    durationYears: 5,
    totalSemesters: 10,
    description:
      'AKTU five-year COA-aligned architecture programme covering studio design, building construction, climatology, and architectural history.',
  },
  {
    id: 'course-aktu-bhmct',
    slug: 'aktu-bhmct',
    universityId: 'uni-aktu',
    name: 'Bachelor of Hotel Management & Catering Technology',
    shortName: 'BHMCT',
    degreeLevel: 'Undergraduate',
    durationYears: 4,
    totalSemesters: 8,
    description:
      'AKTU four-year hospitality and catering management degree covering culinary production, F&B operations, front office, and hospitality finance.',
  },
  {
    id: 'course-aktu-bvoc',
    slug: 'aktu-bvoc',
    universityId: 'uni-aktu',
    name: 'Bachelor of Vocation',
    shortName: 'B.Voc',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'AKTU skill-oriented undergraduate degree across Software Development and BFSI pathways combining practical labs and industry modules.',
  },
  {
    id: 'course-aktu-bfa',
    slug: 'aktu-bfa',
    universityId: 'uni-aktu',
    name: 'Bachelor of Fine Arts',
    shortName: 'BFA',
    degreeLevel: 'Undergraduate',
    durationYears: 4,
    totalSemesters: 8,
    description:
      'AKTU four-year visual and applied arts programme covering drawing, art history, printmaking, and visual communication.',
  },
  {
    id: 'course-aktu-bfad',
    slug: 'aktu-bfad',
    universityId: 'uni-aktu',
    name: 'Bachelor of Fashion & Apparel Design',
    shortName: 'BFAD',
    degreeLevel: 'Undergraduate',
    durationYears: 4,
    totalSemesters: 8,
    description:
      'AKTU four-year fashion and textile design curriculum covering illustration, textile science, pattern making, and garment construction.',
  },
  {
    id: 'course-aktu-bba',
    slug: 'aktu-bba',
    universityId: 'uni-aktu',
    name: 'Bachelor of Business Administration (AKTU)',
    shortName: 'BBA (AKTU)',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'AKTU undergraduate management curriculum covering organisational behaviour, accounting, business law, marketing, and operations.',
  },
];

export const CCSU_COURSES: Course[] = [
  {
    id: 'course-ccsu-ba',
    slug: 'ccsu-ba',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Arts (NEP 2020)',
    shortName: 'B.A.',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut NEP-2020 undergraduate arts programme across Political Science, History, Economics, English, and Sociology with major/minor papers.',
  },
  {
    id: 'course-ccsu-bsc',
    slug: 'ccsu-bsc',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Science (NEP 2020)',
    shortName: 'B.Sc.',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut NEP-2020 undergraduate science programme covering Physics, Chemistry, Mathematics, Botany, and Zoology.',
  },
  {
    id: 'course-ccsu-bcom',
    slug: 'ccsu-bcom',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Commerce (NEP 2020)',
    shortName: 'B.Com.',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut NEP-2020 commerce curriculum covering accounting, business statistics, company law, cost accounting, and income tax.',
  },
  {
    id: 'course-ccsu-bba',
    slug: 'ccsu-bba',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Business Administration (CCSU)',
    shortName: 'BBA',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut professional management degree covering principles of management, accounting, business law, marketing, HR, and strategy.',
  },
  {
    id: 'course-ccsu-bca',
    slug: 'ccsu-bca',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Computer Applications (CCSU)',
    shortName: 'BCA',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut undergraduate computing curriculum covering C programming, data structures, C++, operating systems, DBMS, Java, and networks.',
  },
  {
    id: 'course-ccsu-llb',
    slug: 'ccsu-llb',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Laws (3-Year LL.B.)',
    shortName: 'LL.B.',
    degreeLevel: 'Undergraduate',
    durationYears: 3,
    totalSemesters: 6,
    description:
      'CCSU Meerut BCI-aligned 3-year law degree covering jurisprudence, constitutional law, contracts, criminal law (BNS/IPC), family law, and CPC.',
  },
  {
    id: 'course-ccsu-ballb',
    slug: 'ccsu-ballb',
    universityId: 'uni-ccsu',
    name: 'B.A. LL.B. (5-Year Integrated)',
    shortName: 'B.A. LL.B.',
    degreeLevel: 'Undergraduate',
    durationYears: 5,
    totalSemesters: 10,
    description:
      'CCSU Meerut five-year integrated arts and law programme combining legal methods, torts, constitutional governance, and corporate/labour law.',
  },
  {
    id: 'course-ccsu-bed',
    slug: 'ccsu-bed',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Education',
    shortName: 'B.Ed.',
    degreeLevel: 'Undergraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut two-year teacher-education programme covering educational psychology, contemporary India, assessment, pedagogy, and inclusive schooling.',
  },
  {
    id: 'course-ccsu-btech',
    slug: 'ccsu-btech',
    universityId: 'uni-ccsu',
    name: 'Bachelor of Technology (SCRIET CCSU)',
    shortName: 'B.Tech (CCSU)',
    degreeLevel: 'Undergraduate',
    durationYears: 4,
    totalSemesters: 8,
    description:
      'CCSU campus SCRIET B.Tech programme covering engineering mathematics, data structures, digital logic, DBMS, OS, and networks.',
  },
  {
    id: 'course-ccsu-ma',
    slug: 'ccsu-ma',
    universityId: 'uni-ccsu',
    name: 'Master of Arts (CCSU)',
    shortName: 'M.A.',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut postgraduate humanities and social-science programme across Political Science, Economics, and English Literature.',
  },
  {
    id: 'course-ccsu-msc',
    slug: 'ccsu-msc',
    universityId: 'uni-ccsu',
    name: 'Master of Science (CCSU)',
    shortName: 'M.Sc.',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut postgraduate science curriculum across Physics, Mathematics, Chemistry, and Molecular Biotechnology.',
  },
  {
    id: 'course-ccsu-mcom',
    slug: 'ccsu-mcom',
    universityId: 'uni-ccsu',
    name: 'Master of Commerce (CCSU)',
    shortName: 'M.Com.',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut postgraduate commerce programme covering management accounting, financial analysis, corporate tax planning, and international business.',
  },
  {
    id: 'course-ccsu-mba',
    slug: 'ccsu-mba',
    universityId: 'uni-ccsu',
    name: 'Master of Business Administration (CCSU)',
    shortName: 'MBA',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut campus and affiliated MBA programme covering managerial economics, quantitative methods, corporate finance, marketing, and HR.',
  },
  {
    id: 'course-ccsu-mca',
    slug: 'ccsu-mca',
    universityId: 'uni-ccsu',
    name: 'Master of Computer Applications (CCSU)',
    shortName: 'MCA',
    degreeLevel: 'Postgraduate',
    durationYears: 2,
    totalSemesters: 4,
    description:
      'CCSU Meerut postgraduate computer applications programme covering algorithms, Python, DBMS, distributed systems, cloud, and security.',
  },
];

export const AKTU_CCSU_BRANCHES: Branch[] = [
  // AKTU extra branches
  { id: 'br-aktu-mt-cse', slug: 'mt-cse', courseId: 'course-aktu-mtech', code: 'MT-CSE', name: 'M.Tech CSE & AI', description: 'Advanced algorithms, machine learning, distributed systems, and computing research.' },
  { id: 'br-aktu-mt-vlsi', slug: 'mt-vlsi', courseId: 'course-aktu-mtech', code: 'MT-VLSI', name: 'M.Tech VLSI & Embedded', description: 'CMOS VLSI systems, synthesis, timing verification, and embedded architectures.' },
  { id: 'br-aktu-mt-power', slug: 'mt-power', courseId: 'course-aktu-mtech', code: 'MT-PWR', name: 'M.Tech Power Systems', description: 'Power system dynamics, smart grids, stability, and protection.' },
  { id: 'br-aktu-mph-ph', slug: 'mph-pharmaceutics', courseId: 'course-aktu-mpharm', code: 'MPH-PH', name: 'Pharmaceutics', description: 'Novel drug delivery systems, formulation design, and biopharmaceutics.' },
  { id: 'br-aktu-mph-pl', slug: 'mph-pharmacology', courseId: 'course-aktu-mpharm', code: 'MPH-PL', name: 'Pharmacology', description: 'Molecular pharmacology, toxicology, and preclinical screening.' },
  { id: 'br-aktu-arch', slug: 'barch-design', courseId: 'course-aktu-barch', code: 'ARCH', name: 'Architecture & Design', description: 'Architectural studio, building materials, climatology, and urban design.' },
  { id: 'br-aktu-hmct', slug: 'bhmct-hospitality', courseId: 'course-aktu-bhmct', code: 'HMCT', name: 'Hospitality & Catering', description: 'Culinary production, F&B operations, front office, and revenue management.' },
  { id: 'br-aktu-bv-sd', slug: 'bvoc-software', courseId: 'course-aktu-bvoc', code: 'BV-SD', name: 'Software Development', description: 'Web technologies, full-stack development, APIs, and software testing.' },
  { id: 'br-aktu-bv-bfsi', slug: 'bvoc-bfsi', courseId: 'course-aktu-bvoc', code: 'BV-BFSI', name: 'BFSI & Retail', description: 'Banking operations, financial services, insurance, and retail management.' },
  { id: 'br-aktu-bfa', slug: 'bfa-visual', courseId: 'course-aktu-bfa', code: 'BFA-ART', name: 'Applied & Visual Arts', description: 'Drawing, composition, art history, printmaking, and graphic design.' },
  { id: 'br-aktu-bfad', slug: 'bfad-fashion', courseId: 'course-aktu-bfad', code: 'BFAD', name: 'Fashion & Apparel Design', description: 'Design illustration, textile science, pattern making, and apparel construction.' },
  { id: 'br-aktu-bba', slug: 'aktu-bba-gen', courseId: 'course-aktu-bba', code: 'BBA-GEN', name: 'Management Studies', description: 'Principles of management, accounting, marketing, and business operations.' },

  // CCSU branches
  { id: 'br-ccsu-ba-hum', slug: 'ccsu-ba-humanities', courseId: 'course-ccsu-ba', code: 'BA-HUM', name: 'Humanities & Social Sciences', description: 'Political Science, History, Economics, and Sociology.' },
  { id: 'br-ccsu-ba-lang', slug: 'ccsu-ba-languages', courseId: 'course-ccsu-ba', code: 'BA-LANG', name: 'English & Literature', description: 'English prose, poetry, literary analysis, and academic communication.' },
  { id: 'br-ccsu-bsc-pcm', slug: 'ccsu-bsc-pcm', courseId: 'course-ccsu-bsc', code: 'BSC-PCM', name: 'Physics, Chemistry & Maths', description: 'Mathematical physics, mechanics, chemistry, calculus, and linear algebra.' },
  { id: 'br-ccsu-bsc-bio', slug: 'ccsu-bsc-bio', courseId: 'course-ccsu-bsc', code: 'BSC-BIO', name: 'Life Sciences', description: 'Botany, zoology, microbiology, cell biology, and genetics.' },
  { id: 'br-ccsu-bcom', slug: 'ccsu-bcom-core', courseId: 'course-ccsu-bcom', code: 'BCOM', name: 'Commerce & Accounting', description: 'Business organisation, company law, cost accounting, and income tax.' },
  { id: 'br-ccsu-bba', slug: 'ccsu-bba-core', courseId: 'course-ccsu-bba', code: 'BBA', name: 'Business Administration', description: 'Management foundations, accounting, marketing, HR, and strategy.' },
  { id: 'br-ccsu-bca', slug: 'ccsu-bca-core', courseId: 'course-ccsu-bca', code: 'BCA', name: 'Computer Applications', description: 'C, data structures, C++, operating systems, DBMS, Java, and networks.' },
  { id: 'br-ccsu-llb', slug: 'ccsu-llb-core', courseId: 'course-ccsu-llb', code: 'LLB', name: 'Law (3-Year)', description: 'Jurisprudence, constitutional law, contracts, criminal law, and civil procedure.' },
  { id: 'br-ccsu-ballb', slug: 'ccsu-ballb-core', courseId: 'course-ccsu-ballb', code: 'BALLB', name: 'Integrated Law (5-Year)', description: 'Legal method, political theory, administrative, corporate, and international law.' },
  { id: 'br-ccsu-bed', slug: 'ccsu-bed-core', courseId: 'course-ccsu-bed', code: 'BED', name: 'Teacher Education', description: 'Educational perspectives, assessment, pedagogy, and inclusive education.' },
  { id: 'br-ccsu-bt-cse', slug: 'ccsu-bt-cse', courseId: 'course-ccsu-btech', code: 'CCSU-CSE', name: 'CSE & IT (SCRIET)', description: 'Computing, data structures, DBMS, operating systems, and networks.' },
  { id: 'br-ccsu-bt-eng', slug: 'ccsu-bt-eng', courseId: 'course-ccsu-btech', code: 'CCSU-ENG', name: 'Engineering Foundations', description: 'Engineering mathematics, digital logic, and electronics.' },
  { id: 'br-ccsu-ma', slug: 'ccsu-ma-pg', courseId: 'course-ccsu-ma', code: 'MA-PG', name: 'Humanities Postgraduate', description: 'Political thought, macroeconomics, and literary research methods.' },
  { id: 'br-ccsu-msc', slug: 'ccsu-msc-pg', courseId: 'course-ccsu-msc', code: 'MSC-PG', name: 'Sciences Postgraduate', description: 'Quantum physics, real analysis, organic chemistry, and molecular biology.' },
  { id: 'br-ccsu-mcom', slug: 'ccsu-mcom-pg', courseId: 'course-ccsu-mcom', code: 'MCOM-PG', name: 'Commerce Postgraduate', description: 'Management accounting, corporate tax planning, and international business.' },
  { id: 'br-ccsu-mba', slug: 'ccsu-mba-pg', courseId: 'course-ccsu-mba', code: 'MBA-PG', name: 'Management Postgraduate', description: 'Managerial economics, quantitative methods, finance, marketing, and HR.' },
  { id: 'br-ccsu-mca', slug: 'ccsu-mca-pg', courseId: 'course-ccsu-mca', code: 'MCA-PG', name: 'Computer Applications PG', description: 'Algorithms, Python, DBMS, distributed systems, cloud, and security.' },
];

interface RawSubjectDef {
  code: string;
  name: string;
  universityId: 'uni-aktu' | 'uni-ccsu';
  courseId: string;
  branchIds: string[];
  semester: number;
  credits: number;
  category: Subject['category'];
  summary: string;
  keyHint: string;
  units: [string, string, string, string, string];
}

const RAW_AKTU_CCSU_SUBJECTS: RawSubjectDef[] = [
  // ---- AKTU M.Tech ----
  {
    code: 'MTCS101', name: 'Advanced Algorithms & Complexity', universityId: 'uni-aktu', courseId: 'course-aktu-mtech', branchIds: ['br-aktu-mt-cse'], semester: 1, credits: 4, category: 'Core',
    summary: 'Amortized analysis, randomized algorithms, network flows, approximation algorithms, and NP-completeness reductions.',
    keyHint: 'Max-Flow Min-Cut Theorem: maximum s-t flow equals minimum s-t cut capacity.',
    units: ['Amortized Analysis & Advanced Heaps', 'Network Flow & Bipartite Matching', 'Randomized & Probabilistic Algorithms', 'NP-Completeness & Polynomial Reductions', 'Approximation & Online Algorithms'],
  },
  {
    code: 'MTCS102', name: 'Machine Learning & Statistical Inference', universityId: 'uni-aktu', courseId: 'course-aktu-mtech', branchIds: ['br-aktu-mt-cse'], semester: 1, credits: 4, category: 'Core',
    summary: 'Bayesian learning, kernel methods, ensemble boosting, deep neural architectures, and generalization bounds.',
    keyHint: 'Bias-Variance Decomposition: E[(y - f_hat)^2] = Bias^2 + Variance + Irreducible Error.',
    units: ['Statistical Learning & VC Dimension', 'Regularized Regression & Kernel SVMs', 'Bayesian Estimation & Graphical Models', 'Ensemble Learning & Gradient Boosting', 'Deep Architectures & Optimization'],
  },
  {
    code: 'MTCS201', name: 'Distributed & Cloud Systems', universityId: 'uni-aktu', courseId: 'course-aktu-mtech', branchIds: ['br-aktu-mt-cse'], semester: 2, credits: 4, category: 'Core',
    summary: 'Logical clocks, consensus protocols (Paxos/Raft), distributed storage, replication consistency, and cloud orchestration.',
    keyHint: 'CAP Theorem: under network partition (P), choose Consistency (C) or Availability (A).',
    units: ['Distributed Time, Lamport & Vector Clocks', 'Consensus: Paxos, Raft & Byzantine Faults', 'Replication, Sharding & Consistency Models', 'Distributed File Systems & MapReduce', 'Cloud Virtualization, Containers & Reliability'],
  },
  {
    code: 'MTVL101', name: 'Advanced Digital VLSI Design', universityId: 'uni-aktu', courseId: 'course-aktu-mtech', branchIds: ['br-aktu-mt-vlsi'], semester: 1, credits: 4, category: 'Core',
    summary: 'Deep-submicron CMOS parasitics, logical effort, static timing analysis, low-power clocking, and FinFET scaling.',
    keyHint: 'Dynamic Switching Power: P_dyn = alpha * C_L * V_DD^2 * f_clk.',
    units: ['Short-Channel MOSFET & FinFET Models', 'Logical Effort & Path Delay Optimization', 'Dynamic Logic & Memory Array Design', 'Clock Distribution & Static Timing Analysis', 'Low-Power Techniques & Leakage Reduction'],
  },
  {
    code: 'MTPS101', name: 'Modern Power System Dynamics', universityId: 'uni-aktu', courseId: 'course-aktu-mtech', branchIds: ['br-aktu-mt-power'], semester: 1, credits: 4, category: 'Core',
    summary: 'Synchronous machine modeling, swing equation, small-signal stability, FACTS controllers, and wide-area monitoring.',
    keyHint: 'Swing Equation: (2H / omega_s) * d^2(delta)/dt^2 = P_m - P_e.',
    units: ['Synchronous Machine Park Transformation', 'Excitation & Prime Mover Control', 'Small-Signal & Voltage Stability', 'Transient Stability & Equal-Area Criterion', 'FACTS Devices & Smart Grid Integration'],
  },

  // ---- AKTU M.Pharm ----
  {
    code: 'MPH101T', name: 'Modern Pharmaceutical Analytical Techniques', universityId: 'uni-aktu', courseId: 'course-aktu-mpharm', branchIds: ['br-aktu-mph-ph', 'br-aktu-mph-pl'], semester: 1, credits: 4, category: 'Core',
    summary: 'UV-Visible, IR, NMR, Mass Spectrometry, HPLC, GC, and thermal analysis in pharmaceutical quality control.',
    keyHint: 'Beer-Lambert Law: A = epsilon * b * c (linear absorbance at dilute concentrations).',
    units: ['UV-Visible & Fluorescence Spectroscopy', 'IR & Raman Vibrational Spectroscopy', '1H/13C NMR & Mass Spectrometry', 'HPLC, UPLC & Gas Chromatography', 'Thermal Analysis (DSC/TGA) & X-Ray Diffraction'],
  },
  {
    code: 'MPH102T', name: 'Drug Delivery Systems', universityId: 'uni-aktu', courseId: 'course-aktu-mpharm', branchIds: ['br-aktu-mph-ph'], semester: 1, credits: 4, category: 'Core',
    summary: 'Controlled-release kinetics, transdermal patches, liposomes, nanoparticles, gastroretentive, and ocular delivery.',
    keyHint: 'Higuchi Release Equation: Q = sqrt(D * (2C - C_s) * C_s * t).',
    units: ['Controlled & Sustained Release Kinetics', 'Polymers & Matrix/Reservoir Systems', 'Transdermal & Mucoadhesive Drug Delivery', 'Targeted Liposomes & Polymeric Nanoparticles', 'Ocular, Nasal & Pulmonary Delivery Systems'],
  },
  {
    code: 'MPL101T', name: 'Advanced Pharmacology I', universityId: 'uni-aktu', courseId: 'course-aktu-mpharm', branchIds: ['br-aktu-mph-pl'], semester: 1, credits: 4, category: 'Core',
    summary: 'Molecular receptor pharmacology, signal transduction, autonomic/CNS drug mechanisms, and clinical pharmacokinetics.',
    keyHint: 'Clearance & Half-Life: t_1/2 = (0.693 * V_d) / CL.',
    units: ['Receptor Families & Second Messengers', 'Pharmacokinetics & Therapeutic Drug Monitoring', 'Autonomic & Cardiovascular Pharmacology', 'Neurotransmitters & CNS Therapeutics', 'Autacoids, Inflammation & Immunopharmacology'],
  },
  {
    code: 'MPH201T', name: 'Molecular Pharmaceutics & Biopharmaceutics', universityId: 'uni-aktu', courseId: 'course-aktu-mpharm', branchIds: ['br-aktu-mph-ph'], semester: 2, credits: 4, category: 'Core',
    summary: 'BCS classification, in-vitro/in-vivo correlation (IVIVC), gene delivery vectors, and macromolecular stability.',
    keyHint: 'Bioavailability (F) = (AUC_oral / Dose_oral) / (AUC_iv / Dose_iv).',
    units: ['Biopharmaceutics Classification System (BCS)', 'Dissolution & IVIVC Modeling', 'Protein, Peptide & Monoclonal Antibody Delivery', 'Non-Viral Gene & siRNA Delivery Vectors', 'Pharmacogenomics & Personalized Formulations'],
  },

  // ---- AKTU B.Arch ----
  {
    code: 'BAR101', name: 'Architectural Design & Graphics', universityId: 'uni-aktu', courseId: 'course-aktu-barch', branchIds: ['br-aktu-arch'], semester: 1, credits: 4, category: 'Core',
    summary: 'Orthographic projections, perspective drawing, anthropometrics, spatial composition, and basic architectural studio.',
    keyHint: 'Scale Ratio Principle: 1:100 plan expresses 1 cm = 1 m true site dimension.',
    units: ['Elements & Principles of Spatial Design', 'Orthographic & Isometric Projections', 'One-Point & Two-Point Perspective Drawing', 'Anthropometrics & Ergonomic Space Standards', 'Small-Scale Pavilion Studio Project'],
  },
  {
    code: 'BAR201', name: 'Building Construction & Materials', universityId: 'uni-aktu', courseId: 'course-aktu-barch', branchIds: ['br-aktu-arch'], semester: 2, credits: 4, category: 'Core',
    summary: 'Masonry bonds, timber joinery, RCC foundations, waterproofing, and sustainable building material specifications.',
    keyHint: 'Standard Brick Nominal Size (India): 200 × 100 × 100 mm with mortar joint.',
    units: ['Brick & Stone Masonry Bonds and Arches', 'Shallow & Deep Foundation Systems', 'Timber Doors, Windows & Joinery Details', 'RCC Slabs, Beams & Formwork Detailing', 'Damp-Proofing, Thermal Insulation & Eco-Materials'],
  },
  {
    code: 'BAR301', name: 'History of Architecture & Urban Form', universityId: 'uni-aktu', courseId: 'course-aktu-barch', branchIds: ['br-aktu-arch'], semester: 3, credits: 3, category: 'Humanities',
    summary: 'Indus Valley urbanism, Buddhist/Hindu temple typologies, Indo-Islamic domes, and modernist movement.',
    keyHint: 'Nagara (curvilinear shikhara) vs Dravida (stepped vimana) temple geometry.',
    units: ['Indus Valley & Vedic Settlement Planning', 'Buddhist Stupas, Viharas & Rock-Cut Caves', 'Nagara, Dravida & Vesara Temple Architecture', 'Indo-Islamic Arches, Domes & Mughal Gardens', 'Industrial Revolution & Modernist Masters'],
  },
  {
    code: 'BAR401', name: 'Environmental Science & Building Climatology', universityId: 'uni-aktu', courseId: 'course-aktu-barch', branchIds: ['br-aktu-arch'], semester: 4, credits: 3, category: 'Engineering Science',
    summary: 'Solar geometry, shading devices, cross-ventilation, thermal comfort indices, and passive cooling in Indian climates.',
    keyHint: 'Heat Transfer Rate: Q = U * A * delta_T (lower U-value improves thermal envelope).',
    units: ['Indian Climatic Zones & Thermal Comfort', 'Solar Path Diagrams & Shading Design', 'Natural Ventilation & Stack Effect', 'Thermal Mass, U-Value & Envelope Design', 'Daylighting, Acoustics & Green Rating (GRIHA/IGBC)'],
  },

  // ---- AKTU BHMCT ----
  {
    code: 'BHM101', name: 'Food Production Foundations', universityId: 'uni-aktu', courseId: 'course-aktu-bhmct', branchIds: ['br-aktu-hmct'], semester: 1, credits: 4, category: 'Core',
    summary: 'Kitchen brigade hierarchy, culinary heat transfer, stocks, mother sauces, HACCP food safety, and Indian regional basics.',
    keyHint: 'Danger Zone for bacterial growth: 5°C to 60°C — maintain cold/hot holding discipline.',
    units: ['Kitchen Organization & Brigade System', 'Culinary Equipment, Fuels & Safety (HACCP)', 'Stocks, Soups & Five Mother Sauces', 'Methods of Cooking & Heat Transfer', 'Basic Indian Gravies, Masalas & Breads'],
  },
  {
    code: 'BHM201', name: 'Food & Beverage Service Operations', universityId: 'uni-aktu', courseId: 'course-aktu-bhmct', branchIds: ['br-aktu-hmct'], semester: 2, credits: 4, category: 'Core',
    summary: 'Restaurant service styles, table setting, menu planning, non-alcoholic beverages, and banquet service execution.',
    keyHint: 'Cover Layout: standard 24" × 15" guest table space with centered service plate.',
    units: ['F&B Outlets & Service Brigade Hierarchy', 'Tableware, Mise-en-Place & Service Styles', 'Menu Types (Table d’Hôte vs À la Carte)', 'Tea, Coffee, Mocktails & Beverage Service', 'Room Service, Banquets & Order Billing (KOT)'],
  },
  {
    code: 'BHM301', name: 'Front Office & Accommodation Management', universityId: 'uni-aktu', courseId: 'course-aktu-bhmct', branchIds: ['br-aktu-hmct'], semester: 3, credits: 4, category: 'Core',
    summary: 'Guest cycle stages, reservation systems, check-in/night audit, housekeeping standards, and linen inventory control.',
    keyHint: 'RevPAR = Occupancy % × Average Daily Rate (ADR) = Total Room Revenue / Available Rooms.',
    units: ['Hotel Classification & Guest Cycle Stages', 'Reservations, Tariff Plans & PMS Workflows', 'Registration, Guest Accounting & Night Audit', 'Housekeeping Operations, Cleaning & Safety', 'Linen Control, Laundry & Interior Aesthetics'],
  },
  {
    code: 'BHM401', name: 'Hospitality Accounting & Revenue Management', universityId: 'uni-aktu', courseId: 'course-aktu-bhmct', branchIds: ['br-aktu-hmct'], semester: 4, credits: 4, category: 'Core',
    summary: 'Uniform System of Accounts for Lodging (USALI), F&B cost control, break-even analysis, and dynamic room pricing.',
    keyHint: 'Food Cost % = (Cost of Food Consumed / Food Sales) × 100.',
    units: ['Hospitality Accounting & USALI Statements', 'Food & Beverage Cost Control & Yield', 'Menu Engineering & Portion Standardization', 'Break-Even & Departmental Profitability', 'Dynamic Pricing, OTAs & Yield Management'],
  },

  // ---- AKTU B.Voc ----
  {
    code: 'BVSD101', name: 'Web Technologies & UI Foundations', universityId: 'uni-aktu', courseId: 'course-aktu-bvoc', branchIds: ['br-aktu-bv-sd'], semester: 1, credits: 4, category: 'Core',
    summary: 'Semantic HTML5, responsive CSS Flexbox/Grid, JavaScript DOM manipulation, accessibility, and static hosting.',
    keyHint: 'Progressive Enhancement: semantic HTML first, responsive CSS layout, interactive JS.',
    units: ['HTTP, Browsers & Semantic HTML5', 'CSS Box Model, Flexbox & Grid Layouts', 'JavaScript ES6+, DOM & Event Handling', 'Accessible Forms & Client Validation', 'Version Control (Git) & Static Deployment'],
  },
  {
    code: 'BVSD201', name: 'Full-Stack Application Development', universityId: 'uni-aktu', courseId: 'course-aktu-bvoc', branchIds: ['br-aktu-bv-sd'], semester: 3, credits: 4, category: 'Core',
    summary: 'Component-driven React UI, REST APIs, relational/SQL persistence, authentication basics, and automated testing.',
    keyHint: 'REST Statelessness: each HTTP request carries complete auth and resource context.',
    units: ['Modern React Components & State Hooks', 'RESTful API Design & JSON Validation', 'SQL Schemas, Joins & Migrations', 'Session/Token Auth & Input Sanitization', 'Unit Testing & Production Build Pipelines'],
  },
  {
    code: 'BVBF101', name: 'Banking, Financial Services & Insurance Basics', universityId: 'uni-aktu', courseId: 'course-aktu-bvoc', branchIds: ['br-aktu-bv-bfsi'], semester: 1, credits: 4, category: 'Core',
    summary: 'Indian banking structure, RBI monetary policy, KYC/AML compliance, digital payments (UPI), and insurance principles.',
    keyHint: 'Principle of Indemnity: insurance restores financial position without enabling profit.',
    units: ['Indian Financial System & RBI Role', 'Commercial Banking, Deposits & Lending', 'Digital Banking, UPI, NEFT & RTGS', 'KYC, AML & Banking Customer Ethics', 'Life & General Insurance Principles'],
  },

  // ---- AKTU BFA & BFAD ----
  {
    code: 'BFA101', name: 'Fundamentals of Drawing & Composition', universityId: 'uni-aktu', courseId: 'course-aktu-bfa', branchIds: ['br-aktu-bfa'], semester: 1, credits: 4, category: 'Core',
    summary: 'Line, tone, value, perspective, colour theory, figure proportions, and balanced 2D visual composition.',
    keyHint: 'Rule of Thirds & Chiaroscuro: contrast of light and shadow establishes spatial depth.',
    units: ['Line Quality, Gesture & Contour Drawing', 'Value, Shading & Tonal Gradation', 'Linear & Atmospheric Perspective', 'Colour Wheel, Harmony & Contrast', 'Still-Life & Figurative Composition'],
  },
  {
    code: 'BFA201', name: 'History of Indian & World Art', universityId: 'uni-aktu', courseId: 'course-aktu-bfa', branchIds: ['br-aktu-bfa'], semester: 2, credits: 3, category: 'Humanities',
    summary: 'Bhimbetka rock art, Ajanta murals, Chola bronzes, Mughal miniatures, Bengal School, and European Renaissance/Modernism.',
    keyHint: 'Chitrasutra Six Limbs (Shadanga): Rupa-bheda, Pramana, Bhava, Lavanya, Sadrishya, Varnikabhanga.',
    units: ['Prehistoric, Indus & Mauryan Sculpture', 'Ajanta Murals & Classical Indian Bronzes', 'Rajasthani, Pahari & Mughal Miniatures', 'Bengal School & Modern Indian Art', 'Renaissance, Impressionism & Abstract Art'],
  },
  {
    code: 'BFA301', name: 'Graphic Communication & Printmaking', universityId: 'uni-aktu', courseId: 'course-aktu-bfa', branchIds: ['br-aktu-bfa'], semester: 3, credits: 4, category: 'Core',
    summary: 'Typography hierarchy, grid systems, brand identity, woodcut/linocut relief, and screen printing workflows.',
    keyHint: 'Visual Hierarchy: scale, contrast, and whitespace guide reading order in < 3 seconds.',
    units: ['Typography Anatomy & Grid Systems', 'Poster Design & Editorial Layout', 'Logo, Symbol & Brand Identity Design', 'Relief Printmaking (Woodcut & Linocut)', 'Serigraphy (Screen Printing) & Digital Prepress'],
  },
  {
    code: 'BFD101', name: 'Elements of Design & Fashion Illustration', universityId: 'uni-aktu', courseId: 'course-aktu-bfad', branchIds: ['br-aktu-bfad'], semester: 1, credits: 4, category: 'Core',
    summary: 'Fashion croquis proportions (8–10 head figure), fabric draping rendering, silhouettes, and mood board creation.',
    keyHint: 'Standard Fashion Croquis: 9 to 10 heads tall to emphasize garment silhouette and drape.',
    units: ['Elements & Principles of Fashion Design', '9-Head & 10-Head Fashion Croquis', 'Rendering Texture, Prints & Drape', 'Garment Silhouettes & Style Details', 'Trend Research & Mood Board Presentation'],
  },
  {
    code: 'BFD201', name: 'Textile Science & Weaving Fundamentals', universityId: 'uni-aktu', courseId: 'course-aktu-bfad', branchIds: ['br-aktu-bfad'], semester: 2, credits: 4, category: 'Core',
    summary: 'Natural and synthetic fibres, yarn twist/count, plain/twill/satin weaves, knitting, and sustainable dyeing.',
    keyHint: 'GSM (Grams per Square Meter) quantifies fabric weight for seasonal garment selection.',
    units: ['Natural, Regenerated & Synthetic Fibres', 'Yarn Spinning, Twist & Yarn Count Systems', 'Woven Structures: Plain, Twill & Satin', 'Warp & Weft Knitting Technologies', 'Textile Wet Processing, Dyeing & Finishing'],
  },
  {
    code: 'BFD301', name: 'Pattern Making & Garment Construction', universityId: 'uni-aktu', courseId: 'course-aktu-bfad', branchIds: ['br-aktu-bfad'], semester: 3, credits: 4, category: 'Core',
    summary: 'Body measurements, basic bodice/sleeve/skirt slopers, dart manipulation, grading, and industrial seam finishes.',
    keyHint: 'Ease Allowance = Garment Dimension - Actual Body Measurement (comfort vs fit).',
    units: ['Anthropometry & Standard Size Charts', 'Drafting Basic Bodice, Sleeve & Skirt Blocks', 'Dart Manipulation & Slash-and-Spread', 'Collar, Placket & Pocket Construction', 'Pattern Grading & Apparel Quality Checks'],
  },

  // ---- AKTU BBA ----
  {
    code: 'BBAA101', name: 'Principles of Management & Organisational Behaviour', universityId: 'uni-aktu', courseId: 'course-aktu-bba', branchIds: ['br-aktu-bba'], semester: 1, credits: 4, category: 'Core',
    summary: 'Planning, organizing, leadership theories, motivation frameworks, group dynamics, and organizational culture.',
    keyHint: 'POLC Framework: Planning, Organizing, Leading, and Controlling.',
    units: ['Evolution of Management Thought', 'Planning, Forecasting & Decision Making', 'Organizational Structure & Delegation', 'Motivation Theories & Leadership Styles', 'Group Dynamics, Conflict & Change'],
  },
  {
    code: 'BBAA201', name: 'Financial & Management Accounting', universityId: 'uni-aktu', courseId: 'course-aktu-bba', branchIds: ['br-aktu-bba'], semester: 2, credits: 4, category: 'Core',
    summary: 'Double-entry bookkeeping, trial balance, financial statements, ratio analysis, and cost-volume-profit decisions.',
    keyHint: 'Accounting Equation: Assets = Liabilities + Owner’s Equity.',
    units: ['Accounting Principles & Double-Entry Cycle', 'Ledger, Trial Balance & Final Accounts', 'Ratio Analysis & Cash Flow Statements', 'Cost Classification & Marginal Costing', 'Budgeting & Variance Analysis Basics'],
  },
  {
    code: 'BBAA301', name: 'Marketing & Operations Management', universityId: 'uni-aktu', courseId: 'course-aktu-bba', branchIds: ['br-aktu-bba'], semester: 3, credits: 4, category: 'Core',
    summary: 'STP strategy, 4Ps/7Ps marketing mix, consumer behaviour, facility layout, EOQ inventory, and Six Sigma quality.',
    keyHint: 'EOQ = sqrt((2 * D * S) / H), balancing ordering and holding costs.',
    units: ['STP Strategy & Consumer Behaviour', 'Product Lifecycle, Pricing & Distribution', 'Digital & Integrated Marketing Communication', 'Operations Strategy, Layout & Scheduling', 'Inventory Control (EOQ) & Quality Management'],
  },

  // ---- CCSU B.A. (NEP 2020) ----
  {
    code: 'CCSU-POL101', name: 'Indian National Movement & Constitution of India', universityId: 'uni-ccsu', courseId: 'course-ccsu-ba', branchIds: ['br-ccsu-ba-hum'], semester: 1, credits: 6, category: 'Core',
    summary: 'Freedom struggle milestones, Constituent Assembly, Fundamental Rights & DPSPs, Union/State executive, and federalism.',
    keyHint: 'Article 32 (Constitutional Remedies) protects Fundamental Rights (Part III, Arts. 12–35).',
    units: ['Genesis of Indian National Movement', 'Constituent Assembly & Preamble Ideals', 'Fundamental Rights, Duties & DPSPs', 'Union Executive, Parliament & Judiciary', 'Centre-State Relations, Panchayati Raj & Amendments'],
  },
  {
    code: 'CCSU-HIS101', name: 'Ancient & Early Medieval India (Up to 1206 CE)', universityId: 'uni-ccsu', courseId: 'course-ccsu-ba', branchIds: ['br-ccsu-ba-hum'], semester: 1, credits: 6, category: 'Core',
    summary: 'Indus Valley civilization, Vedic society, Mauryan/Gupta polity, South Indian kingdoms, and early medieval transitions.',
    keyHint: 'Archaeological + Literary triangulation: inscriptions, coins, and texts corroborate chronology.',
    units: ['Sources of Ancient History & Indus Valley', 'Vedic Age, Jainism & Buddhism', 'Mauryan Administration & Ashokan Dhamma', 'Gupta Golden Age, Science & Literature', 'Cholas, Pallavas & Early Medieval Feudalism'],
  },
  {
    code: 'CCSU-ECO201', name: 'Principles of Microeconomics & Indian Economy', universityId: 'uni-ccsu', courseId: 'course-ccsu-ba', branchIds: ['br-ccsu-ba-hum'], semester: 2, credits: 6, category: 'Core',
    summary: 'Demand-supply elasticity, consumer utility, production/cost curves, market structures, and Indian sector reforms.',
    keyHint: 'Price Elasticity of Demand: E_d = (% change in Q_d) / (% change in P).',
    units: ['Demand, Supply & Price Elasticity', 'Cardinal & Ordinal (Indifference Curve) Utility', 'Production Function, Isoquants & Cost Curves', 'Perfect Competition, Monopoly & Oligopoly', 'Agriculture, Industry, Services & NITI Aayog'],
  },
  {
    code: 'CCSU-ENG101', name: 'English Prose & Writing Skills', universityId: 'uni-ccsu', courseId: 'course-ccsu-ba', branchIds: ['br-ccsu-ba-lang'], semester: 1, credits: 6, category: 'Humanities',
    summary: 'Indian and British prose masters, literary devices, formal letter/CV/email drafting, and précis composition.',
    keyHint: 'Précis Writing Rule: condense passage to ~1/3 length in third person without commentary.',
    units: ['Introduction to Indian Writing in English', 'Elements of Short Story & Literary Devices', 'Selected British & American Essays', 'Academic Comprehension & Précis Writing', 'Professional Letters, Résumés & Digital Writing'],
  },
  {
    code: 'CCSU-SOC201', name: 'Social Change & Indian Society', universityId: 'uni-ccsu', courseId: 'course-ccsu-ba', branchIds: ['br-ccsu-ba-hum'], semester: 3, credits: 6, category: 'Core',
    summary: 'Sociological perspectives, caste/class/gender dynamics, urbanization, Sanskritization, and constitutional social justice.',
    keyHint: 'M.N. Srinivas concepts: Sanskritization vs Westernization in Indian social mobility.',
    units: ['Sociology Foundations & Social Structure', 'Family, Marriage, Kinship & Religion', 'Caste, Class & Social Stratification', 'Sanskritization, Modernization & Urbanization', 'Social Legislation & Inclusive Development'],
  },

  // ---- CCSU B.Sc. (NEP 2020) ----
  {
    code: 'CCSU-PHY101', name: 'Mathematical Physics & Newtonian Mechanics', universityId: 'uni-ccsu', courseId: 'course-ccsu-bsc', branchIds: ['br-ccsu-bsc-pcm'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Vector calculus, curvilinear coordinates, conservation laws, rotational dynamics, central forces, and special relativity.',
    keyHint: 'Kepler’s Second Law (equal areas in equal times) follows directly from angular momentum conservation.',
    units: ['Vector Algebra & Differential Operators', 'Gauss, Stokes & Green Integral Theorems', 'Newtonian Dynamics & Conservation Laws', 'Rotational Motion & Moment of Inertia', 'Central Force Motion & Fluid/Wave Mechanics'],
  },
  {
    code: 'CCSU-CHE101', name: 'Fundamentals of Chemistry', universityId: 'uni-ccsu', courseId: 'course-ccsu-bsc', branchIds: ['br-ccsu-bsc-pcm', 'br-ccsu-bsc-bio'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Atomic structure, chemical bonding, molecular orbital theory, periodic trends, stereochemistry, and organic mechanisms.',
    keyHint: 'Bond Order = (N_b - N_a) / 2 in Molecular Orbital Theory.',
    units: ['Molecular Polarity & Weak Interactions', 'Simple Bonding & Molecular Orbital Theory', 'Periodic Properties & s/p-Block Trends', 'Recapitulation of Organic Reaction Mechanisms', 'Stereochemistry & Conformational Analysis'],
  },
  {
    code: 'CCSU-MAT101', name: 'Differential Calculus & Matrices', universityId: 'uni-ccsu', courseId: 'course-ccsu-bsc', branchIds: ['br-ccsu-bsc-pcm'], semester: 1, credits: 6, category: 'Basic Science',
    summary: 'Limits, continuity, Rolle’s and Lagrange theorems, curvature, asymptotes, matrix rank, and Cayley-Hamilton theorem.',
    keyHint: 'Leibnitz Theorem gives the nth derivative of a product u(x)v(x).',
    units: ['Sequences, Limits & Continuity', 'Successive Differentiation & Mean Value Theorems', 'Partial Differentiation, Jacobians & Extrema', 'Asymptotes, Curvature & Curve Tracing', 'Matrices, Rank, Eigenvalues & Cayley-Hamilton'],
  },
  {
    code: 'CCSU-BOT101', name: 'Microbiology & Plant Pathology', universityId: 'uni-ccsu', courseId: 'course-ccsu-bsc', branchIds: ['br-ccsu-bsc-bio'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Microscopy, bacterial/viral structure, mycology, phytopathology disease cycles, and biofertilizer applications.',
    keyHint: 'Koch’s Postulates establish causal link between a specific pathogen and plant disease.',
    units: ['Microscopy, Staining & Sterilization', 'Bacteria, Archaea & Viral Replication', 'Fungi, Algae & Lichen Diversity', 'Plant Diseases, Symptoms & Control Measures', 'Biofertilizers, Biopesticides & Applied Microbiology'],
  },
  {
    code: 'CCSU-ZOO201', name: 'Cell Biology, Genetics & Molecular Biology', universityId: 'uni-ccsu', courseId: 'course-ccsu-bsc', branchIds: ['br-ccsu-bsc-bio'], semester: 2, credits: 4, category: 'Basic Science',
    summary: 'Organelle ultrastructure, cell cycle checkpoints, Mendelian/linkage genetics, DNA replication, and gene regulation.',
    keyHint: 'Central Dogma: DNA -> (Transcription) -> mRNA -> (Translation) -> Polypeptide.',
    units: ['Plasma Membrane & Cell Organelles', 'Mitosis, Meiosis & Cell Cycle Regulation', 'Mendelian Extensions, Linkage & Chromosomal Aberrations', 'DNA Replication, Transcription & Genetic Code', 'Lac/Trp Operons & Recombinant DNA Basics'],
  },

  // ---- CCSU B.Com. (NEP 2020) ----
  {
    code: 'CCSU-COM101', name: 'Business Organisation & Statistics', universityId: 'uni-ccsu', courseId: 'course-ccsu-bcom', branchIds: ['br-ccsu-bcom'], semester: 1, credits: 6, category: 'Core',
    summary: 'Sole proprietorship, partnership, joint-stock companies, dispersion measures, correlation, regression, and index numbers.',
    keyHint: 'Karl Pearson Correlation Coefficient r lies strictly in [-1, +1].',
    units: ['Forms of Business Organisation & Promotion', 'Company Formation & MSME Ecosystem', 'Central Tendency & Dispersion Measures', 'Correlation & Linear Regression Analysis', 'Index Numbers & Time-Series Forecasting'],
  },
  {
    code: 'CCSU-COM201', name: 'Business Regulatory Framework & Company Law', universityId: 'uni-ccsu', courseId: 'course-ccsu-bcom', branchIds: ['br-ccsu-bcom'], semester: 3, credits: 6, category: 'Core',
    summary: 'Indian Contract Act, Sale of Goods, Companies Act 2013 governance, MOA/AOA, directors, and winding up.',
    keyHint: 'Valid Contract Essentials: Offer + Acceptance + Lawful Consideration + Free Consent + Capacity.',
    units: ['Indian Contract Act: Essentials & Breach', 'Indemnity, Guarantee, Bailment & Agency', 'Sale of Goods Act & Negotiable Instruments', 'Companies Act 2013: Incorporation & MOA/AOA', 'Share Capital, Board Governance & Winding Up'],
  },
  {
    code: 'CCSU-COM301', name: 'Cost Accounting & Income Tax Law', universityId: 'uni-ccsu', courseId: 'course-ccsu-bcom', branchIds: ['br-ccsu-bcom'], semester: 4, credits: 6, category: 'Core',
    summary: 'Cost sheet preparation, overhead absorption, process costing, residential status, five heads of income, and deductions.',
    keyHint: 'Prime Cost = Direct Materials + Direct Labour + Direct Expenses.',
    units: ['Cost Concepts, Cost Sheet & Material Control', 'Labour Remuneration & Overhead Absorption', 'Job, Contract & Process Costing', 'Residential Status & Five Heads of Income', 'Chapter VI-A Deductions & Tax Computation'],
  },

  // ---- CCSU BBA ----
  {
    code: 'CCSU-BBA101', name: 'Fundamentals of Management & Business Economics', universityId: 'uni-ccsu', courseId: 'course-ccsu-bba', branchIds: ['br-ccsu-bba'], semester: 1, credits: 4, category: 'Core',
    summary: 'Management functions, MBO, demand forecasting, cost-output relationships, and market pricing decisions.',
    keyHint: 'Law of Diminishing Marginal Utility governs downward-sloping demand curves.',
    units: ['Management Schools & Classical/Modern Thought', 'Planning, MBO & Organizational Structure', 'Demand Analysis & Elasticity Forecasting', 'Production Laws & Cost-Output Behaviour', 'Market Structures & Pricing Strategies'],
  },
  {
    code: 'CCSU-BBA201', name: 'Accounting for Managers & Business Law', universityId: 'uni-ccsu', courseId: 'course-ccsu-bba', branchIds: ['br-ccsu-bba'], semester: 2, credits: 4, category: 'Core',
    summary: 'Financial statements, fund/cash flow analysis, break-even analysis, Indian Contract Act, and Consumer Protection Act.',
    keyHint: 'Break-Even Point (Units) = Fixed Costs / (Selling Price - Variable Cost per Unit).',
    units: ['Financial Statements & Accounting Standards', 'Ratio, Fund Flow & Cash Flow Analysis', 'Marginal Costing & Break-Even Decisions', 'Contract Law & Sale of Goods Essentials', 'Consumer Protection & LLP/Company Compliance'],
  },
  {
    code: 'CCSU-BBA301', name: 'Marketing, HR & Strategic Management', universityId: 'uni-ccsu', courseId: 'course-ccsu-bba', branchIds: ['br-ccsu-bba'], semester: 4, credits: 4, category: 'Core',
    summary: 'Consumer behaviour, branding, recruitment/appraisal, SWOT/Porter Five Forces, and corporate strategy.',
    keyHint: 'Porter’s Five Forces: Rivalry, New Entrants, Substitutes, Buyer Power, Supplier Power.',
    units: ['Marketing Mix, STP & Brand Positioning', 'Channel Management & Digital Promotion', 'HRP, Recruitment, Training & Performance Appraisal', 'Environmental Scanning, SWOT & Value Chain', 'Corporate-Level Strategy & Balanced Scorecard'],
  },

  // ---- CCSU BCA ----
  {
    code: 'CCSU-BCA101', name: 'C Programming & Computer Fundamentals', universityId: 'uni-ccsu', courseId: 'course-ccsu-bca', branchIds: ['br-ccsu-bca'], semester: 1, credits: 4, category: 'Core',
    summary: 'Number systems, logic gates, C syntax, loops, functions, pointers, structures, and sequential file processing.',
    keyHint: 'Pointer Dereferencing: *ptr accesses value at address stored in ptr.',
    units: ['Computer Architecture & Number Systems', 'Flowcharts, C Tokens & Control Statements', 'Functions, Recursion & Storage Classes', 'Arrays, Strings & Pointer Arithmetic', 'Structures, Unions & File Handling in C'],
  },
  {
    code: 'CCSU-BCA201', name: 'Data Structures & File Organisation', universityId: 'uni-ccsu', courseId: 'course-ccsu-bca', branchIds: ['br-ccsu-bca'], semester: 2, credits: 4, category: 'Core',
    summary: 'Arrays, linked lists, stacks, queues, binary trees, graphs, sorting/searching, and indexed file structures.',
    keyHint: 'Inorder traversal of a Binary Search Tree yields keys in sorted ascending order.',
    units: ['Asymptotic Notation & Linked Lists', 'Stacks, Infix-Postfix & Circular Queues', 'Trees, BST Operations & Traversals', 'Graph Traversals (BFS/DFS) & Hashing', 'Sorting Algorithms & File Organization'],
  },
  {
    code: 'CCSU-BCA301', name: 'OOP with C++ & Operating Systems', universityId: 'uni-ccsu', courseId: 'course-ccsu-bca', branchIds: ['br-ccsu-bca'], semester: 3, credits: 4, category: 'Core',
    summary: 'Classes, polymorphism, templates, process scheduling, deadlocks, paging/virtual memory, and disk scheduling.',
    keyHint: 'Virtual functions enable runtime polymorphism via vtable dispatch in C++.',
    units: ['Classes, Constructors & Operator Overloading', 'Inheritance, Virtual Functions & Templates', 'OS Process States & CPU Scheduling', 'Synchronization & Banker’s Deadlock Avoidance', 'Memory Paging, Page Replacement & File Systems'],
  },
  {
    code: 'CCSU-BCA401', name: 'DBMS, Web Technology & Java', universityId: 'uni-ccsu', courseId: 'course-ccsu-bca', branchIds: ['br-ccsu-bca'], semester: 4, credits: 4, category: 'Core',
    summary: 'ER modeling, SQL joins/normalization, HTML/CSS/JS, core Java OOP, exceptions, multithreading, and JDBC.',
    keyHint: 'BCNF requires every determinant in a functional dependency to be a candidate key.',
    units: ['ER Model, Relational Algebra & Normalization', 'SQL Queries, Joins, Views & Transactions', 'HTML5, CSS3 & Client-Side JavaScript', 'Core Java OOP, Packages & Exception Handling', 'Multithreading, Collections & JDBC Basics'],
  },
  {
    code: 'CCSU-BCA501', name: 'Computer Networks & Software Engineering', universityId: 'uni-ccsu', courseId: 'course-ccsu-bca', branchIds: ['br-ccsu-bca'], semester: 5, credits: 4, category: 'Core',
    summary: 'OSI/TCP-IP stack, IPv4 subnetting, routing/HTTP, SDLC models, SRS, COCOMO estimation, and software testing.',
    keyHint: 'TCP Three-Way Handshake: SYN -> SYN-ACK -> ACK establishes reliable byte stream.',
    units: ['OSI & TCP/IP Reference Models', 'Data Link Framing, CRC & MAC Protocols', 'IPv4 Subnetting, Routing & Transport Layer', 'SDLC, Agile, Requirements & DFD Modeling', 'Software Design, Testing Levels & Maintenance'],
  },

  // ---- CCSU LL.B. (3-Year) ----
  {
    code: 'CCSU-LLB101', name: 'Jurisprudence & Constitutional Law of India', universityId: 'uni-ccsu', courseId: 'course-ccsu-llb', branchIds: ['br-ccsu-llb'], semester: 1, credits: 4, category: 'Core',
    summary: 'Schools of jurisprudence, legal rights/personality, basic structure doctrine, Fundamental Rights, and judicial review.',
    keyHint: 'Kesavananda Bharati (1973): Parliament cannot alter the Basic Structure of the Constitution.',
    units: ['Nature, Sources & Schools of Jurisprudence', 'Legal Rights, Duties, Ownership & Possession', 'Constitutional Salient Features & Federalism', 'Fundamental Rights (Arts. 14–32) & Writs', 'Parliament, Judiciary & Amendment Powers'],
  },
  {
    code: 'CCSU-LLB201', name: 'Law of Contracts & Specific Relief', universityId: 'uni-ccsu', courseId: 'course-ccsu-llb', branchIds: ['br-ccsu-llb'], semester: 2, credits: 4, category: 'Core',
    summary: 'Proposal, acceptance, consideration, capacity, void agreements, discharge, damages, and specific performance remedies.',
    keyHint: 'Hadley v. Baxendale rule limits damages to natural consequences or contemplated losses.',
    units: ['Offer, Acceptance & Communication Rules', 'Consideration & Capacity to Contract', 'Free Consent: Coercion, Fraud & Mistake', 'Void Agreements, Quasi-Contracts & Discharge', 'Damages, Injunctions & Specific Relief Act'],
  },
  {
    code: 'CCSU-LLB301', name: 'Criminal Law (BNS / IPC) & Evidence (BSA)', universityId: 'uni-ccsu', courseId: 'course-ccsu-llb', branchIds: ['br-ccsu-llb'], semester: 3, credits: 4, category: 'Core',
    summary: 'Actus reus and mens rea, general exceptions, offences against body/property, relevancy, and burden of proof.',
    keyHint: 'Actus non facit reum nisi mens sit rea: guilt requires both wrongful act and guilty mind.',
    units: ['Elements of Crime & General Exceptions', 'Inchoate Offences & Joint Liability', 'Offences Against Human Body & Property', 'Relevancy, Admissions, Confessions & Dying Declarations', 'Burden of Proof, Presumptions & Witness Examination'],
  },
  {
    code: 'CCSU-LLB401', name: 'Family Law, Property Law & CPC', universityId: 'uni-ccsu', courseId: 'course-ccsu-llb', branchIds: ['br-ccsu-llb'], semester: 4, credits: 4, category: 'Core',
    summary: 'Marriage, succession and maintenance laws, Transfer of Property principles, res judicata, and civil suit procedure.',
    keyHint: 'Section 11 CPC (Res Judicata) bars re-litigation of issues finally decided between parties.',
    units: ['Hindu & Muslim Marriage, Divorce & Maintenance', 'Intestate Succession, Adoption & Guardianship', 'Transfer of Property: Sale, Mortgage & Lease', 'Civil Jurisdiction, Res Judicata & Pleadings', 'Decrees, Appeals, Execution & Limitation'],
  },

  // ---- CCSU B.A. LL.B. (5-Year) ----
  {
    code: 'CCSU-BAL101', name: 'Legal Method, Political Theory & Torts', universityId: 'uni-ccsu', courseId: 'course-ccsu-ballb', branchIds: ['br-ccsu-ballb'], semester: 1, credits: 4, category: 'Core',
    summary: 'Statutory interpretation, precedent/ratio decidendi, state sovereignty, negligence, defamation, and strict liability.',
    keyHint: 'Rylands v. Fletcher (Strict Liability) vs M.C. Mehta (Absolute Liability in India).',
    units: ['Sources of Law & Judicial Precedent', 'Statutory Interpretation & Legal Research', 'State, Sovereignty, Liberty & Justice', 'General Defences & Vicarious Tort Liability', 'Negligence, Nuisance, Defamation & Strict Liability'],
  },
  {
    code: 'CCSU-BAL301', name: 'Constitutional Governance & Administrative Law', universityId: 'uni-ccsu', courseId: 'course-ccsu-ballb', branchIds: ['br-ccsu-ballb'], semester: 5, credits: 4, category: 'Core',
    summary: 'Separation of powers, delegated legislation, principles of natural justice, tribunals, and judicial control of discretion.',
    keyHint: 'Natural Justice Pillars: Nemo judex in causa sua (no bias) & Audi alteram partem (fair hearing).',
    units: ['Rule of Law & Separation of Powers', 'Delegated Legislation & Legislative Control', 'Principles of Natural Justice & Fair Hearing', 'Judicial Review of Administrative Action', 'Ombudsman (Lokpal), Tribunals & PIL'],
  },
  {
    code: 'CCSU-BAL501', name: 'Corporate Law, Labour Law & International Law', universityId: 'uni-ccsu', courseId: 'course-ccsu-ballb', branchIds: ['br-ccsu-ballb'], semester: 7, credits: 4, category: 'Core',
    summary: 'Corporate personality, oppression/mismanagement, industrial disputes, treaties, and sovereign recognition.',
    keyHint: 'Salomon v. Salomon established separate corporate legal personality.',
    units: ['Corporate Personality & Lifting the Veil', 'Directors’ Duties & Minority Protection', 'Industrial Disputes & Social Security Codes', 'Sources & Subjects of International Law', 'Treaties, State Recognition & Dispute Settlement'],
  },

  // ---- CCSU B.Ed. ----
  {
    code: 'CCSU-BED101', name: 'Childhood, Growing Up & Contemporary India', universityId: 'uni-ccsu', courseId: 'course-ccsu-bed', branchIds: ['br-ccsu-bed'], semester: 1, credits: 4, category: 'Core',
    summary: 'Piaget/Vygotsky cognitive stages, adolescent development, constitutional values in education, and NEP 2020 vision.',
    keyHint: 'Vygotsky Zone of Proximal Development (ZPD): gap between independent and guided learning.',
    units: ['Growth, Development & Adolescent Psychology', 'Piaget, Vygotsky & Erikson Theories', 'Constitutional Right to Education (RTE 2009)', 'NEP 2020 5+3+3+4 Curricular Structure', 'Equity, Gender & Social Diversity in Schools'],
  },
  {
    code: 'CCSU-BED201', name: 'Learning, Teaching & Assessment', universityId: 'uni-ccsu', courseId: 'course-ccsu-bed', branchIds: ['br-ccsu-bed'], semester: 2, credits: 4, category: 'Core',
    summary: 'Behaviourism/constructivism, Bloom’s taxonomy, formative vs summative evaluation, rubrics, and diagnostic remediation.',
    keyHint: 'Bloom’s Revised Taxonomy: Remember -> Understand -> Apply -> Analyze -> Evaluate -> Create.',
    units: ['Learning Paradigms: Behaviourist to Constructivist', 'Instructional Design & Lesson Planning', 'Formative, Summative & CCE Assessment', 'Test Construction, Validity & Reliability', 'Rubrics, Portfolio Assessment & Statistics'],
  },
  {
    code: 'CCSU-BED301', name: 'Pedagogy of School Subjects & Inclusive Education', universityId: 'uni-ccsu', courseId: 'course-ccsu-bed', branchIds: ['br-ccsu-bed'], semester: 3, credits: 4, category: 'Core',
    summary: 'Inquiry-based pedagogy, ICT integration, Universal Design for Learning (UDL), and RPwD Act inclusive classrooms.',
    keyHint: 'Universal Design for Learning (UDL): multiple means of engagement, representation, and expression.',
    units: ['Pedagogical Content Knowledge & Aims', 'Activity, Project & Inquiry-Based Teaching', 'ICT Tools & Open Educational Resources', 'Inclusive Education & Diverse Learning Needs', 'School Internship & Action Research'],
  },

  // ---- CCSU B.Tech (SCRIET) ----
  {
    code: 'CCSU-BT101', name: 'Engineering Mathematics & Computing Basics', universityId: 'uni-ccsu', courseId: 'course-ccsu-btech', branchIds: ['br-ccsu-bt-cse', 'br-ccsu-bt-eng'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Matrices, differential calculus, ordinary differential equations, algorithms, and structured C programming.',
    keyHint: 'Eigenvalue Equation: det(A - lambda*I) = 0 solves characteristic polynomial.',
    units: ['Matrices, Rank & Eigenvalue Diagonalization', 'Multivariable Calculus & Maxima/Minima', 'First & Higher-Order Differential Equations', 'Algorithm Design & C Control Flow', 'Functions, Arrays, Pointers & Files in C'],
  },
  {
    code: 'CCSU-BT301', name: 'Data Structures, Digital Logic & OOP', universityId: 'uni-ccsu', courseId: 'course-ccsu-btech', branchIds: ['br-ccsu-bt-cse', 'br-ccsu-bt-eng'], semester: 3, credits: 4, category: 'Core',
    summary: 'Boolean minimization (K-Map), sequential circuits, linked lists, trees, graphs, and C++ object-oriented abstractions.',
    keyHint: 'K-Map grouping in powers of 2 eliminates complemented variable pairs.',
    units: ['Boolean Algebra, K-Maps & Combinational Logic', 'Flip-Flops, Counters & Sequential Circuits', 'Linked Lists, Stacks & Queues', 'Trees, Graphs & Sorting Algorithms', 'OOP Abstraction, Inheritance & Polymorphism'],
  },
  {
    code: 'CCSU-BT501', name: 'Database Systems, OS & Computer Networks', universityId: 'uni-ccsu', courseId: 'course-ccsu-btech', branchIds: ['br-ccsu-bt-cse'], semester: 5, credits: 4, category: 'Core',
    summary: 'Relational SQL, ACID concurrency, process scheduling, virtual memory, TCP/UDP, and HTTP/DNS protocols.',
    keyHint: 'ACID Properties: Atomicity, Consistency, Isolation, Durability.',
    units: ['ER Modeling, SQL & Normal Forms', 'Transactions, Locking & Recovery', 'CPU Scheduling, Deadlocks & Paging', 'TCP/IP Architecture & IPv4 Subnetting', 'Transport Protocols, DNS, HTTP & Security'],
  },

  // ---- CCSU M.A., M.Sc., M.Com., MBA, MCA ----
  {
    code: 'CCSU-MA101', name: 'Political Thought & Comparative Politics', universityId: 'uni-ccsu', courseId: 'course-ccsu-ma', branchIds: ['br-ccsu-ma'], semester: 1, credits: 4, category: 'Core',
    summary: 'Plato to Marx, modern Indian political thought (Gandhi, Ambedkar), institutionalism, and comparative party systems.',
    keyHint: 'Comparative Method isolates institutional variables across parliamentary and presidential regimes.',
    units: ['Classical & Medieval Political Philosophy', 'Social Contract: Hobbes, Locke & Rousseau', 'Modern Indian Political Thinkers', 'Approaches to Comparative Politics', 'Constitutionalism, Parties & Electoral Systems'],
  },
  {
    code: 'CCSU-MA201', name: 'Macroeconomics & Development Policy', universityId: 'uni-ccsu', courseId: 'course-ccsu-ma', branchIds: ['br-ccsu-ma'], semester: 2, credits: 4, category: 'Core',
    summary: 'IS-LM equilibrium, inflation-unemployment Phillips curve, Solow growth model, fiscal policy, and Indian planning.',
    keyHint: 'IS-LM Equilibrium simultaneously clears goods (I=S) and money (L=M) markets.',
    units: ['National Income & Keynesian Multiplier', 'IS-LM & Mundell-Fleming Open Economy', 'Inflation, Monetary Policy & Phillips Curve', 'Solow & Endogenous Growth Models', 'Poverty, Inequality & Indian Fiscal Policy'],
  },
  {
    code: 'CCSU-MA301', name: 'Literary Criticism & Research Methodology', universityId: 'uni-ccsu', courseId: 'course-ccsu-ma', branchIds: ['br-ccsu-ma'], semester: 3, credits: 4, category: 'Humanities',
    summary: 'Aristotle/Longinus, Romanticism, New Criticism, post-structuralism, postcolonial theory, and MLA/APA academic citation.',
    keyHint: 'Primary vs Secondary Sources: textual evidence anchors critical theory claims.',
    units: ['Classical & Neoclassical Literary Theory', 'Romantic, Victorian & Modernist Criticism', 'Formalism, Structuralism & Post-Structuralism', 'Postcolonial & Feminist Literary Approaches', 'Research Proposal, Ethics & Citation Styles'],
  },
  {
    code: 'CCSU-MSC101', name: 'Advanced Quantum & Statistical Physics', universityId: 'uni-ccsu', courseId: 'course-ccsu-msc', branchIds: ['br-ccsu-msc'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Hilbert spaces, Dirac notation, perturbation theory, WKB approximation, ensembles, and Bose-Einstein/Fermi-Dirac statistics.',
    keyHint: 'Partition Function Z = sum_i exp(-E_i / k_B T) encodes thermodynamic potentials.',
    units: ['Linear Vector Spaces & Dirac Formalism', 'Angular Momentum & Spin Algebra', 'Time-Independent & Time-Dependent Perturbation', 'Canonical & Grand Canonical Ensembles', 'Quantum Statistics: Fermi-Dirac & Bose-Einstein'],
  },
  {
    code: 'CCSU-MSC201', name: 'Real Analysis, Algebra & Topology', universityId: 'uni-ccsu', courseId: 'course-ccsu-msc', branchIds: ['br-ccsu-msc'], semester: 1, credits: 4, category: 'Basic Science',
    summary: 'Lebesgue measure and integration, Sylow theorems, Galois extensions, metric spaces, compactness, and connectedness.',
    keyHint: 'Heine-Borel Theorem: subsets of R^n are compact iff they are closed and bounded.',
    units: ['Riemann-Stieltjes & Lebesgue Measure', 'Lp Spaces & Convergence Theorems', 'Group Actions, Sylow Theorems & Rings', 'Field Extensions & Galois Theory Basics', 'Topological Spaces, Compactness & Connectedness'],
  },
  {
    code: 'CCSU-MSC301', name: 'Advanced Organic Chemistry & Spectroscopy', universityId: 'uni-ccsu', courseId: 'course-ccsu-msc', branchIds: ['br-ccsu-msc'], semester: 2, credits: 4, category: 'Basic Science',
    summary: 'Pericyclic reactions, Woodward-Hoffmann rules, asymmetric synthesis, photochemistry, and 2D NMR structure elucidation.',
    keyHint: 'Woodward-Hoffmann Selection Rules predict thermal vs photochemical stereochemistry.',
    units: ['Reactive Intermediates & Hammett LFER', 'Pericyclic Reactions & Frontier Orbitals', 'Asymmetric Synthesis & Organocatalysis', 'Organic Photochemistry & Rearrangements', 'Combined UV, IR, 1H/13C NMR & MS Elucidation'],
  },
  {
    code: 'CCSU-MSC401', name: 'Molecular Biotechnology & Research Methods', universityId: 'uni-ccsu', courseId: 'course-ccsu-msc', branchIds: ['br-ccsu-msc'], semester: 3, credits: 4, category: 'Basic Science',
    summary: 'PCR/qPCR, CRISPR gene editing, recombinant expression vectors, proteomics, bioinformatics, and biostatistics.',
    keyHint: 'qPCR Quantification: lower Ct value indicates higher initial target template abundance.',
    units: ['Cloning Vectors, Restriction & Ligation', 'PCR, qPCR & Next-Gen Sequencing Basics', 'CRISPR-Cas9 & Functional Genomics', 'Protein Expression, Purification & ELISA', 'Bioinformatics Databases & Experimental Biostatistics'],
  },
  {
    code: 'CCSU-MC101', name: 'Management Accounting & Financial Analysis', universityId: 'uni-ccsu', courseId: 'course-ccsu-mcom', branchIds: ['br-ccsu-mcom'], semester: 1, credits: 4, category: 'Core',
    summary: 'Activity-based costing, standard costing variances, capital budgeting (NPV/IRR), and responsibility accounting.',
    keyHint: 'Accept project when NPV > 0 and IRR > Cost of Capital (WACC).',
    units: ['Management Accounting & Responsibility Centers', 'Activity-Based & Standard Costing', 'Flexible Budgeting & Variance Analysis', 'Capital Budgeting: NPV, IRR & Payback', 'Financial Statement & DuPont Analysis'],
  },
  {
    code: 'CCSU-MC201', name: 'Corporate Tax Planning & International Business', universityId: 'uni-ccsu', courseId: 'course-ccsu-mcom', branchIds: ['br-ccsu-mcom'], semester: 2, credits: 4, category: 'Core',
    summary: 'Corporate tax computation, MAT, GST input tax credit, transfer pricing, WTO/FEMA frameworks, and export finance.',
    keyHint: 'Tax Planning is legal arrangement within statutory deductions unlike illegal tax evasion.',
    units: ['Corporate Tax Assessment & MAT Provisions', 'Tax Planning for Capital Structure & Mergers', 'GST Framework, Supply & Input Tax Credit', 'International Trade Theories, WTO & FEMA', 'Forex Risk Management & Export Documentation'],
  },
  {
    code: 'CCSU-MBA101', name: 'Managerial Economics & Quantitative Techniques', universityId: 'uni-ccsu', courseId: 'course-ccsu-mba', branchIds: ['br-ccsu-mba'], semester: 1, credits: 4, category: 'Core',
    summary: 'Demand elasticity, production optimization, linear programming, PERT/CPM project networks, and decision analysis.',
    keyHint: 'PERT Expected Time: t_e = (t_o + 4*t_m + t_p) / 6.',
    units: ['Marginal Analysis & Demand Forecasting', 'Pricing Under Oligopoly & Game Theory', 'Linear Programming & Simplex Sensitivity', 'Transportation, Assignment & Queuing Models', 'PERT/CPM Scheduling & Decision Trees'],
  },
  {
    code: 'CCSU-MBA201', name: 'Corporate Finance, Marketing & HR Strategy', universityId: 'uni-ccsu', courseId: 'course-ccsu-mba', branchIds: ['br-ccsu-mba'], semester: 2, credits: 4, category: 'Core',
    summary: 'WACC and capital structure, dividend policy, B2B/B2C brand strategy, talent analytics, and strategic execution.',
    keyHint: 'WACC = (E/V)*K_e + (D/V)*K_d*(1 - T_c).',
    units: ['Cost of Capital (WACC) & Leverage', 'Capital Structure & Dividend Theories', 'Strategic Marketing & Digital Funnel Metrics', 'Compensation, Industrial Relations & HR Metrics', 'Competitive Advantage & Corporate Governance'],
  },
  {
    code: 'CCSU-MCA101', name: 'Advanced Algorithms, Python & DBMS', universityId: 'uni-ccsu', courseId: 'course-ccsu-mca', branchIds: ['br-ccsu-mca'], semester: 1, credits: 4, category: 'Core',
    summary: 'Dynamic programming, graph optimization, Pythonic data pipelines, relational query optimization, and transaction recovery.',
    keyHint: 'Two-Phase Locking (2PL) guarantees conflict serializability in concurrent transactions.',
    units: ['Divide-and-Conquer & Dynamic Programming', 'Greedy, Graph Shortest Paths & Flows', 'Python OOP, Iterators & Data Processing', 'Query Optimization & Indexing (B+ Trees)', 'Concurrency Control, 2PL & ARIES Recovery'],
  },
  {
    code: 'CCSU-MCA201', name: 'Distributed Computing, Cloud & Information Security', universityId: 'uni-ccsu', courseId: 'course-ccsu-mca', branchIds: ['br-ccsu-mca'], semester: 3, credits: 4, category: 'Core',
    summary: 'Microservices, consensus, cloud architecture, AES/RSA cryptography, TLS, and OWASP application security.',
    keyHint: 'CIA Triad: Confidentiality, Integrity, and Availability guide security architecture.',
    units: ['Distributed Models, RPC & Message Queues', 'Cloud IaaS/PaaS/SaaS & Containerization', 'Symmetric (AES) & Asymmetric (RSA/ECC) Crypto', 'TLS/PKI, Digital Signatures & Authentication', 'OWASP Top 10 & Secure Software Engineering'],
  },
];

export const AKTU_CCSU_SUBJECTS: Subject[] = RAW_AKTU_CCSU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  return {
    id: `sub-${slug}`,
    code: def.code,
    name: def.name,
    universityId: def.universityId,
    courseId: def.courseId,
    branchIds: def.branchIds,
    semester: def.semester,
    credits: def.credits,
    category: def.category,
    summary: def.summary,
    units: def.units.map((title, idx) => ({
      id: `u-${slug}-${idx + 1}`,
      unitNumber: idx + 1,
      title,
      topics: [
        { id: `t-${slug}-${idx + 1}-1`, title: `Core principles and definitions of ${title}` },
        { id: `t-${slug}-${idx + 1}-2`, title: `Methods, frameworks, and analytical models in ${title}` },
        { id: `t-${slug}-${idx + 1}-3`, title: `Case studies, worked examples, and exam applications` },
      ],
    })),
  };
});

export const AKTU_CCSU_NOTES: StudyNote[] = RAW_AKTU_CCSU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  const uniLabel = def.universityId === 'uni-ccsu' ? 'CCSU Meerut' : 'AKTU';
  const unitSections = def.units
    .map(
      (title, idx) =>
        `## Unit ${idx + 1}: ${title}\n- Clarify core definitions, assumptions, and notation.\n- Include a clean diagram, table, or statutory/formula reference where applicable.\n- Practice one 2-mark conceptual question and one 7-mark analytical problem.`
    )
    .join('\n\n');

  return {
    id: `note-${slug}-complete`,
    title: `${def.code} Complete Units 1–5 Revision Guide`,
    subjectCode: def.code,
    authorName: 'StudySphere Editorial Team',
    license: 'Original StudySphere',
    summary: `Original ${uniLabel} revision guide for ${def.name} covering Units 1–5, key principles, and structured exam preparation.`,
    contentMarkdown: `# ${def.code} — ${def.name}\n\n> **Core Takeaway:** ${def.keyHint}\n\n${def.summary}\n\n${unitSections}\n\n## Pre-Exam Checklist\n${def.units.map((t, i) => `- [ ] Revise Unit ${i + 1}: ${t}`).join('\n')}`,
    featured: def.code === 'MTCS101' || def.code === 'CCSU-BCA101' || def.code === 'CCSU-LLB101',
    publishedAt: '2026-12-17',
  };
});

export const AKTU_CCSU_PYQS: PyqPaper[] = RAW_AKTU_CCSU_SUBJECTS.map((def) => {
  const slug = def.code.toLowerCase();
  return {
    id: `pyq-${slug}-2026`,
    title: `${def.code} ${def.name} — 70-Mark Exam Practice Blueprint`,
    subjectCode: def.code,
    examYear: 2026,
    examSession: def.semester % 2 === 1 ? 'Odd Semester' : 'Even Semester',
    paperType: 'Original Practice Blueprint',
    authorNote: `Original 70-mark Section A/B/C exam practice blueprint aligned to Units 1–5 of ${def.code}.`,
    durationMinutes: 180,
    maxMarks: 70,
    featured: def.code === 'MTCS101' || def.code === 'CCSU-BCA101' || def.code === 'CCSU-LLB101',
    publishedAt: '2026-12-17',
    sections: [
      {
        name: 'Section A — Short Conceptual Questions (7 × 2 = 14 Marks)',
        instruction: 'Answer all seven questions briefly and concisely.',
        questions: def.units
          .map((title, idx) => ({
            number: `Q1(${String.fromCharCode(97 + idx)})`,
            text: `Define the primary concept or principle from ${title}.`,
            marks: 2,
            unitNumber: idx + 1,
          }))
          .concat([
            {
              number: 'Q1(f)',
              text: `State one real-world application of ${def.name}.`,
              marks: 2,
              unitNumber: 4,
            },
            {
              number: 'Q1(g)',
              text: `Note one key distinction or rule from ${def.units[4]}.`,
              marks: 2,
              unitNumber: 5,
            },
          ]),
      },
      {
        name: 'Section B — Analytical Questions (Attempt Any 3 × 7 = 21 Marks)',
        instruction: 'Attempt any three questions with clear reasoning, diagrams, or derivations.',
        questions: def.units.slice(0, 3).map((title, idx) => ({
          number: `Q2(${String.fromCharCode(97 + idx)})`,
          text: `Explain ${title} thoroughly and illustrate with a concrete example or structured comparison.`,
          marks: 7,
          unitNumber: idx + 1,
        })),
      },
      {
        name: 'Section C — Long / Application Questions (5 × 7 = 35 Marks)',
        instruction: 'Attempt one question from each unit (Units 1 to 5).',
        questions: def.units.map((title, idx) => ({
          number: `Q${idx + 3}`,
          text: `[Unit ${idx + 1}: ${title}] Critically analyse the core methodology, advantages, limitations, and practical application of ${title}.`,
          marks: 7,
          unitNumber: idx + 1,
        })),
      },
    ],
  };
});
