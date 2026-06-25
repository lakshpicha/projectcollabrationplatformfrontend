// =============================================
// DevCruise Smart Resume Parser
// Frontend-only: uses FileReader + keyword matching
// Reads PDF/TXT file content and extracts skills
// =============================================

// Comprehensive tech skills keyword dictionary
const SKILL_KEYWORDS = [
  // Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'C', 'Go',
  'Rust', 'Swift', 'Kotlin', 'Ruby', 'PHP', 'Scala', 'R', 'MATLAB',
  'Dart', 'Perl', 'Shell', 'Bash', 'Lua', 'Haskell', 'Elixir', 'Clojure',

  // Frontend
  'React', 'Vue', 'Vue.js', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte',
  'HTML', 'CSS', 'SASS', 'SCSS', 'Bootstrap', 'Tailwind', 'jQuery',
  'Redux', 'Zustand', 'MobX', 'Webpack', 'Vite', 'Babel',
  'Three.js', 'D3.js', 'Chart.js', 'Framer Motion',

  // Backend
  'Node.js', 'Express', 'Express.js', 'Django', 'Flask', 'FastAPI',
  'Spring', 'Spring Boot', 'Laravel', 'Rails', 'Ruby on Rails',
  'NestJS', 'GraphQL', 'REST', 'gRPC', 'Microservices',
  'Kafka', 'RabbitMQ', 'Redis', 'Nginx', 'Apache',

  // Databases
  'MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'Firebase', 'Firestore',
  'Supabase', 'DynamoDB', 'Cassandra', 'Oracle', 'MariaDB',
  'Elasticsearch', 'Neo4j', 'InfluxDB', 'PlanetScale',

  // Mobile
  'Flutter', 'React Native', 'Android', 'iOS', 'Expo',
  'SwiftUI', 'Jetpack Compose', 'Ionic',

  // Cloud & DevOps
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes',
  'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'CI/CD',
  'Heroku', 'Vercel', 'Netlify', 'DigitalOcean', 'Linux',

  // AI / ML
  'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'OpenCV',
  'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision',
  'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'LangChain',
  'OpenAI', 'Hugging Face', 'YOLO', 'BERT', 'GPT',

  // Blockchain
  'Solidity', 'Web3.js', 'Ethers.js', 'Hardhat', 'Truffle',
  'Blockchain', 'Ethereum', 'Smart Contracts', 'NFT', 'DeFi',

  // Tools & Other
  'Git', 'GitHub', 'GitLab', 'Figma', 'Postman', 'VS Code',
  'Jira', 'Notion', 'Slack', 'Linux', 'Agile', 'Scrum',
  'WebSockets', 'Socket.io', 'OAuth', 'JWT', 'Stripe',
];

// ── Try to extract readable text from a file ──
export const readFileAsText = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      // For PDFs: try to pull any readable ASCII text from binary
      let text = '';
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        // Extract readable ASCII strings from raw binary content
        const bytes = new Uint8Array(e.target.result);
        let current = '';
        for (let i = 0; i < bytes.length; i++) {
          const c = bytes[i];
          if (c >= 32 && c < 127) {
            current += String.fromCharCode(c);
          } else {
            if (current.length > 3) text += current + ' ';
            current = '';
          }
        }
        if (current.length > 3) text += current;
      } else {
        // Plain text, doc-like files
        text = e.target.result;
      }
      resolve(text);
    };

    reader.onerror = () => reject(new Error('Failed to read file'));

    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      reader.readAsArrayBuffer(file);
    } else {
      reader.readAsText(file);
    }
  });
};

// ── Extract matched skills from text ──
export const extractSkillsFromText = (text) => {
  if (!text) return [];
  const found = new Set();

  for (const skill of SKILL_KEYWORDS) {
    // Word boundary match, case-insensitive
    const regex = new RegExp(`(?<![a-zA-Z])${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-zA-Z])`, 'i');
    if (regex.test(text)) {
      // Normalize to the canonical case in our list
      found.add(skill);
    }
  }

  return Array.from(found).slice(0, 20); // Return max 20 skills
};

// ── Simulate scan steps ──
export const SCAN_STEPS = [
  { label: 'Reading resume file...', delay: 500 },
  { label: 'Extracting text content...', delay: 900 },
  { label: 'Identifying tech skills...', delay: 1400 },
  { label: 'Detecting frameworks & tools...', delay: 1900 },
  { label: 'Building your skill profile...', delay: 2400 },
  { label: 'Scan complete! ✓', delay: 2800 },
];
