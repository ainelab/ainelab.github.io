export const RESEARCH = [
  {
    tag: 'Clinical',
    title: 'Clinical & translational neuroscience',
    body: 'Envelope-based changepoint segmentation of seizures, seizure-network dynamics for localisation, and presurgical MEG-derived network-control metrics in temporal lobe epilepsy, across non-invasive and intracranial (EEG, MEG, SEEG) recordings.',
    img: '/research/seizure-seeg.png',
    credit: 'Three-phase seizure segmentation from SEEG. Annals of Biomedical Engineering (2026).',
  },
  {
    tag: 'Networks',
    title: 'Brain connectivity & functional networks',
    body: 'Nonlinear phase-based functional connectivity (phase-lag index, phase-locking value) mapping how distributed brain regions coordinate, together with interaction between the central and autonomic nervous systems through phase synchronization.',
    img: '/research/connectome.png',
    credit: 'Whole-brain functional connectivity network. Human Brain Mapping (2024).',
  },
  {
    tag: 'Behaviour',
    title: 'Impulsivity, cognition & behaviour',
    body: 'Data-driven whole-brain connectome markers of trait impulsivity, using connectome-based predictive modelling linking brain networks to individual differences in behaviour.',
    img: '/research/topomaps.png',
    credit: 'EEG topographies across impulsivity levels. Int. J. Neural Systems (2023).',
  },
  {
    tag: 'XAI',
    title: 'Interpretable machine learning for neural data',
    body: 'Explainable models (SHAP, feature-importance) and leakage-aware validation that reveal which physiological patterns drive a prediction, not accuracy alone.',
    img: '/research/sa-cnn.png',
    credit: 'Self-attention CNN for EEG emotion recognition. Biomed. Signal Process. Control (2026).',
  },
  {
    tag: 'Emotion',
    title: 'Affective computing & emotion recognition',
    body: 'Decoding emotional states from neural signals using advanced time–frequency analysis and machine learning.',
    img: '/research/bispectrum.png',
    credit: 'Bispectral quadratic phase coupling of EEG across emotions. Biomed. Phys. Eng. Express (2026).',
  },
];

// Big open questions: curiosity hooks for prospective students. Each ties to a real research area.
export const QUESTIONS = [
  { q: 'Can we see a seizure coming before it happens?', tie: 'Seizure dynamics & localisation from SEEG and MEG.' },
  { q: 'What does an emotion look like inside a brainwave?', tie: 'Affective computing from EEG time–frequency signatures.' },
  { q: 'Can an AI read the brain, and explain itself?', tie: 'Interpretable machine learning for neural data.' },
  { q: 'How does a single thought ripple across the whole brain?', tie: 'Brain connectivity & network neuroscience.' },
];

export const METHODS = [
  'Neural signal processing', 'EEG · MEG · SEEG analysis', 'Brain connectivity & network neuroscience',
  'Machine learning & AI', 'Statistical learning & time-series', 'Dynamical systems & modelling',
  'Clinical & translational neuroscience',
];

export const PROJECTS = [
  {
    level: 'PhD / M.Tech',
    title: 'Seizure-onset localisation from SEEG',
    body: 'Envelope-based changepoint analysis and network dynamics to segment seizures and localise onset zones from intracranial recordings.',
    skills: ['SEEG', 'Changepoint', 'Networks'],
  },
  {
    level: 'PhD',
    title: 'Contrastive learning of ictal patterns',
    body: 'Self-supervised representations of stereo-EEG to discover ictal onset patterns without hand-labelled data.',
    skills: ['Self-supervised', 'Deep learning', 'SEEG'],
  },
  {
    level: 'PhD / M.Tech',
    title: 'MEG network markers in Parkinson’s',
    body: 'Network-control and connectivity metrics from MEG to distinguish clinical states and track disease-related change.',
    skills: ['MEG', 'Connectivity', 'Control theory'],
  },
  {
    level: 'M.Tech / UG',
    title: 'Interpretable EEG emotion models',
    body: 'Explainable ML on bispectral and superlet-transform features for subject-independent emotion recognition.',
    skills: ['EEG', 'Explainable AI', 'Time-frequency'],
  },
  {
    level: 'UG',
    title: 'Brain-network modelling toolkit',
    body: 'Spectral graph and graph-OU models linking structural connectomes to measured neural dynamics.',
    skills: ['Graph models', 'Python', 'Simulation'],
  },
];

