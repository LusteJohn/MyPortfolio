/**
 * Context tags deliberately describe *situation*, not technology — the stack
 * lives in `tools`, the situation in `context`. `role` and `year` feed the
 * card footer; `live`/`code` drive the "Live ↗" / "Code ↗" buttons and are
 * rendered only when present.
 */
const GITHUB_PROFILE = 'https://github.com/LusteJohn'

const projectList = [
  // ---------- Featured ----------
  {
    id: 'agrilearn-app',
    icon: 'fa-solid fa-seedling',
    title: 'AgriLearnApp',
    summary: 'Offline learning app for organic agriculture, built for a capstone client.',
    problem: 'Students had printed organic-agriculture modules but no connection to study them with.',
    solution: 'Converted the printed lessons into a mobile learning flow with searchable content, progress tracking, and quizzes that remain useful without a network.',
    architecture: 'React Native presents the lessons and quiz flows, while SQLite stores modules, answers, and progress locally through Expo.',
    offlineBehavior: 'Lessons, quizzes, progress, and completed activities are available on-device with no live connection.',
    results: 'A practical study tool that lets students continue learning beyond the classroom or outside reliable coverage.',
    outcome: 'Printed modules became an offline learning app that works on the phone with no live connection.',
    challenge: 'Making lesson content, progress, and quizzes all read and write reliably with zero connectivity.',
    timeline: '2026 · Capstone build',
    context: ['Capstone'],
    tools: ['React Native', 'SQLite', 'Expo'],
    status: 'shipped',
    platform: 'mobile',
    traits: ['offline-first'],
    offline: true,
    featured: true,
    role: 'Client',
    year: 2026,
    images: 'agrilearn'
  },
  {
    id: 'ojt-attendance',
    icon: 'fa-solid fa-clipboard-user',
    title: 'OJT Attendance Management System',
    summary: 'Attendance tracking system extended with client-requested features.',
    problem: 'A client needed attendance tracking, then kept asking for it to cover more of their actual workflow.',
    solution: 'Extended the original attendance workflow around the client’s requests, adding the screens, records, and status changes needed for daily use.',
    architecture: 'Vue.js handles the interface, PHP supports the server workflow, and Firebase/Supabase provide hosted data and synchronization services.',
    offlineBehavior: 'The PWA shell remains available after installation, while connected operations synchronize attendance records with the backend.',
    results: 'A live attendance system that grew with the client instead of forcing the client to change their process.',
    outcome: 'Shipped an attendance system the client actively uses, extended with every feature they requested along the way.',
    challenge: 'Scoping and adding client features on an existing system instead of building from scratch.',
    timeline: '2026 · OJT and client delivery',
    context: ['OJT'],
    tools: ['Vue.js', 'PHP', 'Firebase', 'Supabase'],
    status: 'shipped',
    platform: 'web',
    traits: ['pwa'],
    featured: true,
    role: 'Client',
    year: 2026,
    images: 'ojt-attendance'
  },
  {
    id: 'eggplant-leaf-care-ai',
    icon: 'fa-solid fa-leaf',
    title: 'EggPlantLeafCare AI',
    summary: 'AI-assisted detection and care guidance for eggplant leaf disease.',
    problem: 'Farmers spot eggplant leaf disease late, and diagnosis without an expert is guesswork.',
    solution: 'Designed a photo-first workflow that sends a leaf image through a detection service and turns the result into clear care guidance.',
    architecture: 'Vue.js provides the capture and result experience, Express.js coordinates requests, Python handles detection logic, and Supabase stores project data.',
    offlineBehavior: 'The installable app keeps its interface available offline; image analysis and new recommendations require a connection.',
    results: 'An in-progress prototype that makes disease identification and next-step guidance easier to access from a phone.',
    outcome: 'An in-progress tool that identifies disease from a photo and returns concrete care steps.',
    challenge: 'Getting reliable detection from limited sample images and returning advice that is actually actionable.',
    timeline: '2026 · Ongoing personal build',
    context: ['Personal project'],
    tools: ['Vue.js', 'Express.js', 'Python', 'Supabase'],
    status: 'building',
    platform: 'web',
    traits: ['ai', 'pwa'],
    featured: true,
    role: 'Client',
    year: 2026,
    images: 'egg_plant_ai'
  },

  // ---------- Shipped & live (grid) ----------
  {
    id: 'interntrack',
    icon: 'fa-solid fa-user-graduate',
    title: 'InternTrack',
    summary: 'Web-based internship tracking and documentation compliance system for CICTE at State University of Northern Negros (SUNN).',
    problem: 'The College of Information, Communication, Technology, and Engineering (CICTE) relied on manual processes and paper-based records to monitor internship students and manage their required documentation, making information tracking and document retrieval less efficient.',
    solution: 'Developed a centralized web-based system that automates internship student tracking and documentation management, allowing authorized personnel, OJT coordinators, and OJT advisers to access and monitor internship records digitally.',
    architecture: 'PHP handles the server-side application logic, MySQL manages centralized internship records, and HTML, CSS, and Bootstrap provide the responsive web-based user interface.',
    offlineBehavior: 'Requires an internet connection to access the centralized internship records and system functionalities.',
    results: 'Digitized internship tracking and documentation management through a centralized platform, reducing dependence on manual paperwork and improving access to student internship records.',
    outcome: 'A web-based internship management platform that streamlines student monitoring, documentation compliance, and record accessibility for authorized CICTE personnel.',
    challenge: 'Transforming manual internship tracking and paper-based documentation workflows into an organized centralized digital system.',
    timeline: '2025 · Capstone Project',
    context: ['Academic', 'Capstone Project'],
    tools: ['PHP', 'HTML', 'CSS', 'Bootstrap', 'MySQL'],
    status: 'shipped',
    platform: 'web',
    traits: ['centralized-system', 'documentation-management'],
    offline: false,
    role: 'Full-stack Developer',
    year: 2025,
    images: 'internTrack'
},
  {
    id: 'fluentflow',
    icon: 'fa-solid fa-language',
    title: 'FluentFlow',
    summary: 'Situational English learning app with leveled exercises and weekly progress tracking.',
    problem: 'A teacher needed one app that could serve beginners and advanced learners at the same time.',
    solution: 'Organized lessons into three difficulty tiers with exercises that move from spelling to sentence building, then added weekly progress views.',
    architecture: 'React Native renders the mobile learning experience, SQLite stores lessons and progress locally, and Expo supports the cross-platform build.',
    offlineBehavior: 'Lessons and progress remain usable on-device so learners can practice without a continuous connection.',
    results: 'One learning app that supports different starting levels without duplicating the entire product for each learner group.',
    outcome: 'Leveled exercises from spelling to sentence building, with per-student progress the teacher can read weekly.',
    challenge: 'Keeping three difficulty tiers distinct without duplicating the content or the screens.',
    timeline: '2026 · Client delivery',
    context: ['Client work'],
    tools: ['React Native', 'SQLite', 'Expo'],
    status: 'shipped',
    platform: 'mobile',
    traits: ['offline-first'],
    offline: true,
    role: 'Client',
    year: 2026,
    images: 'fluentflow'
  },
  {
    id: 'dns-config-app',
    icon: 'fa-solid fa-server',
    title: 'DNS Server Configuration App',
    summary: 'Automates subdomain registration and server folder provisioning.',
    problem: 'Every new project meant manually registering a subdomain and hand-creating the matching server folder.',
    solution: 'Combined subdomain registration, folder provisioning, and repository push/pull actions behind one focused desktop workflow.',
    architecture: 'A Flask service exposes the workflow while Python connects the external DNS API, local filesystem, and git operations.',
    offlineBehavior: 'The local tool can prepare folders and run repository operations without a browser session; DNS changes still require network access.',
    results: 'Reduced repetitive setup work and made the relationship between a project, its subdomain, and its server folder explicit.',
    outcome: 'One registration creates the subdomain and the folder, then handles push and pull for the project.',
    challenge: 'Chaining a third-party API call, a filesystem action, and a git workflow into one step.',
    timeline: '2026 · OJT system tool',
    context: ['OJT'],
    tools: ['Python', 'Flask'],
    status: 'shipped',
    platform: 'system',
    role: 'Client',
    year: 2026,
    images: 'dns'
  },
  {
    id: 'green-nest',
    icon: 'fa-solid fa-leaf',
    title: 'Green Nest',
    summary: 'A small business website for a local plant shop.',
    problem: 'A local plant shop had no web presence to show what they sell.',
    solution: 'Built a focused small-business site that presents the shop, its catalogue, and its services without adding unnecessary complexity.',
    architecture: 'A lightweight HTML, CSS, and JavaScript frontend keeps the site fast, easy to host, and simple for a small catalogue.',
    offlineBehavior: 'The static pages and assets can be cached by the browser and remain readable after an initial visit.',
    results: 'Gave the plant shop a clear online presence that customers can browse quickly on desktop or mobile.',
    outcome: 'A business site that showcases their products and services.',
    challenge: 'Presenting a small catalogue clearly on a tight scope.',
    timeline: '2026 · Small-business build',
    context: ['Small business'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    status: 'shipped',
    platform: 'web',
    role: 'Solo',
    year: 2026,
    images: 'green-nest'
  },
  {
    id: 'barangay-explore',
    icon: 'fa-solid fa-city',
    title: 'Barangay Explore',
    summary: 'Interactive map for exploring Philippine barangays, with filtering.',
    problem: 'Barangay data exists as flat lists that are painful to browse.',
    solution: 'Turned the dataset into an interactive map with visual filtering so users can explore places spatially instead of scanning long lists.',
    architecture: 'JavaScript manages the interface, Leaflet renders the map, and JSON keeps the location data lightweight and easy to update.',
    offlineBehavior: 'The structured dataset can be bundled locally; map tiles and external map resources may require a connection unless cached.',
    results: 'A more intuitive way to discover Philippine barangays by location and filter rather than by raw text alone.',
    outcome: 'A map-based explorer where barangays are searchable and filterable visually.',
    challenge: 'Rendering map data and keeping filtering responsive.',
    timeline: '2026 · Personal build',
    context: ['Personal project'],
    tools: ['JavaScript', 'Leaflet', 'JSON'],
    status: 'shipped',
    platform: 'web',
    role: 'Solo',
    year: 2026,
    images: 'barangay-explore'
  },
  {
    id: 'myedutour',
    icon: 'fa-solid fa-map-location-dot',
    title: 'MyEduTour',
    summary: 'Educational tour planning app, currently in development.',
    problem: 'Planning a school field trip means juggling itineraries, destinations, and checklists by hand.',
    solution: 'Modeled trips as a set of destinations, schedules, and checklists so a school can keep planning details together in one workspace.',
    architecture: 'Vue.js provides the planning interface, Laravel handles application logic, and PostgreSQL stores trips, destinations, and checklist data.',
    offlineBehavior: 'The PWA shell can be reopened after installation; creating and synchronizing shared trip data depends on the backend connection.',
    results: 'A clearer foundation for planning educational tours while the remaining features are built incrementally.',
    outcome: 'A planning app for itineraries, destinations, and trip checklists, built out feature by feature.',
    challenge: 'Shaping data models for trips that vary widely between schools.',
    timeline: '2026 · Active personal build',
    context: ['Personal project'],
    tools: ['Vue.js', 'Laravel', 'PostgreSQL'],
    status: 'shipped',
    platform: 'web',
    traits: ['pwa'],
    role: 'Client',
    year: 2026,
    images: 'edutour'
  },
  {
    id: 'disaster-relief-tracking',
    icon: 'fa-solid fa-truck-medical',
    title: 'Disaster Relief Distribution Tracking System',
    summary: 'Tracks relief goods distribution to affected areas.',
    problem: 'Relief distribution was tracked on paper, so nobody could answer who received what.',
    solution: 'Replaced paper lists with linked inventory, barangay allocations, relief packs, and recipient records that can be audited after distribution.',
    architecture: 'Laravel manages the workflow, PostgreSQL stores inventory and allocation relationships, and Tailwind supports the operational interface.',
    offlineBehavior: 'The installable PWA shell supports reliable access to the interface on-site; shared inventory updates require synchronization.',
    results: 'A traceable flow from incoming goods to distributed packs, with clearer accountability for every allocation.',
    outcome: 'Goods in, goods out — per-barangay allocation, relief pack inventory, and an audit of every distribution.',
    challenge: 'Keeping inventory and allocation consistent when relief arrives in uneven, overlapping batches.',
    timeline: '2026 · Local system build',
    context: ['Local build'],
    tools: ['PHP', 'Laravel', 'PostgreSQL', 'Tailwind'],
    status: 'shipped',
    platform: 'system',
    traits: ['pwa'],
    role: 'Solo',
    year: 2026,
    images: 'drdts'
  },
  {
    id: 'svpmfs',
    icon: 'fa-solid fa-diagram-project',
    title: 'SVPMFS',
    summary: 'Internal records and process management system.',
    problem: 'An internal records workflow ran entirely on paper with no way to search history.',
    solution: 'Mapped the existing approval process into role-based screens, status changes, and searchable document history instead of forcing a new process.',
    architecture: 'Laravel handles authentication and workflow rules, PostgreSQL stores records and approvals, and Tailwind keeps the internal UI consistent.',
    offlineBehavior: 'The PWA shell supports access to the installed interface; records and approval changes depend on the local or hosted system connection.',
    results: 'A searchable digital record of the process with clearer ownership at each approval step.',
    outcome: 'Role-based access, approval steps, and searchable document history replacing the paper workflow.',
    challenge: 'Modeling an existing offline process faithfully before automating it.',
    timeline: '2026 · Local system build',
    context: ['Local build'],
    tools: ['PHP', 'Laravel', 'PostgreSQL', 'Tailwind'],
    status: 'shipped',
    platform: 'system',
    traits: ['pwa'],
    role: 'Solo',
    year: 2026,
    images: 'svpmfs'
  },
  {
    id: 'student_tracking',
    icon: 'fa-solid fa-bus',
    title: 'Student Transportation Tracking and Scheduling System',
    summary: 'A mobile-based transportation management system with real-time student location monitoring, trip scheduling, and offline access.',
    problem: 'Students and guardians lack a centralized way to monitor transportation activities, track student locations during trips, and stay informed about schedules and arrivals.',
    solution: 'Created role-based mobile flows for drivers, coordinators, students, and guardians, combining trip scheduling, GPS updates, notifications, and vehicle documentation.',
    architecture: 'React Native and Expo power the Android app; Node.js/Express exposes services; Supabase/PostgreSQL stores shared data; SQLite handles local records; MapLibre/OpenStreetMap render maps.',
    offlineBehavior: 'Trip data and key actions are stored locally in SQLite and synchronized with Supabase when a connection returns.',
    results: 'A single transportation workflow that connects scheduling, live monitoring, guardian visibility, and offline field use.',
    outcome: 'A role-based mobile application supporting GPS location tracking, transportation schedules, vehicle plate photo documentation, guardian monitoring, notifications, and offline data synchronization.',
    challenge: 'Implementing reliable GPS tracking, offline-first functionality, and data synchronization between SQLite and Supabase while supporting multiple user roles and transportation trip segments.',
    timeline: '2026 · Capstone build',
    context: ['Capstone Project'],
    tools: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'SQLite', 'OpenStreetMap', 'MapLibre'],
    status: 'shipped',
    platform: 'mobile',
    traits: ['offline-first', 'real-time-tracking', 'gps', 'role-based-access'],
    offline: true,
    role: 'Client',
    year: 2026,
    images: 'student_tracking'
  },

  // ---------- Local — not yet published ----------
  {
    id: 'sari-sari-store',
    icon: 'fa-solid fa-store',
    title: 'Simple Sari-Sari Store Mini System',
    summary: 'Lightweight inventory and sales tracker for a small sari-sari store.',
    problem: 'A single-store owner was tracking sales and stock by memory and notebook.',
    solution: 'Reduced inventory and sales tracking to a small daily workflow that can be completed quickly at the counter.',
    architecture: 'The prototype combines a lightweight PHP/Vue or React Native interface with MySQL storage and Expo support for mobile experimentation.',
    offlineBehavior: 'The compact local workflow is intended for use on the store device, with synchronization added only if the system later becomes multi-device.',
    results: 'A focused prototype that makes daily stock and sales visible without introducing a heavy business system.',
    outcome: 'A daily sales log with running stock counts, sized to fit one screen for one person.',
    challenge: 'Keeping the interface small enough to actually be used during a busy day.',
    timeline: '2026 · Personal prototype',
    context: ['Personal project'],
    tools: ['PHP', 'React Native', 'Vue.js', 'MySQL', 'Expo'],
    status: 'local',
    platform: 'system',
    role: 'Solo'
  },
  {
    id: 'agrilearn-school-web',
    icon: 'fa-solid fa-chalkboard-user',
    title: 'AgriLearnSchool (Web)',
    summary: 'Web companion to AgriLearnApp for classroom use.',
    problem: 'Teachers needed the same organic-agriculture content on a classroom screen, not a phone.',
    solution: 'Adapted the AgriLearn content into a teacher-facing web companion for classroom presentation and progress review.',
    architecture: 'Vue.js provides the web interface, Laravel handles application logic, and Supabase stores shared lesson and progress data.',
    offlineBehavior: 'The web shell can be cached for repeat access, while syncing mobile progress and shared classroom data requires a connection.',
    results: 'A companion product that extends the mobile learning experience into the classroom.',
    outcome: 'A teacher-side lesson site that syncs progress from the mobile app once a connection returns.',
    challenge: 'Merging offline progress from student phones without losing or duplicating records.',
    timeline: '2026 · Personal prototype',
    context: ['Personal project'],
    tools: ['Vue.js', 'Laravel', 'Supabase'],
    status: 'local',
    platform: 'web',
    role: 'Solo'
  },
  {
    id: 'gformboard-web',
    icon: 'fa-solid fa-table-columns',
    title: 'GFormBoard (Web)',
    summary: 'Web platform that turns Google Form responses into a customizable task board.',
    problem: 'Teachers collect quizzes, surveys, and exams through Google Forms, but the built-in response view is basic and identical for every form, so reviewing and grading means exporting to spreadsheets.',
    solution: 'Built a platform where teachers sign in with Google, pick their forms, and review responses as a Kanban board, a table, or charts, with a saved layout and review workflow for each form.',
    architecture: 'Vue 3 provides the web interface, Firebase Authentication handles Google sign-in, and Firebase Hosting serves the app. Cloud Firestore stores only the review layer (layouts, statuses, scores, notes), while form questions and responses are fetched live from the Google Forms, Drive, and Picker APIs.',
    offlineBehavior: 'The app needs a connection, since responses are fetched live from Google and reviews are saved to Firestore. The web shell can be cached for repeat visits.',
    results: 'A working UI prototype with a forms dashboard, board, table, insights, per-form customization, and a response review panel, plus a Firebase service layer and Firestore security rules.',
    outcome: 'A teacher-side review dashboard that adapts to any Google Form and keeps student answers in Google rather than copying them to a database.',
    challenge: 'Every form has different questions, and the Google Forms API cannot list forms or push new responses, so layouts are mapped per form using question IDs, forms are chosen through the Picker, and responses are refreshed on demand.',
    timeline: '2026 · Personal prototype',
    context: ['Personal project'],
    tools: ['Vue.js', 'Firebase', 'Firestore', 'Google Forms API'],
    status: 'local',
    platform: 'web',
    role: 'Solo',
    images: 'gform'
  }
]

/**
 * Every project links to the GitHub profile by default so the "Code ↗" button
 * always leads somewhere real. Override per project with an explicit `code`
 * (or `live`) URL when you have one.
 */
export const projects = projectList.map((project) => ({
  code: GITHUB_PROFILE,
  ...project
}))

/** Cards promoted to the large featured treatment at the top of the page. */
export const featuredProjectIds = ['agrilearn-app', 'ojt-attendance', 'eggplant-leaf-care-ai']

export const projectStatusMeta = {
  shipped: { label: 'Live', class: 'is-shipped' },
  building: { label: 'Building', class: 'is-building' },
  local: { label: 'Local', class: 'is-local' }
}

/** Counts used by the summary line under the headline. */
export function projectCounts() {
  return projects.reduce(
    (acc, p) => {
      acc[p.status] += 1
      return acc
    },
    { shipped: 0, building: 0, local: 0, total: projects.length }
  )
}

/** How many chips to show before collapsing — keeps card heights equal. */
export const MAX_TECH_CHIPS = 4
