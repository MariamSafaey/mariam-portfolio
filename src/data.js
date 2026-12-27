export const EMAIL = 'mariammohamedsafaey@gmail.com';
export const LINKS = {
  github: 'https://github.com/MariamSafaey',
  linkedin: 'https://www.linkedin.com/in/mariam-mohamad-safaey-12344a266',
  resume: './Mariam-Mohamed-Safaey-Resume.pdf',
};
const GH = 'https://github.com/MariamSafaey/';

export const FILMS = [
  { id: 'vanwear', kind: 'ASP.NET MVC web app', title: 'VanWear', line: 'Buying and selling fashion online, with roles for buyers, sellers and admins.' },
  { id: 'meditrack', kind: 'Healthcare analytics platform', title: 'MediTrack', line: 'EHR intelligence on MongoDB, with dashboards and data-quality audits.' },
  { id: 'bigdata', kind: 'Big data pipeline', title: 'Medical Analytics', line: '118,000+ synthetic health records across 7 MongoDB collections.' },
  { id: 'diabetes', kind: 'Clinical prediction web app', title: 'Diabetes Risk Screening', line: 'A Flask intake form that returns a risk band and an estimated probability.' },
  { id: 'shopverse', kind: 'Full-stack e-commerce', title: 'ShopVerse', line: 'A Node.js and Express API with a storefront, cart, orders and admin.' },
];

export const PROJECTS = [
  { kind: 'Graduation project · AI', name: 'ECG Disease Prediction', tab: 'ECG Prediction', hook: 'From a heart signal to a readable report.',
    beats: ['ECG signals are dense, and reading them for cardiac disease takes trained eyes and time.',
      'A system that analyzes ECG signals with pretrained CNN and Transformer models, and hands the findings to an LLM, behind an ASP.NET Core API.',
      'Cardiac disease predictions paired with a diagnostic report written in natural language.'],
    stack: 'Python · TensorFlow / PyTorch · CNN / Transformer · LLM · ASP.NET Core', url: 'localhost / ecg-analysis', repo: null, mock: 'ecg' },
  { kind: 'Healthcare analytics', name: 'MediTrack', tab: 'MediTrack', hook: 'Health records you can question.',
    beats: ['Electronic health records arrive as raw files, with quality gaps that are hard to see.',
      'A MongoDB platform with CSV ingestion, 50+ clinical queries, CRUD for patient records, and Streamlit and web dashboards.',
      'Data-quality audits and ML models for 30-day readmission prediction, in one place.'],
    stack: 'MongoDB · Python · Streamlit · Machine learning', url: 'localhost / meditrack', repo: GH + '-MediTrack-Healthcare-Analytics-EHR-Intelligence-Platform', mock: 'medi' },
  { kind: 'Full-stack e-commerce', name: 'ShopVerse', tab: 'ShopVerse', hook: 'One API, a whole storefront.',
    beats: ['An online shop needs a catalog, accounts, checkout and admin tools that all agree with each other.',
      'A Node.js and Express REST API on MongoDB with JWT authentication, image uploads and an HTML, CSS and JS storefront.',
      'Search and filtering, cart and checkout, order management and an admin dashboard.'],
    stack: 'Node.js · Express · MongoDB · Mongoose · JWT · multer', url: 'localhost / shopverse', repo: GH + 'shopping-verse', mock: 'shop' },
];

/* 0 = black ball, 1 = blue ball, 2 = white ball */
export const SKILLS = [
  ...['C++','C','C#','HTML5','JavaScript','jQuery','CSS','ASP.NET','.NET Framework','Node.js','Express.js','SQL','Docker'].map(n=>[n,0]),
  ...['Pretrained Models','LLM Integration','TensorFlow','PyTorch','Scikit-learn','Data Preprocessing','Model Fine-tuning','Python','NumPy','Pandas','Matplotlib','Git','GitHub'].map(n=>[n,1]),
  ...['Teamwork','Leadership','Communication','Emotional Intelligence','Adaptability','Public Speaking','Motivation','Reliability','Integrity','Decision Making','Negotiation','Personality Development','Problem Solving','Accountability','Time Management','Creativity'].map(n=>[n,2]),
];

/* at = position on the dial, in years */
export const JOURNEY = [
  { at: 2022, year: '2022', period: '2022 – 2026', title: 'Information Systems', place: 'National Assiut University', line: 'Bachelor, College of Computers and Artificial Intelligence.' },
  { at: 2023, year: 'UpWork', period: 'Freelance', title: 'ASP.NET Core Developer', place: 'UpWork', line: 'API and MVC web applications for clients.' },
  { at: 2024.85, year: '2024', period: 'Nov 2024', title: 'ITI certificates', place: 'Mahara-Tech', line: 'Red Hat System Administration I and Cybersecurity For All.' },
  { at: 2025.2, year: '2025', period: 'Mar 2025', title: 'Data analytics', place: 'DeepLearning.AI, via Coursera', line: 'Data Analytics Foundations and Applied Statistics.' },
  { at: 2025.9, year: '2026', period: 'Graduation', title: 'Graduated', place: 'Assiut, Egypt', line: 'GPA 3.39 / 4, Very Good.' },
  { at: 2026, year: 'Next', period: 'What’s next', title: 'Deeper backend', place: 'Open to a team that ships', line: 'Node.js, cloud technologies and microservices architecture.' },
];

export const STATS = [
  { n: 118000, suf: '+', cap: 'Health records processed', sub: 'Synthea dataset · 7 collections' },
  { n: 50, suf: '+', cap: 'Clinical MongoDB queries', sub: 'MediTrack' },
  { n: 28, suf: '', cap: 'Queries built', sub: 'Plus 5 aggregation pipelines' },
  { n: 8, suf: '', cap: 'Projects', sub: 'Web, data and AI' },
  { n: 7, suf: '', cap: 'Courses and certifications', sub: 'ITI · DEPI · DeepLearning.AI' },
  { n: 3.39, suf: '', dec: 2, cap: 'GPA out of 4', sub: 'Very Good' },
];

export const CERTS = [
  ['.NET Full Stack Development, 6-month intensive', 'Egypt’s Digital Pioneers Initiative'],
  ['Introduction to Web Development', 'ITI · Mahara-Tech'],
  ['Red Hat System Administration I', 'ITI · Mahara-Tech'],
  ['Cybersecurity For All', 'ITI · Cybersecurity Academy with EG-CERT'],
  ['Cloud and Virtualization Concepts', 'ITI · Mahara-Tech'],
  ['Data Analytics Foundations', 'DeepLearning.AI · Coursera'],
  ['Applied Statistics for Data Analytics', 'DeepLearning.AI · Coursera'],
];