// Selected recent publications (full list on Google Scholar).
export const PUBLICATIONS = [
  {
    year: 2026, venue: 'IEEE Transactions on Biomedical Engineering',
    title: 'Identifiability of Spectral Graph Model Parameters in Clinical MEG: Implications for Biophysical Interpretation and SOZ Localization',
    authors: 'Kumar H, Seshadri NPG, Nair N, Najm I, Burgess R, Alexopoulos A, Murakami H, Krishnan B',
    link: 'https://doi.org/10.1109/TBME.2026.3730069',
  },
  {
    year: 2026, venue: 'IEEE EMBC 2026',
    title: 'Transformer-Based End-to-End Localization of Seizure Onset Zones in Temporal Lobe Epilepsy from Stereo-Electroencephalography',
    authors: 'Banappa HS, Kumar H, Seshadri NPG, Baek H, Alexopoulos A, Bulacio JC, Serletis D, Krishnan B',
    link: 'https://doi.org/10.1109/EMBC60369.2026.11837551',
  },
  {
    year: 2026, venue: 'Biomedical Physics & Engineering Express',
    title: 'Subject-independent emotion recognition with EEG bispectral quadratic phase coupling features and explainable machine learning',
    authors: 'Kumar H, Ganapathy N, Puthankattil SD, Swaminathan R',
    link: 'https://iopscience.iop.org/article/10.1088/2057-1976/ae711a',
    img: '/research/bispectrum.png',
  },
  {
    year: 2026, venue: 'Annals of Biomedical Engineering',
    title: 'Three-Phase Seizure Segmentation in Stereotactic EEG Using Envelope-Based Multivariate Changepoint Analysis',
    authors: 'Kumar H, Seshadri NPG, Martinez D, Najm I, Alexopoulos A, Bulacio JC, Serletis D, Krishnan B',
    link: 'https://doi.org/10.1007/s10439-026-04097-7',
    img: '/research/seizure-seeg.png',
  },
  {
    year: 2026, venue: 'Biomedical Signal Processing and Control',
    title: 'EEG-based emotion recognition using super-resolution superlet transform and self-attention convolutional neural network',
    authors: 'Kumar H, Govindarajan S, Ramakrishnan MS, Karthick PA, Ganapathy N',
    link: 'https://www.sciencedirect.com/science/article/pii/S1746809426009043',
  },
  {
    year: 2026, venue: 'Epilepsia',
    title: 'Presurgical MEG-derived network control metrics distinguish successful hippocampal resection vs sparing in temporal lobe epilepsy',
    authors: 'Seshadri NPG, Kumar H, John NS, Alexopoulos AV, Burgess RC, Murakami H, et al.',
    link: '',
  },
  {
    year: 2025, venue: 'IEEE Sensors Letters',
    title: 'Analysis of Dynamics of EEG Signals in Emotional Valence Using Super-Resolution Superlet Transform',
    authors: 'Kumar H, Ganapathy N, Swaminathan R',
    link: 'https://doi.org/10.1109/LSENS.2025.3526907',
  },
  {
    year: 2024, venue: 'Human Brain Mapping',
    title: 'Functional Brain Networks of Trait Impulsivity: A Connectome-Based Predictive Modeling Analysis',
    authors: 'Hüpen P, Kumar H, Swaminathan R, Habel U, Wagels L',
    link: 'https://doi.org/10.1002/hbm.70059',
    img: '/research/connectome.png',
  },
  {
    year: 2024, venue: 'IEEE Access',
    title: 'Exploring Central-Peripheral Nervous System Interaction Through Multimodal Biosignals: A Systematic Review',
    authors: 'Banik S, Kumar H, Ganapathy N, Swaminathan R',
    link: 'https://doi.org/10.1109/ACCESS.2024.3392069',
  },
  {
    year: 2023, venue: 'International Journal of Neural Systems',
    title: 'Impulsivity Classification Using EEG Power and Explainable Machine Learning',
    authors: 'Hüpen P, Kumar H*, Shymanskaya A, Swaminathan R, Habel U',
    link: 'https://doi.org/10.1142/S0129065723500065',
  },
];

