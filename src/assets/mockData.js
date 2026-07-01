// =============================================
// DevCruise – Networking Mock Data
// =============================================

export const mockProjects = [
  {
    id: 1,
    title: "AI Study Assistant",
    description: "An AI-powered tool to help students summarize lectures and create flashcards automatically.",
    domain: "Artificial Intelligence",
    techStack: ["React", "Python", "OpenAI API"],
    teamSize: 4,
    membersNeeded: 2,
    skillsRequired: ["React", "FastAPI"],
    author: "Alice Smith"
  },
  {
    id: 2,
    title: "EcoTrack",
    description: "Mobile-friendly web app to track carbon footprint and suggest eco-friendly alternatives.",
    domain: "Environment",
    techStack: ["React", "Node.js", "MongoDB"],
    teamSize: 3,
    membersNeeded: 1,
    skillsRequired: ["UI/UX Design", "Express"],
    author: "Bob Jones"
  },
  {
    id: 3,
    title: "CryptoVote",
    description: "A decentralized voting platform for college elections using blockchain.",
    domain: "Blockchain",
    techStack: ["Solidity", "React", "Web3.js"],
    teamSize: 5,
    membersNeeded: 3,
    skillsRequired: ["Smart Contracts", "React"],
    author: "Charlie Davis"
  }
];

export const mockHackathons = [
  {
    id: 1,
    name: "Global Hack 2026",
    date: "2026-08-15",
    mode: "Online",
    prizePool: "$10,000",
    category: "Open Innovation",
    registrationLink: "#"
  },
  {
    id: 2,
    name: "FinTech Buildathon",
    date: "2026-09-05",
    mode: "Offline",
    prizePool: "$5,000",
    category: "Finance",
    registrationLink: "#"
  },
  {
    id: 3,
    name: "Web3 Disrupt",
    date: "2026-09-20",
    mode: "Hybrid",
    prizePool: "$15,000",
    category: "Blockchain",
    registrationLink: "#"
  }
];

export const mockTeamMembers = [
  {
    id: 1,
    name: 'Priya Sharma',
    skills: ['React', 'UI/UX', 'Figma'],
    region: 'Mumbai',
    bio: 'Frontend developer passionate about beautiful interfaces and smooth user experiences.',
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    skills: ['Python', 'Machine Learning', 'Flask'],
    region: 'Bangalore',
    bio: 'ML enthusiast building smart apps. Looking for projects involving AI or data science.',
  },
  {
    id: 3,
    name: 'Sneha Patel',
    skills: ['Node.js', 'MongoDB', 'Express'],
    region: 'Ahmedabad',
    bio: 'Backend developer who loves building scalable REST APIs and cloud integrations.',
  },
  {
    id: 4,
    name: 'Rohan Singh',
    skills: ['Solidity', 'Web3.js', 'React'],
    region: 'Delhi',
    bio: 'Blockchain developer interested in DeFi and decentralized applications.',
  },
  {
    id: 5,
    name: 'Ananya Rao',
    skills: ['Flutter', 'Dart', 'Firebase'],
    region: 'Hyderabad',
    bio: 'Mobile app developer building cross-platform apps for real-world problems.',
  },
  {
    id: 6,
    name: 'Kiran Desai',
    skills: ['Java', 'Spring Boot', 'SQL'],
    region: 'Pune',
    bio: 'Full-stack Java developer with a knack for enterprise software and REST APIs.',
  },
];

// =============================================
// CONNECTION REQUESTS (received by current user)
// =============================================
export const mockConnectionRequests = [
  {
    id: 1,
    name: 'Priya Sharma',
    initials: 'PS',
    skills: ['React', 'UI/UX', 'Figma'],
    college: 'IIT Bombay',
    mutualConnections: 3,
    status: 'pending', // pending | accepted | rejected
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    initials: 'AM',
    skills: ['Python', 'ML', 'Flask'],
    college: 'NIT Trichy',
    mutualConnections: 1,
    status: 'pending',
  },
  {
    id: 3,
    name: 'Rohan Singh',
    initials: 'RS',
    skills: ['Solidity', 'Web3.js'],
    college: 'BITS Pilani',
    mutualConnections: 5,
    status: 'pending',
  },
];

// =============================================
// PROJECT INVITATIONS
// =============================================
export const mockSentInvitations = [
  {
    id: 1,
    projectName: 'AI Study Assistant',
    receiverName: 'Sneha Patel',
    receiverInitials: 'SP',
    role: 'Backend Developer',
    status: 'pending', // pending | accepted | rejected
    sentAt: '2 hours ago',
  },
  {
    id: 2,
    projectName: 'EcoTrack',
    receiverName: 'Kiran Desai',
    receiverInitials: 'KD',
    role: 'Full Stack Developer',
    status: 'accepted',
    sentAt: '1 day ago',
  },
  {
    id: 3,
    projectName: 'CryptoVote',
    receiverName: 'Ananya Rao',
    receiverInitials: 'AR',
    role: 'Mobile Developer',
    status: 'rejected',
    sentAt: '3 days ago',
  },
];

export const mockReceivedInvitations = [
  {
    id: 1,
    senderName: 'Arjun Mehta',
    senderInitials: 'AM',
    projectName: 'AI Study Assistant',
    techStack: ['Python', 'FastAPI', 'React'],
    role: 'Frontend Developer',
    status: 'pending',
    receivedAt: '1 hour ago',
  },
  {
    id: 2,
    senderName: 'Priya Sharma',
    senderInitials: 'PS',
    projectName: 'HealthSync App',
    techStack: ['React Native', 'Firebase'],
    role: 'UI/UX Designer',
    status: 'pending',
    receivedAt: '5 hours ago',
  },
];

// =============================================
// NOTIFICATIONS
// =============================================
export const mockNotifications = [
  {
    id: 1,
    type: 'connection_request',
    message: 'Priya Sharma sent you a connection request.',
    timestamp: '2 min ago',
    read: false,
  },
  {
    id: 2,
    type: 'request_accepted',
    message: 'Rohan Singh accepted your connection request.',
    timestamp: '15 min ago',
    read: false,
  },
  {
    id: 3,
    type: 'project_invitation',
    message: 'Arjun Mehta invited you to join AI Study Assistant.',
    timestamp: '1 hour ago',
    read: false,
  },
  {
    id: 4,
    type: 'invitation_accepted',
    message: 'Kiran Desai accepted your invitation to EcoTrack.',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: 5,
    type: 'team_update',
    message: 'Your team on CryptoVote added a new member.',
    timestamp: '2 days ago',
    read: true,
  },
  {
    id: 6,
    type: 'invitation_rejected',
    message: 'Ananya Rao declined your invitation to CryptoVote.',
    timestamp: '3 days ago',
    read: true,
  },
];
