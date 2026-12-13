export const INTERVIEW_SECTORS = [
  'All Sectors',
  'Career & HR',
  'Technology & Coding',
  'Data & Analytics',
  'Business & Management',
  'Finance & Consulting',
  'Healthcare & Services',
];

export const INTERVIEW_CATEGORIES = [
  {
    id: 'hr',
    name: 'HR Interview',
    shortName: 'HR',
    sector: 'Career & HR',
    description: 'Practice communication, strengths, weaknesses, teamwork, and behavioral STAR answers.',
    difficulty: 'All Levels',
    badge: 'Communication',
    color: '#7C3AED',
  },
  {
    id: 'technical',
    name: 'Technical Interview',
    shortName: 'Technical',
    sector: 'Technology & Coding',
    description: 'Core computer science, algorithms, databases, APIs, debugging, and system design fundamentals.',
    difficulty: 'Intermediate',
    badge: 'Core CS',
    color: '#1D4ED8',
  },
  {
    id: 'frontend',
    name: 'Frontend Developer Interview',
    shortName: 'Frontend',
    sector: 'Technology & Coding',
    description: 'HTML, CSS, JavaScript, React state, accessibility, performance, and browser rendering.',
    difficulty: 'Intermediate',
    badge: 'UI & Web',
    color: '#6D28D9',
  },
  {
    id: 'backend',
    name: 'Backend Developer Interview',
    shortName: 'Backend',
    sector: 'Technology & Coding',
    description: 'REST APIs, authentication, SQL vs NoSQL, caching, scalability, and error handling.',
    difficulty: 'Intermediate',
    badge: 'Server & APIs',
    color: '#0F766E',
  },
  {
    id: 'python',
    name: 'Python Interview',
    shortName: 'Python',
    sector: 'Technology & Coding',
    description: 'Python data structures, decorators, generators, GIL, OOP, and practical scripting patterns.',
    difficulty: 'Beginner – Advanced',
    badge: 'Python',
    color: '#2563EB',
  },
  {
    id: 'java',
    name: 'Java Interview',
    shortName: 'Java',
    sector: 'Technology & Coding',
    description: 'JVM internals, OOP principles, Collections, multithreading, exceptions, and Spring basics.',
    difficulty: 'Intermediate',
    badge: 'Java & JVM',
    color: '#B45309',
  },
  {
    id: 'general',
    name: 'General Interview',
    shortName: 'General',
    sector: 'Career & HR',
    description: 'Universal career readiness questions for internships, freshers, and cross-functional roles.',
    difficulty: 'Beginner Friendly',
    badge: 'Career Ready',
    color: '#4338CA',
  },
  {
    id: 'datascience',
    name: 'Data Science & AI Interview',
    shortName: 'Data & AI',
    sector: 'Data & Analytics',
    description: 'Machine learning concepts, overfitting, SQL analytics, A/B testing, and model evaluation metrics.',
    difficulty: 'Intermediate',
    badge: 'Data & ML',
    color: '#7C3AED',
  },
  {
    id: 'product',
    name: 'Product Management Interview',
    shortName: 'Product',
    sector: 'Business & Management',
    description: 'Product sense, prioritization frameworks, user research, KPIs, and cross-team execution.',
    difficulty: 'All Levels',
    badge: 'Product',
    color: '#2563EB',
  },
  {
    id: 'finance',
    name: 'Finance & Banking Interview',
    shortName: 'Finance',
    sector: 'Finance & Consulting',
    description: 'Financial statements, valuation principles, cash flow vs profit, risk analysis, and budgeting.',
    difficulty: 'Intermediate',
    badge: 'Finance',
    color: '#059669',
  },
  {
    id: 'marketing',
    name: 'Digital Marketing & Sales Interview',
    shortName: 'Marketing',
    sector: 'Business & Management',
    description: 'Conversion funnels, SEO/SEM strategy, CAC vs LTV, campaign analytics, and client pitching.',
    difficulty: 'All Levels',
    badge: 'Growth & Sales',
    color: '#DB2777',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinical Communication',
    shortName: 'Healthcare',
    sector: 'Healthcare & Services',
    description: 'Patient empathy, privacy compliance, high-pressure triage, teamwork, and clear communication.',
    difficulty: 'All Levels',
    badge: 'Healthcare',
    color: '#0D9488',
  },
];