// Institutional homes & collaborations — text-based credibility strip (swap for logos when available).
export const AFFILIATIONS = [
  'IIT Indore',
  'Mehta Family School of BSBE',
  'Neurological Institute, Cleveland Clinic, USA',
  'University Hospital RWTH Aachen, Germany',
  'DAAD',
];

export const STATS = [
  ['3', 'recording modalities', 'EEG · MEG · SEEG'],
  ['5', 'research areas', 'signals to behaviour'],
  ['20+', 'publications', 'journals & conferences'],
  ['∞', 'brain networks', 'dynamic & interpretable'],
];

// Dated updates, newest first. Seeded from recent publications & lab milestones; edit freely.
export const NEWS = [
  { date: 'Dec 2026', tag: 'Outreach', text: 'Dr. Kumar served as a resource person for the 5-Day Faculty Development Program on Emerging Paradigms in Intelligent Computing at SSN College of Engineering, Chennai.' },
  { date: 'Dec 2026', tag: 'Invited talk', text: 'Dr. Kumar gave an invited talk, “Precision Neurology from Brain Signals”, at CARE Conference 2026, IIT Indore.' },
  { date: 'Oct 2026', tag: 'Invited talk', text: 'Dr. Kumar gave an invited talk, “A parameter that wasn\'t there”, at the IEEE Workshop on AI and Computing in Healthcare, IIT Indore.' },
  { date: 'Aug 2026', tag: 'Publication', text: 'New paper on identifiability of spectral graph model parameters in clinical MEG published in IEEE Transactions on Biomedical Engineering.' },
  { date: 'Jul 2026', tag: 'Lab', text: 'AI-NE Lab established at IIT Indore within the Mehta Family School of Biosciences & Biomedical Engineering.' },
  { date: 'Jun 2026', tag: 'Publication', text: 'MEG-derived network control metrics for temporal lobe epilepsy accepted at Epilepsia.' },
  { date: 'May 2026', tag: 'Publication', text: 'New paper on subject-independent EEG emotion recognition with bispectral features and explainable ML published in Biomedical Physics & Engineering Express.' },
  { date: 'Apr 2026', tag: 'Publication', text: 'Work on envelope-based changepoint segmentation of seizures in stereotactic EEG published in Annals of Biomedical Engineering.' },
  { date: 'Apr 2026', tag: 'Publication', text: 'EEG emotion recognition with super-resolution superlet transform and self-attention CNN published in Biomedical Signal Processing and Control.' },
];

// Highlights carousel: text-based achievement cards (no photos needed). Edit freely.
export const HIGHLIGHTS = [
  { kicker: 'Multimodal', title: 'EEG, MEG & SEEG', body: 'From non-invasive recordings to intracranial signals, studying brain dynamics across scales.' },
  { kicker: 'Clinical impact', title: 'Seizure localisation from SEEG', body: 'Data-driven segmentation and network dynamics to support epilepsy surgery decisions.' },
  { kicker: 'Interpretable AI', title: 'Explainable models for brain data', body: 'ML that reveals physiological and clinical patterns, not just predictions.' },
  { kicker: 'Collaborations', title: 'From bench to bedside', body: 'Ties to Cleveland Clinic Epilepsy Center, USA and University Hospital RWTH Aachen, Germany.' },
];

