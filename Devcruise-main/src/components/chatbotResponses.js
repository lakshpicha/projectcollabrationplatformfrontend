const devCruiseContext = `
DevCruise is a student collaboration platform where students can:
- Find project teammates and collaborators
- Post and browse projects
- Discover and join hackathons
- Send connection requests and project invitations
- Manage their profile with skills, GitHub, LinkedIn
- Use the Admin dashboard to manage users and events
`;

const responses = [
  
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'howdy', 'sup', 'greet'],
    reply: "👋 Hey there! Welcome to **DevCruise**! I'm your AI assistant. I can help you find teammates, explore projects, discover hackathons, and navigate the platform. What would you like to do today?"
  },

 
  {
    keywords: ['project', 'projects', 'join project', 'add project', 'create project', 'post project'],
    reply: "💻 **Projects on DevCruise:**\n\n• Browse projects on the **Projects page**\n• Click **Apply** on any project card to request to join\n• Use the ➕ floating button to **Add a new project**\n• Fill in: name, description, domain, skills needed, and team size\n• Newly added projects appear instantly in the list!"
  },


  {
    keywords: ['hackathon', 'hack', 'competition', 'event', 'contest', 'prize'],
    reply: "🏆 **Hackathons on DevCruise:**\n\n• Visit the **Hackathons page** to browse upcoming events\n• Filter by category: Blockchain, Finance, Open Innovation\n• Each card shows: event name, date, mode (Online/Offline), and prize pool\n• Click **Register Now** to sign up for an event\n• Use **Find Team** to recruit teammates before the hackathon!"
  },

 
  {
    keywords: ['team', 'teammate', 'find team', 'find member', 'recruit', 'partner', 'collaborate', 'collaborat'],
    reply: "👥 **Finding Teammates:**\n\n• Go to **Find Team** in the navbar\n• Search by **skill** (React, Python, Figma, etc.)\n• Filter by **region** (Mumbai, Delhi, Bangalore, etc.)\n• Each member card shows: name, location, bio, and skills\n• Click **Connect** to send a connection request!"
  },

  
  {
    keywords: ['connect', 'connection', 'request', 'networking', 'network', 'friend', 'follow'],
    reply: "🔗 **Networking on DevCruise:**\n\n• Click the **👥 people icon** in the navbar to see connection requests\n• Accept or Reject incoming requests\n• Connected users can collaborate on projects together\n• Your badge count updates in real-time as you manage requests!"
  },

  // Invitations
  {
    keywords: ['invitation', 'invite', 'invited', 'sent', 'received'],
    reply: "📨 **Project Invitations:\n\n• Click the **✉️ mail icon** in the navbar to manage invitations\n• **Received tab:** Accept or Reject project invites from other users\n• **Sent tab:** Track the status of invitations you've sent\n• Use the search bar to filter invitations by project or person\n• Cancel pending invitations with the **Cancel** button"
  },

  // Notifications
  {
    keywords: ['notification', 'alert', 'notify', 'bell', 'update', 'news'],
    reply: "🔔 **Notifications:**\n\n• Click the **🔔 bell icon** in the navbar\n• You'll see alerts for: new requests, accepted connections, project invites, and team updates\n• Click a notification to **mark it as read**\n• Dismiss individual notifications with ✕\n• Use **Clear All** to clean up your inbox\n• The pulsing badge shows unread count!"
  },

  // Profile
  {
    keywords: ['profile', 'account', 'bio', 'skills', 'github', 'linkedin', 'update profile', 'edit'],
    reply: "👤 **Your Profile:**\n\n• Visit the **Profile page** (click the person icon in navbar)\n• View your: name, role, bio, skills, GitHub, and LinkedIn\n• Click **Update Profile** to edit your information\n• Add skills (comma-separated), update your bio and links\n• Changes reflect instantly on your profile card!"
  },

  // About
  {
    keywords: ['about', 'mission', 'vision', 'why', 'goal', 'purpose', 'devcruise'],
    reply: "🚀 **About DevCruise:**\n\n**Mission:** Help students connect, find teams, and build amazing projects together.\n\n**Vision:** Be the go-to platform for university students worldwide to collaborate and launch products.\n\n**Why DevCruise?** Finding skilled teammates for projects and hackathons should be simple — DevCruise makes it happen!\n\n📊 1,200+ students · 340+ projects · 12 hackathons · 89 active teams"
  },

  // Admin
  {
    keywords: ['admin', 'dashboard', 'manage', 'approve', 'analytics', 'user management'],
    reply: "⚙️ **Admin Dashboard:**\n\n• Visit **/admin** to access the admin panel\n• View stats: total users, projects, hackathons, active teams\n• **Approve or Reject** pending project submissions\n• Manage users and events from the table view\n• Designed to scale for full backend integration!"
  },

  // Auth / Login
  {
    keywords: ['login', 'signup', 'sign up', 'register', 'auth', 'password', 'account', 'log in', 'sign in'],
    reply: "🔐 **Authentication:**\n\n• Click the **Login** button in the navbar\n• Toggle between **Login** and **Sign Up** modes\n• Sign up requires: username, mobile number, email, and password\n• Currently a frontend UI — backend auth coming soon!\n• After login you'll have access to your full dashboard"
  },

  // Tech stack
  {
    keywords: ['react', 'css', 'tech', 'technology', 'stack', 'built', 'framework', 'vite'],
    reply: "🛠️ **DevCruise Tech Stack:**\n\n• ⚛️ **React.js** — Functional components + Hooks\n• 🎨 **Plain CSS** — CSS Modules, beginner-friendly styles\n• 🔀 **React Router** — Client-side navigation\n• 🔔 **Lucide React** — Beautiful icons\n• ⚡ **Vite** — Fast development build tool\n\nDesigned to be scalable for future backend (Node.js / Firebase) integration!"
  },

  // Help / Commands
  {
    keywords: ['help', 'what can you do', 'options', 'menu', 'guide', 'how', 'support', 'assist'],
    reply: "🤖 **I can help you with:**\n\n🔍 **Explore** — Projects, Hackathons, Find Team\n🔗 **Connect** — Connection requests, Invitations\n🔔 **Notifications** — Manage alerts\n👤 **Profile** — Update your info & skills\n⚙️ **Admin** — Dashboard & management\n🚀 **About** — DevCruise mission & vision\n\nJust type any of these topics and I'll guide you!"
  },

  // Thank you
  {
    keywords: ['thanks', 'thank you', 'thx', 'ty', 'appreciate', 'helpful', 'great'],
    reply: "😊 You're welcome! Happy to help you navigate DevCruise. Feel free to ask me anything anytime. Good luck with your projects and hackathons! 🚀"
  },

  // Bye
  {
    keywords: ['bye', 'goodbye', 'see you', 'later', 'exit', 'close', 'quit'],
    reply: "👋 Goodbye! Come back anytime you need help. Keep building amazing things on DevCruise! 🚀" 
    
  },
{
  keywords: ['default', 'fallback', 'unknown', 'unrecognized', 'confused'],
  reply: "🤔 I'm not sure about that, but I'm here to help with DevCruise! Try asking me about:\n\n• **Projects** — how to join or create\n• **Hackathons** — upcoming events\n• **Find Team** — recruiting teammates\n• **Profile** — updating your info\n• **Notifications** — managing alerts\n\nType **help** to see everything I can do! 😊",
},

{
  keywords: ['context', 'devcruise context', 'about devcruise', 'what is devcruise'],
  reply: `📚 **DevCruise Context:**\n\n${devCruiseContext}\n\nFeel free to ask me anything about the platform!`
},

];

export function getAIResponse(userMessage) {
  const lower = userMessage.toLowerCase();

  for (const item of responses) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.reply;
    }
  }

  // Default fallback
  return "🤔 I'm not sure about that, but I'm here to help with DevCruise! Try asking me about:\n\n• **Projects** — how to join or create\n• **Hackathons** — upcoming events\n• **Find Team** — recruiting teammates\n• **Profile** — updating your info\n• **Notifications** — managing alerts\n\nType **help** to see everything I can do! 😊";
}




