export const QUESTION_BANK = {
  hr: [
    {
      id: 'hr-1',
      question: 'Tell me about yourself and what makes you a great fit for this role.',
      difficulty: 'Beginner',
      hint: 'Cover your background, key skills/projects, and why you are excited about this opportunity.',
      expectedConcepts: ['background', 'experience', 'skills', 'project', 'role', 'goal', 'value'],
      sampleAnswer:
        'I am a computer science graduate with hands-on experience building full-stack web applications using React and Node.js. In my recent internship, I improved page load speed by 30% and collaborated in an agile team of five. I am excited about this role because it combines user-focused product development with strong mentorship.',
    },
    {
      id: 'hr-2',
      question: 'What is your greatest strength, and how has it helped you succeed in a project or team?',
      difficulty: 'Beginner',
      hint: 'Pick one concrete strength and back it up with a short real example and result.',
      expectedConcepts: ['strength', 'example', 'team', 'result', 'problem', 'communication'],
      sampleAnswer:
        'My greatest strength is structured problem-solving under deadlines. During a college hackathon, our API integration broke hours before submission; I systematically isolated the payload mismatch, documented a quick fix, and helped our team place in the top three.',
    },
    {
      id: 'hr-3',
      question: 'What is a weakness you have worked on recently, and what steps are you taking to improve it?',
      difficulty: 'Beginner',
      hint: 'Choose a genuine area for growth (not a humblebrag) and emphasize concrete actions.',
      expectedConcepts: ['improve', 'learning', 'feedback', 'steps', 'practice', 'progress'],
      sampleAnswer:
        'Earlier, I sometimes spent too long perfecting minor details before sharing progress. I started setting time-boxed milestones and asking peers for early feedback, which helped me deliver features faster while maintaining quality.',
    },
    {
      id: 'hr-4',
      question: 'Describe a time you faced a conflict or disagreement in a team. How did you handle it?',
      difficulty: 'Intermediate',
      hint: 'Use STAR: Situation, Task, Action (listening, empathy, data), and positive Result.',
      expectedConcepts: ['situation', 'listen', 'perspective', 'compromise', 'solution', 'team', 'result'],
      sampleAnswer:
        'In a group project, two teammates disagreed on our database choice. I suggested we list the requirements for speed and schema flexibility and compare both options objectively. Listening to both views helped us align on PostgreSQL and finish two days ahead of schedule.',
    },
    {
      id: 'hr-5',
      question: 'Tell me about a time you failed or made a mistake. What did you learn from it?',
      difficulty: 'Intermediate',
      hint: 'Take accountability, explain the fix, and show how you prevented it from happening again.',
      expectedConcepts: ['mistake', 'responsibility', 'learned', 'fix', 'prevent', 'process'],
      sampleAnswer:
        'During an early release, I forgot to test an edge case with empty user input, which caused a crash. I took responsibility, pushed a validation patch within an hour, and added automated unit tests to our checklist so similar bugs would be caught early.',
    },
    {
      id: 'hr-6',
      question: 'Why do you want to work for our company, and where do you see yourself in three years?',
      difficulty: 'Beginner',
      hint: 'Connect the company mission or product to your long-term growth goals.',
      expectedConcepts: ['company', 'mission', 'growth', 'learn', 'contribute', 'impact'],
      sampleAnswer:
        'I admire how your company builds accessible tools used by students worldwide. Over the next three years, I want to grow into a dependable engineer who ships high-impact features, mentors newcomers, and deepens my expertise in scalable systems.',
    },
    {
      id: 'hr-7',
      question: 'How do you handle tight deadlines or multiple competing priorities?',
      difficulty: 'Intermediate',
      hint: 'Mention prioritization, breaking tasks down, and proactive communication.',
      expectedConcepts: ['prioritize', 'deadline', 'communicate', 'plan', 'urgent', 'focus'],
      sampleAnswer:
        'When facing multiple deadlines, I list tasks by impact and urgency, break large deliverables into daily milestones, and communicate expectations early if trade-offs are needed. This keeps both quality and team alignment intact.',
    },
    {
      id: 'hr-8',
      question: 'Describe a situation where you had to learn a completely new skill or tool quickly.',
      difficulty: 'Intermediate',
      hint: 'Show curiosity, structured learning, and immediate application.',
      expectedConcepts: ['learn', 'documentation', 'practice', 'built', 'quickly', 'applied'],
      sampleAnswer:
        'When my team needed analytics dashboards in a week, I had never used Chart.js. I studied the official documentation, built a small prototype on day one, and delivered the full dashboard on time.',
    },
    {
      id: 'hr-9',
      question: 'What motivates you to perform your best work every day?',
      difficulty: 'Beginner',
      hint: 'Tie motivation to learning, solving meaningful problems, and team collaboration.',
      expectedConcepts: ['impact', 'learning', 'solve', 'team', 'users', 'growth'],
      sampleAnswer:
        'I am motivated by seeing real users benefit from something I helped build, and by working alongside curious teammates where every challenge teaches me something new.',
    },
    {
      id: 'hr-10',
      question: 'Do you prefer working independently or in a team, and why?',
      difficulty: 'Beginner',
      hint: 'Show adaptability—comfortable owning individual tasks while thriving in collaboration.',
      expectedConcepts: ['team', 'independent', 'collaborate', 'ownership', 'balance', 'feedback'],
      sampleAnswer:
        'I enjoy a balance of both. I like collaborating during planning and code reviews to get diverse perspectives, and then taking focused ownership of my tasks to deliver them cleanly.',
    },
  ],

  technical: [
    {
      id: 'tech-1',
      question: 'What is the difference between a process and a thread? When would you use multithreading?',
      difficulty: 'Intermediate',
      hint: 'Compare memory isolation, context switching overhead, and concurrent I/O or CPU tasks.',
      expectedConcepts: ['memory', 'shared', 'isolated', 'context', 'concurrent', 'overhead'],
      sampleAnswer:
        'A process is an independent execution unit with its own memory space, while threads are lighter execution units within the same process that share memory. Multithreading is helpful for concurrent I/O operations or parallelizing CPU-bound tasks across cores, though shared state requires synchronization.',
    },
    {
      id: 'tech-2',
      question: 'Explain time and space complexity (Big-O notation) with a simple real-world example.',
      difficulty: 'Beginner',
      hint: 'Define O(1), O(n), O(log n) and compare linear search vs binary search or hash lookup.',
      expectedConcepts: ['big-o', 'growth', 'time', 'space', 'linear', 'binary', 'hash'],
      sampleAnswer:
        'Big-O describes how runtime or memory grows as input size increases. For example, finding a name in an unsorted list takes O(n) linear time, while looking it up in a hash map takes O(1) average time, trading a bit of extra memory for speed.',
    },
    {
      id: 'tech-3',
      question: 'What is the difference between SQL (relational) and NoSQL databases, and how do you choose between them?',
      difficulty: 'Intermediate',
      hint: 'Discuss structured schemas, ACID transactions, joins vs flexible documents and horizontal scaling.',
      expectedConcepts: ['schema', 'acid', 'joins', 'flexible', 'scale', 'transactions'],
      sampleAnswer:
        'SQL databases store structured tabular data with strict schemas and strong ACID transactions, making them ideal for financial or relational data. NoSQL databases store flexible documents or key-value pairs and scale horizontally easily, fitting unstructured or rapidly evolving data.',
    },
    {
      id: 'tech-4',
      question: 'How does HTTP work, and what are the key differences between GET, POST, PUT, and DELETE requests?',
      difficulty: 'Beginner',
      hint: 'Mention request/response cycle, idempotency, safety, and request bodies.',
      expectedConcepts: ['request', 'response', 'get', 'post', 'put', 'delete', 'idempotent'],
      sampleAnswer:
        'HTTP is a stateless request-response protocol. GET retrieves resources safely without modifying state, POST creates a new resource, PUT replaces or updates a resource idempotently, and DELETE removes a resource.',
    },
    {
      id: 'tech-5',
      question: 'What is caching, and what problems can happen if cache invalidation is handled poorly?',
      difficulty: 'Intermediate',
      hint: 'Cover latency reduction, TTL, stale data, and cache stampedes.',
      expectedConcepts: ['fast', 'memory', 'stale', 'ttl', 'invalidation', 'latency'],
      sampleAnswer:
        'Caching stores frequently accessed data in fast storage like memory or Redis to reduce database load and latency. Poor invalidation can serve stale data to users or overload the database if many keys expire simultaneously.',
    },
    {
      id: 'tech-6',
      question: 'Explain how a hash table works and how collisions are resolved.',
      difficulty: 'Intermediate',
      hint: 'Describe hash functions, buckets, chaining, or open addressing.',
      expectedConcepts: ['hash function', 'bucket', 'collision', 'chaining', 'lookup', 'o(1)'],
      sampleAnswer:
        'A hash table maps keys to array indices using a hash function for O(1) average lookup. When two keys hash to the same index, collisions are handled via separate chaining (linked lists/buckets) or open addressing (probing for the next free slot).',
    },
    {
      id: 'tech-7',
      question: 'What is Git branching, and how do you resolve a merge conflict cleanly?',
      difficulty: 'Beginner',
      hint: 'Explain isolated feature branches and inspecting conflict markers before testing and committing.',
      expectedConcepts: ['branch', 'isolated', 'conflict', 'merge', 'review', 'test'],
      sampleAnswer:
        'Git branching lets developers build features in isolation without destabilizing the main branch. When a merge conflict occurs, I inspect the conflicting markers, coordinate with the author if needed, keep the right logic, run tests, and commit the resolution.',
    },
    {
      id: 'tech-8',
      question: 'How would you debug a slow web application reported by users?',
      difficulty: 'Intermediate',
      hint: 'Walk through reproducing, profiling frontend network/rendering, API latency, and database queries.',
      expectedConcepts: ['reproduce', 'profile', 'network', 'database', 'query', 'logs', 'bottleneck'],
      sampleAnswer:
        'First I reproduce the issue and measure where time is spent using browser DevTools and backend logs. I check network payload sizes, slow API endpoints, and unindexed database queries, then fix the biggest bottleneck and verify the improvement.',
    },
    {
      id: 'tech-9',
      question: 'What is the difference between authentication and authorization?',
      difficulty: 'Beginner',
      hint: 'AuthN = verifying who you are; AuthZ = verifying what you are allowed to access.',
      expectedConcepts: ['identity', 'verify', 'permission', 'access', 'role', 'token'],
      sampleAnswer:
        'Authentication verifies who a user is, such as checking a password or OAuth token. Authorization determines what an authenticated user is permitted to do, such as role-based access to admin endpoints.',
    },
    {
      id: 'tech-10',
      question: 'Explain the importance of automated testing (unit, integration, and end-to-end tests).',
      difficulty: 'Beginner',
      hint: 'Compare scope, speed, and confidence when refactoring.',
      expectedConcepts: ['unit', 'integration', 'end-to-end', 'regression', 'confidence', 'bugs'],
      sampleAnswer:
        'Unit tests quickly verify isolated functions, integration tests check how modules or APIs work together, and end-to-end tests validate real user journeys. Together they catch regressions early and give teams confidence to refactor.',
    },
  ],

  frontend: [
    {
      id: 'fe-1',
      question: 'Explain the Virtual DOM in React and why keys are important when rendering lists.',
      difficulty: 'Intermediate',
      hint: 'Explain reconciliation/diffing and why stable unique keys prevent wrong state reuse.',
      expectedConcepts: ['virtual dom', 'diffing', 'reconciliation', 'key', 'unique', 'state'],
      sampleAnswer:
        'The Virtual DOM is an in-memory representation of UI elements that React compares against the previous tree (reconciliation) to update only what changed in the real DOM. Stable unique keys help React track list items accurately across reorders or deletions instead of reusing the wrong component state.',
    },
    {
      id: 'fe-2',
      question: 'What is the CSS Box Model, and how does `box-sizing: border-box` change element sizing?',
      difficulty: 'Beginner',
      hint: 'Mention content, padding, border, margin, and predictable width calculations.',
      expectedConcepts: ['content', 'padding', 'border', 'margin', 'border-box', 'width'],
      sampleAnswer:
        'The CSS Box Model wraps every element in content, padding, border, and margin layers. By default (`content-box`), width applies only to content, so padding and borders add extra size. With `box-sizing: border-box`, padding and border stay inside the declared width, making layouts much easier to predict.',
    },
    {
      id: 'fe-3',
      question: 'What is the difference between `useState`, `useEffect`, and `useMemo` in React?',
      difficulty: 'Intermediate',
      hint: 'State triggers re-renders, effect handles side effects/syncing, memo caches expensive values.',
      expectedConcepts: ['state', 'render', 'side effect', 'dependency', 'memoize', 'performance'],
      sampleAnswer:
        '`useState` stores reactive component data that triggers a re-render on update. `useEffect` runs side effects such as data fetching or subscriptions after render based on its dependency array. `useMemo` caches the result of an expensive calculation so it only recomputes when dependencies change.',
    },
    {
      id: 'fe-4',
      question: 'How does the JavaScript event loop work (call stack, microtasks, and macrotasks)?',
      difficulty: 'Advanced',
      hint: 'Explain single-threaded execution, Promises (microtask queue) vs setTimeout (macrotask queue).',
      expectedConcepts: ['call stack', 'queue', 'microtask', 'promise', 'settimeout', 'asynchronous'],
      sampleAnswer:
        'JavaScript executes synchronous code on a single call stack. Asynchronous callbacks wait in task queues: Promises go into the microtask queue, while `setTimeout` and DOM events go into the macrotask queue. Once the call stack clears, the event loop drains all microtasks before running the next macrotask.',
    },
    {
      id: 'fe-5',
      question: 'How do you make a website accessible (a11y) for keyboard and screen-reader users?',
      difficulty: 'Intermediate',
      hint: 'Mention semantic HTML, alt text, ARIA labels, contrast, and keyboard focus management.',
      expectedConcepts: ['semantic', 'keyboard', 'focus', 'aria', 'alt', 'contrast', 'screen reader'],
      sampleAnswer:
        'I start with semantic HTML elements like `<button>`, `<nav>`, and `<main>`, add descriptive `alt` text and form labels, ensure high color contrast, support full keyboard navigation with visible focus outlines, and use ARIA attributes only when native semantics fall short.',
    },
    {
      id: 'fe-6',
      question: 'Compare Flexbox and CSS Grid. When do you choose one over the other?',
      difficulty: 'Beginner',
      hint: '1D alignment (row or column) vs 2D layout (rows and columns simultaneously).',
      expectedConcepts: ['one-dimensional', 'two-dimensional', 'rows', 'columns', 'alignment', 'layout'],
      sampleAnswer:
        'Flexbox excels at one-dimensional layouts—aligning items along a single row or column such as navbars or button groups. CSS Grid is built for two-dimensional layouts where you control both rows and columns together, such as page dashboards or card grids.',
    },
    {
      id: 'fe-7',
      question: 'What are closures in JavaScript, and where are they useful in frontend development?',
      difficulty: 'Intermediate',
      hint: 'Inner function retaining access to outer scope; useful for encapsulation, debouncing, and callbacks.',
      expectedConcepts: ['scope', 'outer', 'function', 'encapsulation', 'debounce', 'state'],
      sampleAnswer:
        'A closure is formed when an inner function remembers and accesses variables from its outer lexical scope even after the outer function has finished running. In frontend apps, closures power private state, event handlers, and utilities like `debounce` or `throttle`.',
    },
    {
      id: 'fe-8',
      question: 'How can you optimize the loading and runtime performance of a React web application?',
      difficulty: 'Intermediate',
      hint: 'Mention code splitting, lazy loading, image optimization, memoization, and avoiding unnecessary renders.',
      expectedConcepts: ['lazy', 'code splitting', 'bundle', 'images', 'memo', 'cache'],
      sampleAnswer:
        'I use route-based code splitting with `React.lazy`, compress and lazy-load images, avoid unnecessary state lifting that causes broad re-renders, memoize heavy components where profiling justifies it, and leverage HTTP caching.',
    },
    {
      id: 'fe-9',
      question: 'Explain `==` vs `===` and `let`, `const`, vs `var` in JavaScript.',
      difficulty: 'Beginner',
      hint: 'Type coercion vs strict equality; block scoping & hoisting differences.',
      expectedConcepts: ['coercion', 'strict', 'type', 'block scope', 'hoisting', 'const'],
      sampleAnswer:
        '`===` checks both value and type without coercion, while `==` coerces types and can cause subtle bugs. `var` is function-scoped and hoisted as undefined, whereas `let` and `const` are block-scoped with a temporal dead zone, and `const` prevents reassignment.',
    },
    {
      id: 'fe-10',
      question: 'How do you handle responsive design across mobile, tablet, and desktop screens?',
      difficulty: 'Beginner',
      hint: 'Mobile-first CSS, media queries, fluid units (`rem`, `%`, `clamp`), and flexible grids.',
      expectedConcepts: ['media queries', 'mobile-first', 'flex', 'grid', 'viewport', 'fluid'],
      sampleAnswer:
        'I use a mobile-first approach with responsive CSS Grid/Flexbox layouts, fluid typography like `clamp()`, relative units, and targeted media queries at key breakpoints while testing touch targets on mobile.',
    },
  ],

  backend: [
    {
      id: 'be-1',
      question: 'What makes an API truly RESTful, and how do you design clean API endpoints?',
      difficulty: 'Beginner',
      hint: 'Resource-based nouns, proper HTTP methods, status codes, versioning, and statelessness.',
      expectedConcepts: ['stateless', 'resource', 'http methods', 'status codes', 'nouns', 'pagination'],
      sampleAnswer:
        'RESTful APIs model resources as plural nouns (e.g., `/api/users`), use standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) and meaningful status codes (`200`, `201`, `400`, `404`), remain stateless between requests, and support filtering or pagination.',
    },
    {
      id: 'be-2',
      question: 'How do JWT (JSON Web Tokens) work for authentication, and what security practices should you follow?',
      difficulty: 'Intermediate',
      hint: 'Header, payload, signature; HTTPS, short expiration, refresh tokens, and avoiding sensitive payload data.',
      expectedConcepts: ['signature', 'stateless', 'expiration', 'https', 'secret', 'refresh'],
      sampleAnswer:
        'A JWT has a header, payload, and cryptographic signature verified by the server without needing session lookups. Best practices include using HTTPS, short-lived access tokens with refresh rotation, never storing sensitive secrets in the payload, and storing tokens securely.',
    },
    {
      id: 'be-3',
      question: 'What is database indexing, and what is the trade-off of adding too many indexes?',
      difficulty: 'Intermediate',
      hint: 'Speeds up SELECT reads using B-trees, but slows down INSERT/UPDATE/DELETE and consumes storage.',
      expectedConcepts: ['read', 'write', 'b-tree', 'lookup', 'storage', 'trade-off'],
      sampleAnswer:
        'An index creates an auxiliary data structure (often a B-tree) that lets the database locate rows without full table scans, dramatically speeding up reads. However, every write operation must update those indexes, slowing inserts/updates and increasing disk/memory usage.',
    },
    {
      id: 'be-4',
      question: 'Explain the N+1 query problem and how you prevent it.',
      difficulty: 'Intermediate',
      hint: 'Fetching parent list (1) then querying children per item (N); fix via JOINs or eager loading.',
      expectedConcepts: ['join', 'eager loading', 'loop', 'queries', 'batch', 'performance'],
      sampleAnswer:
        'The N+1 problem happens when code runs 1 query to fetch N parent records and then N additional queries in a loop for each child relation. You prevent it using SQL `JOIN`s, ORM eager loading, or batching IDs with `WHERE id IN (...)`.',
    },
    {
      id: 'be-5',
      question: 'How do you handle errors, input validation, and logging in a production backend service?',
      difficulty: 'Beginner',
      hint: 'Centralized error middleware, schema validation, structured logs, and hiding internal stack traces.',
      expectedConcepts: ['validation', 'middleware', 'status code', 'logging', 'sanitize', 'stack trace'],
      sampleAnswer:
        'I validate and sanitize incoming payloads at the boundary using schemas, route errors to a centralized handler that logs full context internally, and return clean, consistent JSON error messages with proper HTTP status codes without leaking stack traces.',
    },
    {
      id: 'be-6',
      question: 'What is rate limiting, and why is it critical for backend APIs?',
      difficulty: 'Intermediate',
      hint: 'Protects against brute-force, DDoS, and noisy neighbors using token bucket or sliding window.',
      expectedConcepts: ['abuse', 'ddos', 'brute-force', 'throttle', '429', 'redis'],
      sampleAnswer:
        'Rate limiting caps how many requests a client can make in a time window (returning HTTP 429 when exceeded). It protects APIs from brute-force login attempts, accidental infinite loops, and DDoS traffic spikes, often using Redis with sliding windows or token buckets.',
    },
    {
      id: 'be-7',
      question: 'Compare horizontal scaling vs vertical scaling, and explain what a load balancer does.',
      difficulty: 'Beginner',
      hint: 'Bigger machine vs more machines; load balancer distributes traffic and checks health.',
      expectedConcepts: ['vertical', 'horizontal', 'servers', 'load balancer', 'stateless', 'health'],
      sampleAnswer:
        'Vertical scaling adds more CPU/RAM to a single server, which eventually hits hardware limits. Horizontal scaling adds more server instances behind a load balancer that distributes traffic, performs health checks, and requires services to stay stateless.',
    },
    {
      id: 'be-8',
      question: 'When would you use message queues (like RabbitMQ or Kafka) instead of synchronous HTTP calls?',
      difficulty: 'Advanced',
      hint: 'Decoupling, background jobs (emails, video processing), spike smoothing, and retries.',
      expectedConcepts: ['asynchronous', 'decouple', 'retry', 'background', 'queue', 'throughput'],
      sampleAnswer:
        'Message queues decouple services and handle heavy or slow tasks asynchronously—like sending emails or processing uploads—so the user gets an instant response while workers retry failures reliably without dropping requests during traffic spikes.',
    },
    {
      id: 'be-9',
      question: 'What are ACID properties in databases, and why do they matter?',
      difficulty: 'Intermediate',
      hint: 'Atomicity, Consistency, Isolation, Durability—crucial for reliable transactions like payments.',
      expectedConcepts: ['atomicity', 'consistency', 'isolation', 'durability', 'transaction', 'rollback'],
      sampleAnswer:
        'ACID stands for Atomicity (all or nothing), Consistency (valid state transitions), Isolation (concurrent transactions do not corrupt each other), and Durability (committed data survives crashes). Together they prevent partial updates in critical workflows like bank transfers.',
    },
    {
      id: 'be-10',
      question: 'How do you protect a backend application against common vulnerabilities like SQL Injection and XSS?',
      difficulty: 'Intermediate',
      hint: 'Parameterized queries/ORMs, output escaping, CSP, HTTPS, and least privilege.',
      expectedConcepts: ['parameterized', 'prepared', 'sanitize', 'escape', 'injection', 'least privilege'],
      sampleAnswer:
        'To prevent SQL Injection, I always use parameterized queries or prepared statements instead of string concatenation. For XSS, I sanitize/escape untrusted input, set HttpOnly cookies, and enforce Content Security Policy headers.',
    },
  ],

  python: [
    {
      id: 'py-1',
      question: 'What is the difference between a list, a tuple, and a set in Python?',
      difficulty: 'Beginner',
      hint: 'Mutability, ordering, duplicates, and O(1) membership lookup for sets.',
      expectedConcepts: ['mutable', 'immutable', 'ordered', 'duplicates', 'hash', 'lookup'],
      sampleAnswer:
        'A list is ordered and mutable (`[]`), a tuple is ordered and immutable (`()`), and a set is unordered, mutable, and stores unique elements (`set()`). Sets use hashing, giving O(1) average membership checks compared to O(n) for lists.',
    },
    {
      id: 'py-2',
      question: 'Explain Python decorators and give a practical example of when you would write one.',
      difficulty: 'Intermediate',
      hint: 'Higher-order function wrapping another function with `@decorator`; logging, auth, timing.',
      expectedConcepts: ['wrapper', 'function', 'arguments', 'functools', 'logging', 'reusable'],
      sampleAnswer:
        'A decorator is a function that takes another function and extends its behavior without modifying its source code, using `@decorator` syntax. Common uses include timing execution, enforcing login permissions, or caching results, ideally preserving metadata with `@functools.wraps`.',
    },
    {
      id: 'py-3',
      question: 'What is a generator in Python (`yield`), and how does it differ from returning a list?',
      difficulty: 'Intermediate',
      hint: 'Lazy evaluation, memory efficiency, producing one item at a time.',
      expectedConcepts: ['yield', 'lazy', 'memory', 'iterator', 'large', 'stream'],
      sampleAnswer:
        'A generator uses `yield` to produce values lazily one at a time instead of building the entire list in memory. This makes generators ideal for streaming large files or infinite sequences with minimal memory usage.',
    },
    {
      id: 'py-4',
      question: 'What is the Global Interpreter Lock (GIL) in CPython, and how does it affect concurrency?',
      difficulty: 'Advanced',
      hint: 'One thread executes Python bytecode at a time; use threading for I/O-bound and multiprocessing for CPU-bound.',
      expectedConcepts: ['threads', 'bytecode', 'cpu-bound', 'i/o-bound', 'multiprocessing', 'async'],
      sampleAnswer:
        'The GIL is a mutex in CPython that allows only one thread to execute Python bytecode at a time. While threading still works well for I/O-bound tasks (since the GIL is released during I/O), CPU-bound workloads should use `multiprocessing` or C extensions to utilize multiple cores.',
    },
    {
      id: 'py-5',
      question: 'Explain list comprehensions vs generator expressions in Python.',
      difficulty: 'Beginner',
      hint: 'Square brackets create a full list immediately; parentheses create a lazy generator.',
      expectedConcepts: ['syntax', 'memory', 'lazy', 'readable', 'iterable'],
      sampleAnswer:
        'List comprehensions (`[x*2 for x in nums]`) concisely build and store a complete list in memory. Generator expressions (`(x*2 for x in nums)`) use the same clean syntax with parentheses but yield items lazily on demand, saving memory.',
    },
    {
      id: 'py-6',
      question: 'What is the difference between `is` and `==` in Python?',
      difficulty: 'Beginner',
      hint: 'Identity (same memory object) vs value equality.',
      expectedConcepts: ['identity', 'memory', 'equality', 'value', 'none'],
      sampleAnswer:
        '`==` compares whether two objects have the same value, whereas `is` checks whether two variables point to the exact same object in memory. For instance, `is` is idiomatic when checking `if x is None:`.',
    },
    {
      id: 'py-7',
      question: 'How do `*args` and `**kwargs` work in Python functions?',
      difficulty: 'Beginner',
      hint: 'Variable positional arguments (tuple) and keyword arguments (dict).',
      expectedConcepts: ['positional', 'keyword', 'tuple', 'dictionary', 'flexible'],
      sampleAnswer:
        '`*args` collects any extra positional arguments into a tuple, and `**kwargs` collects any extra keyword arguments into a dictionary. They are useful when building flexible APIs, wrappers, or decorators.',
    },
    {
      id: 'py-8',
      question: 'What are context managers (`with` statement) in Python, and why are they preferred?',
      difficulty: 'Intermediate',
      hint: 'Automatic resource cleanup (`__enter__`, `__exit__`) even if an exception occurs.',
      expectedConcepts: ['resource', 'cleanup', 'exception', 'close', 'enter', 'exit'],
      sampleAnswer:
        'Context managers used with the `with` statement automatically set up and tear down resources like files, locks, or database connections. Even if an exception occurs inside the block, `__exit__` guarantees cleanup so resources do not leak.',
    },
    {
      id: 'py-9',
      question: 'Explain shallow copy vs deep copy in Python.',
      difficulty: 'Intermediate',
      hint: 'Nested mutable references shared vs recursively duplicated.',
      expectedConcepts: ['nested', 'reference', 'mutable', 'copy', 'deepcopy', 'independent'],
      sampleAnswer:
        'A shallow copy creates a new outer container, but nested mutable objects still reference the originals. A `deepcopy` recursively duplicates all nested objects so changes to the copy never affect the original.',
    },
    {
      id: 'py-10',
      question: 'Why are virtual environments (`venv`) important in Python projects?',
      difficulty: 'Beginner',
      hint: 'Dependency isolation per project, avoiding version conflicts.',
      expectedConcepts: ['isolation', 'dependencies', 'versions', 'conflict', 'requirements'],
      sampleAnswer:
        'Virtual environments isolate each project’s Python interpreter and installed packages. This prevents version conflicts when two projects require different versions of the same library and keeps `requirements.txt` reproducible.',
    },
  ],

  java: [
    {
      id: 'java-1',
      question: 'Explain the four pillars of Object-Oriented Programming (OOP) in Java with brief examples.',
      difficulty: 'Beginner',
      hint: 'Encapsulation, Inheritance, Polymorphism, and Abstraction.',
      expectedConcepts: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'interface', 'private'],
      sampleAnswer:
        'Encapsulation hides internal fields behind getters/setters; Inheritance lets subclasses reuse parent behavior; Polymorphism lets one interface or parent type execute different implementations (method overriding/overloading); and Abstraction exposes essential contracts via abstract classes or interfaces.',
    },
    {
      id: 'java-2',
      question: 'What is the difference between `JDK`, `JRE`, and `JVM`?',
      difficulty: 'Beginner',
      hint: 'JVM runs bytecode, JRE = JVM + runtime libraries, JDK = JRE + compiler and dev tools.',
      expectedConcepts: ['bytecode', 'compiler', 'runtime', 'libraries', 'platform independent'],
      sampleAnswer:
        'The JVM executes compiled Java bytecode and enables platform independence. The JRE includes the JVM plus standard libraries needed to run Java apps. The JDK includes the JRE along with development tools like `javac` and debuggers needed to write and compile code.',
    },
    {
      id: 'java-3',
      question: 'Compare `ArrayList` vs `LinkedList`, and `HashMap` vs `ConcurrentHashMap`.',
      difficulty: 'Intermediate',
      hint: 'Random access O(1) vs insertions; thread safety without locking the whole map.',
      expectedConcepts: ['random access', 'array', 'node', 'thread-safe', 'hash', 'concurrency'],
      sampleAnswer:
        '`ArrayList` uses a dynamic array for fast O(1) index access, while `LinkedList` uses doubly-linked nodes for O(1) head/tail insertions but O(n) random access. `HashMap` is not thread-safe, whereas `ConcurrentHashMap` uses fine-grained locking/CAS so multiple threads can safely read and update concurrently.',
    },
    {
      id: 'java-4',
      question: 'Why is `String` immutable in Java, and when should you use `StringBuilder`?',
      difficulty: 'Beginner',
      hint: 'String pool, thread safety, security, hashcode caching; StringBuilder avoids repeated object creation in loops.',
      expectedConcepts: ['immutable', 'pool', 'thread-safe', 'loop', 'mutable', 'memory'],
      sampleAnswer:
        '`String` is immutable so Java can safely share literals in the String Pool, cache hash codes for `HashMap` keys, and ensure thread safety. When concatenating strings repeatedly inside loops, `StringBuilder` is preferred because it modifies a mutable buffer without creating many temporary objects.',
    },
    {
      id: 'java-5',
      question: 'What is the difference between an `interface` and an `abstract class` in Java?',
      difficulty: 'Intermediate',
      hint: 'Multiple implementation, instance state/constructors, default methods.',
      expectedConcepts: ['multiple', 'constructor', 'state', 'default', 'contract', 'extends'],
      sampleAnswer:
        'A class can implement multiple interfaces but extend only one abstract class. Abstract classes can hold instance fields and constructors to share state among closely related classes, while interfaces define contracts that unrelated classes can implement.',
    },
    {
      id: 'java-6',
      question: 'Explain `checked` vs `unchecked` exceptions in Java and best practices for handling them.',
      difficulty: 'Intermediate',
      hint: 'Compile-time enforcement (`IOException`) vs `RuntimeException` (`NullPointerException`).',
      expectedConcepts: ['compile-time', 'runtime', 'try-catch', 'throws', 'specific', 'finally'],
      sampleAnswer:
        'Checked exceptions (like `IOException`) must be caught or declared at compile time and represent recoverable external failures. Unchecked exceptions extend `RuntimeException` and usually signal programming bugs. Always catch specific exceptions rather than swallowing generic `Exception`.',
    },
    {
      id: 'java-7',
      question: 'How does Java Garbage Collection work at a high level?',
      difficulty: 'Intermediate',
      hint: 'Heap memory, unreachable objects, young/old generations, automatic cleanup.',
      expectedConcepts: ['heap', 'unreachable', 'generation', 'memory', 'gc', 'automatic'],
      sampleAnswer:
        'Java’s Garbage Collector automatically reclaims heap memory occupied by objects that are no longer reachable from active references. Modern collectors divide the heap into Young and Old generations so short-lived objects are cleared quickly without scanning the entire heap.',
    },
    {
      id: 'java-8',
      question: 'What is the `equals()` and `hashCode()` contract in Java?',
      difficulty: 'Intermediate',
      hint: 'Equal objects must return the same hashCode so HashMap/HashSet work correctly.',
      expectedConcepts: ['hashcode', 'equals', 'hashmap', 'consistent', 'bucket', 'override'],
      sampleAnswer:
        'If two objects are equal according to `equals()`, they must produce the same `hashCode()`. Overriding one without the other breaks hash-based collections like `HashMap` and `HashSet` because equal keys may land in different buckets.',
    },
    {
      id: 'java-9',
      question: 'What are Java Streams and Lambda expressions, and why do developers use them?',
      difficulty: 'Intermediate',
      hint: 'Declarative data pipelines (`filter`, `map`, `collect`) with concise functional syntax.',
      expectedConcepts: ['functional', 'filter', 'map', 'collect', 'declarative', 'concise'],
      sampleAnswer:
        'Lambdas allow passing behavior concisely, and the Streams API enables declarative data processing pipelines like `filter`, `map`, and `collect`. They improve readability over nested loops and can even be parallelized easily.',
    },
    {
      id: 'java-10',
      question: 'What is Dependency Injection (DI), such as in Spring Boot, and why is it useful?',
      difficulty: 'Intermediate',
      hint: 'Inversion of control, loose coupling, easier unit testing with mocks.',
      expectedConcepts: ['coupling', 'testing', 'mock', 'container', 'inversion', 'constructor'],
      sampleAnswer:
        'Dependency Injection provides a class’s dependencies from the outside (typically via constructor injection) instead of having the class instantiate them directly. This creates loose coupling and makes unit testing easy because real services can be swapped with mocks.',
    },
  ],

  general: [
    {
      id: 'gen-1',
      question: 'Walk me through a project you are proud of. What problem did it solve and what was your contribution?',
      difficulty: 'Beginner',
      hint: 'Clearly state the problem, tools used, your specific ownership, and the outcome.',
      expectedConcepts: ['problem', 'built', 'contribution', 'tools', 'challenge', 'outcome'],
      sampleAnswer:
        'I built a campus study-group finder web app to help students form exam prep groups. I designed the frontend UI, integrated authentication, and implemented real-time filters. Over 120 students tested it during finals week, and I learned how to gather and act on user feedback.',
    },
    {
      id: 'gen-2',
      question: 'How do you stay organized and ensure consistent quality in your daily work?',
      difficulty: 'Beginner',
      hint: 'Mention checklists, breaking down tasks, reviewing your own work, and feedback.',
      expectedConcepts: ['checklist', 'plan', 'review', 'quality', 'test', 'consistent'],
      sampleAnswer:
        'I break tasks into small trackable steps, use checklists for edge cases before marking work complete, and review my output with fresh eyes or tests. Keeping consistent habits prevents last-minute surprises.',
    },
    {
      id: 'gen-3',
      question: 'Describe a time you received critical feedback. How did you respond?',
      difficulty: 'Beginner',
      hint: 'Show openness, no defensiveness, actionable change, and gratitude.',
      expectedConcepts: ['feedback', 'listen', 'improve', 'change', 'positive', 'applied'],
      sampleAnswer:
        'A mentor once told me my project presentations jumped into technical details too quickly without stating the user problem first. I thanked them, restructured my slides around problem-solution-impact, and received much stronger engagement in the next demo.',
    },
    {
      id: 'gen-4',
      question: 'How do you approach solving a problem when you have no idea where to start?',
      difficulty: 'Beginner',
      hint: 'Break it down, research docs, isolate small tests, and ask smart questions when stuck.',
      expectedConcepts: ['break down', 'research', 'experiment', 'clarify', 'step-by-step', 'ask'],
      sampleAnswer:
        'First I clarify the exact goal and constraints, then break the problem into smaller questions I can test. I check official documentation, build a minimal prototype, and if I remain blocked after focused effort, I ask a teammate with clear context on what I already tried.',
    },
    {
      id: 'gen-5',
      question: 'Tell me about a time you went above and beyond what was expected of you.',
      difficulty: 'Intermediate',
      hint: 'Highlight initiative, spotting an unaddressed need, and positive team or user impact.',
      expectedConcepts: ['initiative', 'noticed', 'extra', 'helped', 'impact', 'result'],
      sampleAnswer:
        'When onboarding new teammates to our club project, I noticed setup took over two hours due to undocumented steps. On my own initiative, I wrote a clear README and setup script, cutting onboarding time down to 15 minutes.',
    },
    {
      id: 'gen-6',
      question: 'How do you explain a complex technical or domain concept to a non-technical stakeholder?',
      difficulty: 'Intermediate',
      hint: 'Avoid jargon, use analogies, and focus on business/user impact.',
      expectedConcepts: ['analogy', 'jargon', 'impact', 'simple', 'audience', 'clear'],
      sampleAnswer:
        'I avoid jargon and connect the concept to a relatable everyday analogy while focusing on the user or business outcome. For example, I explain API caching like keeping frequently used ingredients on the kitchen counter instead of walking to the pantry every time.',
    },
    {
      id: 'gen-7',
      question: 'What kind of work environment or team culture helps you thrive?',
      difficulty: 'Beginner',
      hint: 'Mention open communication, constructive feedback, ownership, and continuous learning.',
      expectedConcepts: ['collaboration', 'feedback', 'learning', 'trust', 'communication', 'growth'],
      sampleAnswer:
        'I thrive in an environment with open communication, psychological safety to ask questions, clear expectations, and a shared focus on continuous learning and delivering value to users.',
    },
    {
      id: 'gen-8',
      question: 'Tell me about a goal you set for yourself and how you achieved it.',
      difficulty: 'Beginner',
      hint: 'Show discipline, milestones, tracking progress, and achieving the outcome.',
      expectedConcepts: ['goal', 'plan', 'milestone', 'consistent', 'achieved', 'progress'],
      sampleAnswer:
        'Six months ago I set a goal to become confident with data structures and interview communication. I practiced three problems and one mock explanation five days a week, tracked weak areas in a notebook, and cut my solving time in half.',
    },
    {
      id: 'gen-9',
      question: 'If you joined our team tomorrow, what would your approach be during your first 30 days?',
      difficulty: 'Intermediate',
      hint: 'Listen and learn systems, understand users, ship small wins, and ask thoughtful questions.',
      expectedConcepts: ['listen', 'learn', 'codebase', 'small wins', 'questions', 'collaborate'],
      sampleAnswer:
        'In my first 30 days, I would focus on learning the team’s workflows, product goals, and codebase, setting up my environment cleanly, asking thoughtful questions, and shipping small bug fixes or improvements to build momentum.',
    },
    {
      id: 'gen-10',
      question: 'Why should we hire you over other qualified candidates?',
      difficulty: 'Intermediate',
      hint: 'Combine your core skills, adaptability, ownership mindset, and enthusiasm for the role.',
      expectedConcepts: ['skills', 'ownership', 'learn fast', 'results', 'fit', 'value'],
      sampleAnswer:
        'Along with a solid technical foundation, I bring strong ownership, clear communication, and a proven ability to learn quickly and turn feedback into better results. I do not just complete tasks—I care about making the product genuinely better for users.',
    },
  ],

  datascience: [
    {
      id: 'ds-1',
      question: 'What is overfitting in machine learning, and how do you prevent it?',
      difficulty: 'Beginner',
      hint: 'Model memorizes training noise; prevent with cross-validation, regularization, more data, or pruning/dropout.',
      expectedConcepts: ['generalize', 'training', 'validation', 'regularization', 'cross-validation', 'noise'],
      sampleAnswer:
        'Overfitting happens when a model learns noise and quirks in the training set instead of underlying patterns, resulting in poor test performance. You prevent it using cross-validation, regularization (L1/L2), early stopping, dropout, or simplifying model complexity.',
    },
    {
      id: 'ds-2',
      question: 'Explain the bias-variance trade-off in simple terms.',
      difficulty: 'Intermediate',
      hint: 'High bias = underfitting (oversimplified); high variance = overfitting (sensitive to noise).',
      expectedConcepts: ['bias', 'variance', 'underfitting', 'overfitting', 'complexity', 'error'],
      sampleAnswer:
        'Bias is error from overly simple assumptions (underfitting), while variance is error from sensitivity to small fluctuations in training data (overfitting). Finding the sweet spot balances model complexity so total generalization error is minimized.',
    },
    {
      id: 'ds-3',
      question: 'When would you choose Precision, Recall, or F1-Score over Accuracy?',
      difficulty: 'Intermediate',
      hint: 'Imbalanced datasets (fraud, cancer screening) where false positives vs false negatives carry different costs.',
      expectedConcepts: ['imbalanced', 'precision', 'recall', 'false positive', 'false negative', 'f1'],
      sampleAnswer:
        'Accuracy is misleading on imbalanced datasets. Use Recall when missing positives is costly (like disease screening), Precision when false alarms are costly (like spam filtering), and F1-Score when you need a harmonic balance between both.',
    },
    {
      id: 'ds-4',
      question: 'How do you handle missing values and outliers during data cleaning?',
      difficulty: 'Beginner',
      hint: 'Understand why data is missing, impute (median/mode/model) or drop thoughtfully, inspect outliers before capping.',
      expectedConcepts: ['impute', 'median', 'drop', 'outliers', 'distribution', 'domain'],
      sampleAnswer:
        'First I investigate why values are missing or extreme. For missing values, I drop columns with minimal signal or impute using median/mode (fitted only on training data to avoid leakage). For outliers, I verify whether they are data-entry errors or genuine rare events before capping or transforming.',
    },
    {
      id: 'ds-5',
      question: 'How do you design and evaluate an A/B test for a new feature?',
      difficulty: 'Intermediate',
      hint: 'Hypothesis, primary metric, randomization, sample size/power, p-value, and guardrail metrics.',
      expectedConcepts: ['hypothesis', 'control', 'treatment', 'sample size', 'significance', 'metric'],
      sampleAnswer:
        'Define a clear hypothesis and primary metric, randomly split users into control and treatment groups, calculate the required sample size beforehand to achieve statistical power, run the test for a full business cycle, and check both statistical significance and guardrail metrics.',
    },
    {
      id: 'ds-6',
      question: 'What is data leakage, and how can you avoid it in an ML pipeline?',
      difficulty: 'Intermediate',
      hint: 'Test information leaking into training via premature scaling or target-derived features; split first, use pipelines.',
      expectedConcepts: ['split', 'pipeline', 'target', 'scaling', 'validation', 'leakage'],
      sampleAnswer:
        'Data leakage happens when information from outside the training set or future target creeps into training, inflating validation scores. Prevent it by splitting train/test sets before any imputation or scaling and wrapping preprocessing inside a `Pipeline`.',
    },
    {
      id: 'ds-7',
      question: 'Explain the difference between `WHERE` and `HAVING` in SQL.',
      difficulty: 'Beginner',
      hint: '`WHERE` filters individual rows before grouping; `HAVING` filters grouped aggregations.',
      expectedConcepts: ['rows', 'group by', 'aggregate', 'filter', 'having', 'where'],
      sampleAnswer:
        '`WHERE` filters raw rows before any `GROUP BY` aggregation occurs, whereas `HAVING` filters groups after `GROUP BY` and aggregate functions like `COUNT()` or `SUM()` have been computed.',
    },
    {
      id: 'ds-8',
      question: 'How do Random Forests work, and why do they often outperform a single Decision Tree?',
      difficulty: 'Intermediate',
      hint: 'Ensemble of bagged trees with random feature subsets reducing variance.',
      expectedConcepts: ['ensemble', 'bagging', 'variance', 'features', 'trees', 'average'],
      sampleAnswer:
        'A Random Forest trains many decision trees on bootstrapped samples using random subsets of features at each split and averages their predictions. This bagging reduces variance and overfitting compared to a single deep tree.',
    },
    {
      id: 'ds-9',
      question: 'What is feature engineering, and can you share an example that improved a model?',
      difficulty: 'Intermediate',
      hint: 'Domain-driven ratios, date parts, encoding, interactions.',
      expectedConcepts: ['features', 'domain', 'encoding', 'ratio', 'signal', 'performance'],
      sampleAnswer:
        'Feature engineering transforms raw columns into informative signals for models—for example, extracting day-of-week and time-since-last-purchase from timestamps, or creating a debt-to-income ratio in credit scoring.',
    },
    {
      id: 'ds-10',
      question: 'How do you monitor a machine learning model after deploying it to production?',
      difficulty: 'Advanced',
      hint: 'Data drift, concept drift, latency, prediction distribution, and retraining triggers.',
      expectedConcepts: ['drift', 'monitoring', 'retrain', 'accuracy', 'latency', 'distribution'],
      sampleAnswer:
        'I track system latency and error rates alongside input feature drift and prediction distribution shifts. Whenever ground-truth labels arrive, I evaluate live accuracy and trigger scheduled or threshold-based retraining if performance degrades.',
    },
  ],

  product: [
    {
      id: 'pm-1',
      question: 'How do you prioritize features when engineering resources are limited?',
      difficulty: 'Intermediate',
      hint: 'Mention RICE or Impact vs Effort, user pain, strategic goals, and saying no.',
      expectedConcepts: ['impact', 'effort', 'rice', 'users', 'strategy', 'trade-off'],
      sampleAnswer:
        'I align features with our primary product goal first, then score candidates using RICE (Reach, Impact, Confidence, Effort) alongside customer feedback. Saying no clearly with data helps engineering focus on the highest-leverage work.',
    },
    {
      id: 'pm-2',
      question: 'What is your favorite product, and how would you improve it?',
      difficulty: 'Beginner',
      hint: 'Identify target users, what it solves well, one concrete pain point, and a measurable improvement.',
      expectedConcepts: ['users', 'problem', 'pain point', 'solution', 'metric', 'experience'],
      sampleAnswer:
        'I use Notion daily for organizing study notes. While flexible, new students often feel overwhelmed by blank pages. Adding a guided goal-based template onboarding flow could improve day-7 activation.',
    },
    {
      id: 'pm-3',
      question: 'How do you define success metrics (KPIs) for a new feature launch?',
      difficulty: 'Intermediate',
      hint: 'North Star metric, adoption/activation, retention, and counter-metrics.',
      expectedConcepts: ['north star', 'adoption', 'retention', 'conversion', 'guardrail', 'measure'],
      sampleAnswer:
        'I pair a primary outcome metric—such as weekly active usage or task completion rate—with leading adoption metrics and a guardrail metric like support tickets or latency to ensure we do not degrade core quality.',
    },
    {
      id: 'pm-4',
      question: 'How do you gather user feedback and decide which customer requests to build?',
      difficulty: 'Beginner',
      hint: 'Look for underlying problems behind feature requests using interviews, analytics, and support logs.',
      expectedConcepts: ['interviews', 'analytics', 'root problem', 'patterns', 'validate', 'feedback'],
      sampleAnswer:
        'Rather than building every requested feature verbatim, I combine user interviews, funnel analytics, and support tickets to uncover the root problem, then validate lightweight prototypes before committing full engineering effort.',
    },
    {
      id: 'pm-5',
      question: 'Describe how you collaborate with engineers and designers when priorities conflict.',
      difficulty: 'Intermediate',
      hint: 'Empathy, shared user context, scoping MVP, and transparent trade-offs.',
      expectedConcepts: ['align', 'mvp', 'scope', 'empathy', 'trade-off', 'collaborate'],
      sampleAnswer:
        'I bring engineers and designers into problem discovery early so everyone shares context. When timelines clash with scope, we co-design a lean MVP that delivers core user value now while scheduling polish or tech debt explicitly.',
    },
    {
      id: 'pm-6',
      question: 'What is an MVP (Minimum Viable Product), and how do you avoid shipping something too bare-bones?',
      difficulty: 'Beginner',
      hint: 'Smallest testable solution that delivers real value and validates learning.',
      expectedConcepts: ['learning', 'value', 'validate', 'usable', 'iterate', 'feedback'],
      sampleAnswer:
        'An MVP is the smallest version of a product that solves a core user problem well enough to learn from real behavior. It should still feel reliable and usable—just narrow in scope so we can iterate fast.',
    },
    {
      id: 'pm-7',
      question: 'Imagine daily active users dropped by 15% this week. How would you investigate?',
      difficulty: 'Intermediate',
      hint: 'Check tracking bugs, recent releases, segment by platform/region, and external factors.',
      expectedConcepts: ['segment', 'logging', 'release', 'platform', 'funnel', 'root cause'],
      sampleAnswer:
        'First I verify telemetry accuracy, then slice the drop by platform, app version, geography, and user cohort to isolate where it started. Checking recent deployments and funnel steps usually points quickly to a bug or UX regression.',
    },
    {
      id: 'pm-8',
      question: 'How do you write a clear Product Requirements Document (PRD) or user story?',
      difficulty: 'Beginner',
      hint: 'Problem statement, target users, acceptance criteria, edge cases, and success metrics.',
      expectedConcepts: ['problem', 'user story', 'acceptance criteria', 'edge cases', 'metrics', 'clear'],
      sampleAnswer:
        'A strong PRD starts with the user problem and goal, defines clear user stories and acceptance criteria, calls out edge cases and non-goals, and specifies how success will be measured after launch.',
    },
    {
      id: 'pm-9',
      question: 'How do you handle a stakeholder who insists on a low-impact feature?',
      difficulty: 'Intermediate',
      hint: 'Listen to their underlying business goal, share roadmap trade-offs and data calmly.',
      expectedConcepts: ['listen', 'goal', 'data', 'trade-off', 'roadmap', 'align'],
      sampleAnswer:
        'I ask what outcome they are hoping to achieve, share user research and roadmap capacity transparently, and show what higher-impact item would be delayed if we swapped priorities.',
    },
    {
      id: 'pm-10',
      question: 'Walk me through how you would launch a new interview prep app to college students.',
      difficulty: 'Intermediate',
      hint: 'Define target persona, campus channels, onboarding hook, referral loop, and retention.',
      expectedConcepts: ['target', 'channels', 'onboarding', 'retention', 'campus', 'feedback'],
      sampleAnswer:
        'I would partner with campus career clubs for beta feedback, offer a free 5-question quick assessment hook, build shareable score cards for referrals, and track week-over-week repeat practice.',
    },
  ],

  finance: [
    {
      id: 'fin-1',
      question: 'Walk me through the three core financial statements and how they connect.',
      difficulty: 'Beginner',
      hint: 'Income Statement, Balance Sheet, Cash Flow Statement—net income flows into retained earnings and cash flow.',
      expectedConcepts: ['income statement', 'balance sheet', 'cash flow', 'net income', 'assets', 'liabilities'],
      sampleAnswer:
        'The Income Statement shows revenue and expenses over a period ending in Net Income. Net Income starts the Cash Flow Statement (adjusted for non-cash items and working capital) to find ending cash, which updates Cash and Retained Earnings on the Balance Sheet.',
    },
    {
      id: 'fin-2',
      question: 'What is the difference between Profit (Net Income) and Cash Flow, and why can a profitable company run out of cash?',
      difficulty: 'Intermediate',
      hint: 'Accrual accounting vs actual cash timing (receivables, inventory, debt repayments, CapEx).',
      expectedConcepts: ['accrual', 'receivables', 'cash', 'timing', 'working capital', 'capex'],
      sampleAnswer:
        'Profit follows accrual accounting—recording revenue when earned—while Cash Flow tracks actual cash entering and leaving. A fast-growing company can show high paper profits yet run out of cash if customers pay slowly or inventory and CapEx absorb cash upfront.',
    },
    {
      id: 'fin-3',
      question: 'Explain Discounted Cash Flow (DCF) valuation at a high level.',
      difficulty: 'Intermediate',
      hint: 'Project free cash flows, calculate terminal value, discount to present value using WACC.',
      expectedConcepts: ['free cash flow', 'discount', 'present value', 'wacc', 'terminal value'],
      sampleAnswer:
        'A DCF values a business by projecting its future Free Cash Flows over 5–10 years plus a Terminal Value, then discounting them back to present value using the company’s weighted average cost of capital (WACC).',
    },
    {
      id: 'fin-4',
      question: 'What is Working Capital, and what does negative working capital mean?',
      difficulty: 'Intermediate',
      hint: 'Current Assets minus Current Liabilities; can signal liquidity risk or strong supplier terms like retail/SaaS.',
      expectedConcepts: ['current assets', 'current liabilities', 'liquidity', 'inventory', 'payables'],
      sampleAnswer:
        'Working Capital equals Current Assets minus Current Liabilities and measures short-term liquidity. While often a warning sign in capital-heavy firms, negative working capital in businesses like grocery chains or subscription software can reflect collecting cash from customers faster than paying suppliers.',
    },
    {
      id: 'fin-5',
      question: 'How do interest rate hikes affect businesses, consumers, and bond prices?',
      difficulty: 'Beginner',
      hint: 'Higher borrowing costs slow spending; existing bond prices fall inversely as yields rise.',
      expectedConcepts: ['borrowing', 'cost', 'yield', 'bond prices', 'inverse', 'spending'],
      sampleAnswer:
        'Higher interest rates increase borrowing costs for consumers and businesses, cooling demand and investment. For fixed-income markets, existing bond prices move inversely to yields, so rate hikes push existing bond prices down.',
    },
    {
      id: 'fin-6',
      question: 'What key financial ratios do you check when evaluating a company’s health?',
      difficulty: 'Beginner',
      hint: 'Profitability (EBITDA/Net Margin), Liquidity (Current Ratio), Leverage (Debt-to-Equity), Valuation (P/E, EV/EBITDA).',
      expectedConcepts: ['margin', 'current ratio', 'debt', 'return', 'valuation', 'leverage'],
      sampleAnswer:
        'I look across four buckets: profitability (Gross and Operating Margin), liquidity (Current Ratio), leverage (Debt-to-Equity and Interest Coverage), and valuation multiples like P/E or EV/EBITDA relative to peers.',
    },
    {
      id: 'fin-7',
      question: 'How do you identify and mitigate financial or operational risk in a project budget?',
      difficulty: 'Intermediate',
      hint: 'Sensitivity analysis, contingency buffers, tracking variance (budget vs actuals).',
      expectedConcepts: ['variance', 'contingency', 'sensitivity', 'forecast', 'mitigate', 'audit'],
      sampleAnswer:
        'I run sensitivity analysis on key cost drivers, build a realistic contingency buffer, monitor budget-vs-actual variance monthly, and flag cost overruns early with alternative vendor or scope options.',
    },
    {
      id: 'fin-8',
      question: 'Compare Debt financing vs Equity financing. When does a company prefer each?',
      difficulty: 'Intermediate',
      hint: 'Ownership dilution vs fixed interest obligation & tax shield.',
      expectedConcepts: ['dilution', 'interest', 'ownership', 'tax shield', 'cash flow', 'risk'],
      sampleAnswer:
        'Debt preserves founder ownership and offers tax-deductible interest, making it attractive for companies with steady cash flows. Equity avoids fixed repayment obligations and bankruptcy risk, which suits early-stage startups with uncertain cash flows.',
    },
    {
      id: 'fin-9',
      question: 'What is EBITDA, and why do analysts use it alongside Net Income?',
      difficulty: 'Beginner',
      hint: 'Earnings Before Interest, Taxes, Depreciation, and Amortization—normalizes operating performance across capital structures.',
      expectedConcepts: ['operating', 'depreciation', 'taxes', 'interest', 'compare', 'cash proxy'],
      sampleAnswer:
        'EBITDA measures core operating profitability before financing choices, tax regimes, and non-cash depreciation/amortization. Analysts use it to compare operational performance across peers, though it should not replace Free Cash Flow.',
    },
    {
      id: 'fin-10',
      question: 'How do you ensure 100% accuracy when working with financial models or spreadsheets under pressure?',
      difficulty: 'Beginner',
      hint: 'Cross-checks, separating inputs/formulas, audit checks, and peer review.',
      expectedConcepts: ['check', 'formula', 'reconcile', 'inputs', 'audit', 'accuracy'],
      sampleAnswer:
        'I separate hardcoded inputs from formulas, build automated balance/reconciliation checks that flag errors immediately, verify totals against source statements, and do a line-by-line review before sharing.',
    },
  ],

  marketing: [
    {
      id: 'mkt-1',
      question: 'Explain the marketing funnel (Awareness, Consideration, Conversion, Retention) with an example campaign.',
      difficulty: 'Beginner',
      hint: 'Match channel/content to each stage and measure stage-to-stage conversion.',
      expectedConcepts: ['awareness', 'consideration', 'conversion', 'retention', 'funnel', 'content'],
      sampleAnswer:
        'At Awareness, short educational videos attract new audiences; at Consideration, comparison guides or webinars build trust; at Conversion, a free trial or demo converts sign-ups; and at Retention, onboarding emails drive repeat engagement.',
    },
    {
      id: 'mkt-2',
      question: 'What is the relationship between CAC (Customer Acquisition Cost) and LTV (Lifetime Value)?',
      difficulty: 'Intermediate',
      hint: 'LTV must significantly exceed CAC (commonly 3:1 target) for sustainable growth.',
      expectedConcepts: ['cac', 'ltv', 'ratio', 'payback', 'retention', 'sustainable'],
      sampleAnswer:
        'CAC measures how much you spend to acquire one customer, while LTV estimates the total gross profit that customer generates over their relationship. A healthy business typically aims for an LTV:CAC ratio of at least 3:1 with a short payback period.',
    },
    {
      id: 'mkt-3',
      question: 'How do SEO and SEM (Paid Search) complement each other in a growth strategy?',
      difficulty: 'Beginner',
      hint: 'SEO builds compounding organic traffic; SEM delivers immediate visibility and keyword testing.',
      expectedConcepts: ['organic', 'paid', 'keywords', 'intent', 'testing', 'long-term'],
      sampleAnswer:
        'SEM captures high-intent searches immediately and lets you test which keywords convert best. SEO compounds long-term organic traffic on proven topics, lowering blended acquisition costs over time.',
    },
    {
      id: 'mkt-4',
      question: 'How would you handle a prospect who says, "Your product is too expensive"?',
      difficulty: 'Intermediate',
      hint: 'Acknowledge, uncover value/budget needs, quantify ROI, and avoid immediate discounting.',
      expectedConcepts: ['listen', 'value', 'roi', 'needs', 'objection', 'solution'],
      sampleAnswer:
        'I acknowledge their concern and ask what they are comparing it against. Then I tie the price back to the concrete time or revenue problem it solves so they evaluate ROI rather than cost alone.',
    },
    {
      id: 'mkt-5',
      question: 'Suppose a digital ad campaign has high clicks (CTR) but very low sign-ups. What would you check?',
      difficulty: 'Intermediate',
      hint: 'Check landing page message match, load speed, form friction, and audience targeting.',
      expectedConcepts: ['landing page', 'message match', 'friction', 'audience', 'conversion', 'test'],
      sampleAnswer:
        'High CTR with low conversion usually signals a disconnect after the click. I would audit whether the landing page matches the ad promise, simplify the sign-up form, check mobile speed, and verify the ad targets the right buyer.',
    },
    {
      id: 'mkt-6',
      question: 'How do you identify and research a target audience before launching a campaign?',
      difficulty: 'Beginner',
      hint: 'Customer interviews, surveys, analytics, competitor positioning, and buyer personas.',
      expectedConcepts: ['persona', 'pain points', 'interviews', 'demographics', 'behavior', 'message'],
      sampleAnswer:
        'I combine quantitative analytics with 5–10 customer conversations to map demographics, daily pain points, objections, and where they already spend time online before crafting messaging.',
    },
    {
      id: 'mkt-7',
      question: 'What metrics matter most when measuring email marketing performance?',
      difficulty: 'Beginner',
      hint: 'Deliverability, CTR, conversion rate, unsubscribe rate, and revenue/signups per send.',
      expectedConcepts: ['click-through', 'conversion', 'unsubscribe', 'deliverability', 'engagement'],
      sampleAnswer:
        'Beyond open rates, I focus on Click-Through Rate, downstream conversion rate, list deliverability, and unsubscribe/spam rates to make sure emails stay genuinely helpful and relevant.',
    },
    {
      id: 'mkt-8',
      question: 'Describe a creative campaign or pitch idea you led or would design on a small budget.',
      difficulty: 'Beginner',
      hint: 'Community partnerships, user-generated content, referral incentives, or high-value free tools.',
      expectedConcepts: ['organic', 'community', 'partnership', 'referral', 'creative', 'budget'],
      sampleAnswer:
        'With a lean budget, I would create a free interactive checklist or mini-assessment that users naturally share, partner with niche student communities for co-hosted workshops, and add a simple referral reward.',
    },
    {
      id: 'mkt-9',
      question: 'How do you keep Sales and Marketing teams aligned on lead quality?',
      difficulty: 'Intermediate',
      hint: 'Shared definition of MQL/SQL, regular feedback loops, and closed-loop CRM tracking.',
      expectedConcepts: ['mql', 'sql', 'feedback', 'crm', 'alignment', 'quality'],
      sampleAnswer:
        'Both teams agree on clear MQL and SQL definitions, review win/loss notes biweekly, and track pipeline revenue—not just raw lead volume—in a shared CRM dashboard.',
    },
    {
      id: 'mkt-10',
      question: 'What makes a compelling brand story or value proposition?',
      difficulty: 'Beginner',
      hint: 'Clear audience, specific problem, differentiated benefit, and authentic proof.',
      expectedConcepts: ['clarity', 'benefit', 'audience', 'differentiation', 'proof', 'story'],
      sampleAnswer:
        'A strong value proposition states in one sentence who the product is for, what painful problem it removes, why it is noticeably better than alternatives, and backs it up with real proof.',
    },
  ],

  healthcare: [
    {
      id: 'hc-1',
      question: 'How do you communicate clearly and empathetically with an anxious or upset patient or family member?',
      difficulty: 'Beginner',
      hint: 'Active listening, calm tone, validating feelings, avoiding jargon, and confirming understanding.',
      expectedConcepts: ['empathy', 'listen', 'calm', 'jargon', 'validate', 'reassure'],
      sampleAnswer:
        'I pause, give my full attention, and validate their concern calmly without rushing. I explain next steps in plain, jargon-free language and check in to make sure all their questions feel heard.',
    },
    {
      id: 'hc-2',
      question: 'Why are patient confidentiality and privacy (such as HIPAA) critical in healthcare?',
      difficulty: 'Beginner',
      hint: 'Trust, legal compliance, safeguarding sensitive health records, minimum necessary access.',
      expectedConcepts: ['privacy', 'trust', 'confidential', 'records', 'compliance', 'secure'],
      sampleAnswer:
        'Patient confidentiality protects sensitive health information and preserves trust between patients and care teams. Following privacy rules means accessing only the minimum necessary records, locking screens, and never discussing patient details in public areas.',
    },
    {
      id: 'hc-3',
      question: 'Describe how you prioritize tasks when multiple urgent patient or clinic needs happen at once.',
      difficulty: 'Intermediate',
      hint: 'Assess acuity/safety first, delegate or escalate appropriately, stay calm and communicate.',
      expectedConcepts: ['safety', 'urgency', 'triage', 'communicate', 'delegate', 'calm'],
      sampleAnswer:
        'I prioritize immediate patient safety and clinical urgency first, notify team leads early if backup is needed, handle tasks systematically, and keep patients updated on wait times.',
    },
    {
      id: 'hc-4',
      question: 'How do you handle a situation where you notice a potential documentation or protocol error?',
      difficulty: 'Intermediate',
      hint: 'Patient safety first, speak up respectfully, verify facts, document accurately, prevent recurrence.',
      expectedConcepts: ['safety', 'speak up', 'verify', 'protocol', 'document', 'team'],
      sampleAnswer:
        'Patient safety always comes first, so I double-check the order or protocol immediately and raise the discrepancy respectfully with the responsible clinician or supervisor before any harm occurs.',
    },
    {
      id: 'hc-5',
      question: 'Give an example of working effectively in a multidisciplinary team (doctors, nurses, coordinators).',
      difficulty: 'Beginner',
      hint: 'Respecting each role, concise handoffs, shared patient-centered goal.',
      expectedConcepts: ['handoff', 'respect', 'collaborate', 'patient-centered', 'communication', 'role'],
      sampleAnswer:
        'During busy clinic hours, I kept concise, structured handoff notes with nurses and front-desk coordinators so patient follow-ups and lab results moved smoothly without duplicated questions.',
    },
    {
      id: 'hc-6',
      question: 'How do you prevent burnout and maintain focus during long, demanding shifts?',
      difficulty: 'Beginner',
      hint: 'Healthy boundaries, micro-breaks, teamwork, double-check habits when tired.',
      expectedConcepts: ['self-care', 'focus', 'checklist', 'support', 'balance', 'team'],
      sampleAnswer:
        'I rely on structured checklists so fatigue never causes missed steps, take brief hydration/breathing resets when possible, support teammates, and protect sleep and recovery outside work.',
    },
    {
      id: 'hc-7',
      question: 'How do you adapt communication for patients with different cultural backgrounds or health literacy levels?',
      difficulty: 'Intermediate',
      hint: 'Use interpreters when needed, teach-back method, cultural respect, visual aids.',
      expectedConcepts: ['respect', 'interpreter', 'teach-back', 'simple', 'inclusive', 'clarify'],
      sampleAnswer:
        'I use certified interpreters whenever language barriers exist, avoid assumptions, and apply the teach-back method—asking patients to share key care steps in their own words—to ensure clear mutual understanding.',
    },
    {
      id: 'hc-8',
      question: 'What steps do you take to ensure accurate electronic health record (EHR) or clinical documentation?',
      difficulty: 'Beginner',
      hint: 'Timely entry, objective facts, verifying patient identity, avoiding copy-paste errors.',
      expectedConcepts: ['timely', 'accurate', 'verify', 'objective', 'record', 'detail'],
      sampleAnswer:
        'I verify two patient identifiers before entering notes, document objectively right after each interaction while details are fresh, and review entries to avoid copy-paste mistakes.',
    },
    {
      id: 'hc-9',
      question: 'Tell me about a time you de-escalated a tense or frustrated interaction.',
      difficulty: 'Intermediate',
      hint: 'Stay composed, listen without interrupting, acknowledge frustration, offer concrete options.',
      expectedConcepts: ['listen', 'calm', 'empathy', 'options', 'resolve', 'respect'],
      sampleAnswer:
        'When a visitor became frustrated over scheduling delays, I moved to a quiet area, listened without interrupting, apologized for the wait, and coordinated an updated timeline with the desk—turning the conversation constructive.',
    },
    {
      id: 'hc-10',
      question: 'Why are you passionate about working in the healthcare sector?',
      difficulty: 'Beginner',
      hint: 'Connect personal motivation to improving patient well-being, reliability, and service.',
      expectedConcepts: ['care', 'patients', 'impact', 'service', 'compassion', 'team'],
      sampleAnswer:
        'I care deeply about work that directly improves people’s health and peace of mind. Supporting patients and clinical teams with compassion, accuracy, and reliability gives my work real purpose.',
    },
  ],
};

export function getCategoryById(categoryId) {
  return INTERVIEW_CATEGORIES.find((c) => c.id === categoryId) || INTERVIEW_CATEGORIES[0];
}

export function getQuestionsForSession(categoryId, count = 5) {
  const pool = QUESTION_BANK[categoryId] || QUESTION_BANK.general;
  const safeCount = Math.max(5, Math.min(10, Number(count) || 5));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, safeCount);
}

export function getRecommendedQuestions() {
  return [
    { ...QUESTION_BANK.hr[0], categoryId: 'hr', categoryName: 'HR Interview' },
    { ...QUESTION_BANK.technical[2], categoryId: 'technical', categoryName: 'Technical Interview' },
    { ...QUESTION_BANK.datascience[0], categoryId: 'datascience', categoryName: 'Data Science & AI' },
    { ...QUESTION_BANK.product[0], categoryId: 'product', categoryName: 'Product Management' },
  ];
}