// Members: the PI is real; open positions are advertised honestly instead of placeholder people.
export const PI = {
  name: 'Dr. Himanshu Kumar',
  role: 'Principal Investigator · Assistant Professor',
  affil: 'Mehta Family School of Biosciences & Biomedical Engineering, IIT Indore',
  bio: 'Biomedical signal processing, neurotechnology, and machine learning: EEG/SEEG/MEG, seizure characterisation, affective computing, and brain-network analysis. Previously a postdoctoral fellow at Cleveland Clinic Epilepsy Center, USA and, during his PhD, a DAAD Bi-National Guided Research Fellow and guest scientist at University Hospital RWTH Aachen, Germany. Integrated B.Tech–M.Tech in Biomedical Engineering, IIIT Allahabad; PhD, IIT Madras.',
  awards: [
    'DAAD Bi-National Guided Research Fellow, RWTH Aachen, Germany',
    'AROP Fellowship, Uniklinik RWTH Aachen, Germany',
    'Postdoctoral Fellow, Cleveland Clinic Epilepsy Center, USA',
    'Medal for academic excellence, IIIT Allahabad',
  ],
  links: [
    ['Website', 'https://himsriv24.github.io'],
    ['Scholar', 'https://scholar.google.com/citations?user=rlqKrlwAAAAJ'],
    ['ORCID', 'https://orcid.org/0000-0003-3255-4588'],
    ['Email', 'mailto:himanshu@iiti.ac.in'],
  ],
};

// Current lab members, shown on the People page below the PI.
export const MEMBERS = [
  { name: 'Prinshi Srivastava', role: 'Remote Intern', body: 'Third-year B.Tech student in Biotechnology, GCRG Group of Institutions (AKTU).' },
  { name: 'Ritika Jain', role: 'Remote Intern', body: 'Second-year B.Tech student in Electronics and Communication Engineering, MANIT Bhopal.' },
];

export const OPENINGS = [
  { level: 'PhD', body: 'Fully engaged doctoral research in neural signal processing, epilepsy, or AI for neuroscience.' },
  { level: 'M.Tech', body: 'Thesis projects on EEG/MEG analysis, brain networks, or interpretable machine learning.' },
  { level: 'Undergraduate', body: 'Project and internship roles for curious students across engineering and brain health.' },
];

// Teaching at IIT Indore.
export const TEACHING = [
  { code: 'BSE 637', title: 'Bioelectronics and Biomedical Sensors', term: 'Fall 2026', credits: '2-1-0 (3)', note: 'Principles of bioelectronics and sensing for physiological measurement. Co-taught with other faculty.' },
  { code: 'BSE 644 / 444', title: 'Biomedical Signal and Image Processing', term: 'Fall 2026', credits: '2-1-0 (3)', note: 'Signal and image processing methods for biomedical data. Co-taught with other faculty.' },
  { code: 'BSE 647', title: 'Medical Device Design and Dissection', term: 'Fall 2026', credits: '0-1-4 (3)', note: 'Lab course on design and dissection of medical devices. Co-taught with other faculty.' },
];

// PI photo strip on the People page, newest first. `file` is a name in src/assets/moments/;
// `desc` is the sentence under the photo, `caption` the event line; `pos` (optional) is the CSS object-position for the crop.
export const MOMENTS = [
  { file: '2026-care-talk.jpg', pos: '50% 50%', desc: 'Dr. Kumar giving an invited talk, “Precision Neurology from Brain Signals”, on going from recordings to patient-specific measurements, models and decisions.', caption: 'CARE Conference 2026 · IIT Indore', alt: 'Himanshu Kumar on stage in front of the title slide “Precision Neurology from Brain Signals” at CARE Conference 2026' },
  { file: '2026-ieee-aich-talk.jpg', desc: 'Dr. Kumar giving an invited talk, “A parameter that wasn\'t there”, on what resting-state MEG can reveal about brain tissue in drug-resistant epilepsy.', caption: 'IEEE Workshop on AI and Computing in Healthcare · IIT Indore, 2026', alt: 'Himanshu Kumar speaking with a microphone in front of a slide on MRI, MEG and source-space spectra' },
  { file: '2026-cleveland-clinic.jpg', pos: '50% 45%', desc: 'Dr. Kumar at Cleveland Clinic during his postdoctoral fellowship at the Neurological Institute.', caption: 'Neurological Institute, Cleveland Clinic · Cleveland, USA', alt: 'Himanshu Kumar on the Cleveland Clinic main campus, with the reflecting pool and a clinic building behind him' },
  { file: '2026-assfn.jpg', pos: '50% 25%', desc: 'Dr. Kumar at the ASSFN Biennial Meeting, joining neurosurgeons and engineers working on stereotactic and functional neurosurgery.', caption: 'ASSFN Biennial Meeting · Cleveland, 2026', alt: 'Himanshu Kumar beside the ASSFN 2026 Biennial Meeting banner' },
  { file: '2025-aes-poster.jpg', desc: 'Dr. Kumar presenting unsupervised, contrastive learning of seizure-onset patterns from stereo-EEG.', caption: 'American Epilepsy Society (AES) 2025 · Atlanta', alt: 'Himanshu Kumar standing beside his stereo-EEG seizure-onset poster at the AES 2025 Annual Meeting' },
  { file: '2025-aes.jpg', desc: 'Dr. Kumar at the American Epilepsy Society Annual Meeting, sharing seizure-network research with clinicians and scientists.', caption: 'AES Annual Meeting · Atlanta, 2025', alt: 'Himanshu Kumar in front of the AES 2025 Annual Meeting sign' },
  { file: '2024-convocation.jpg', pos: '50% 30%', desc: 'Dr. Kumar receiving his PhD from IIT Madras at the institute\'s 61st Convocation.', caption: 'PhD convocation, IIT Madras · Chennai, 2024', alt: 'Himanshu Kumar receiving his PhD degree on stage at the IIT Madras 61st Convocation' },
  { file: '2022-embc-poster.jpg', pos: '50% 30%', desc: 'Dr. Kumar presenting his doctoral research to the biomedical engineering community.', caption: 'IEEE EMBC 2022 · Glasgow, UK', alt: 'Himanshu Kumar presenting a digital poster at IEEE EMBC 2022' },
  { file: '2022-embc.jpg', pos: '50% 60%', desc: 'Dr. Kumar at IEEE EMBC, the annual conference of the IEEE Engineering in Medicine and Biology Society.', caption: 'IEEE EMBC 2022 · Glasgow, UK', alt: 'Himanshu Kumar at the IEEE EMBC 2022 welcome banner in Glasgow' },
  { file: '2022-memea-talk.jpg', desc: 'Dr. Kumar giving a talk on time- and frequency-domain analysis of surface EMG during APB muscle abduction.', caption: 'IEEE MeMeA 2022 · Taormina, Italy', alt: 'Himanshu Kumar giving an oral presentation at a podium at IEEE MeMeA 2022' },
  { file: '2022-nice.jpg', desc: 'Dr. Kumar with colleagues at Medical Informatics Europe, Europe\'s flagship digital-health conference.', caption: 'MIE 2022 · Nice, France', alt: 'Himanshu Kumar with three colleagues at MIE 2022 in Nice' },
  { file: '2021-bmt.jpg', pos: '50% 55%', desc: 'Dr. Kumar at the annual conference of the German Society for Biomedical Engineering (DGBMT).', caption: 'BMT 2021 · Hannover, Germany', alt: 'Himanshu Kumar beside the BMT 2021 conference banner in Hannover' },
  { file: '2021-tu-braunschweig.jpg', desc: 'Dr. Kumar on a visit to Technische Universität Braunschweig.', caption: 'TU Braunschweig · Germany, 2021', alt: 'Himanshu Kumar standing beside a Technische Universität Braunschweig sign' },
];
