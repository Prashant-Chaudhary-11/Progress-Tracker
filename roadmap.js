/* 90-Day Developer Growth Tracker — default roadmap, skills and project data. */
(function (global) {
  'use strict';

  // [title, category, estimated minutes, hands-on practice task]
  const RAW = [
    // Month 1: React + TypeScript
    ['React setup with Vite and project structure', 'React', 60, 'Scaffold a React app with Vite and explore the generated folder structure'],
    ['JSX, components and props', 'React', 60, 'Build three small components that communicate via props'],
    ['State management with useState', 'React', 60, 'Build a counter and a toggle panel using useState'],
    ['Event handling and conditional rendering', 'React', 60, 'Create a login/logout toggle that conditionally renders UI'],
    ['Lists, keys and reusable components', 'React', 60, 'Render a filterable list with stable keys and a reusable Card component'],
    ['useEffect and lifecycle behaviour', 'React', 60, 'Implement a clock and a document-title updater with cleanup'],
    ['Revision and build a small component', 'Revision', 90, 'Build a small todo component combining props, state and effects'],
    ['Forms and controlled inputs', 'React', 60, 'Build a controlled registration form'],
    ['Form validation', 'React', 60, 'Add field-level and submit-time validation to the registration form'],
    ['React Router and navigation', 'React', 60, 'Add React Router with Home, About and NotFound pages'],
    ['Nested routes and protected routes', 'React', 60, 'Create a dashboard layout with nested routes and a protected route'],
    ['API integration using Fetch and Axios', 'React', 60, 'Fetch data from a public API with both Fetch and Axios'],
    ['Loading, error and empty states', 'React', 60, 'Add loading spinners, error messages and empty states to the API page'],
    ['Build a multi-page frontend', 'Project', 120, 'Combine routing, forms and API calls into a multi-page mini app'],
    ['TypeScript basics: types and interfaces', 'TypeScript', 60, 'Solve 10 typing exercises using types and interfaces'],
    ['Functions, optional properties and unions', 'TypeScript', 60, 'Write typed utility functions using unions and optional params'],
    ['Typing React props', 'TypeScript', 60, 'Convert three components to TSX with typed props'],
    ['Typing useState and events', 'TypeScript', 60, 'Type state hooks and form/mouse event handlers'],
    ['Typing API responses', 'TypeScript', 60, 'Create interfaces for API responses and a typed fetch helper'],
    ['Custom hooks', 'React', 60, 'Write useFetch and useLocalStorage custom hooks in TypeScript'],
    ['Revision and TypeScript exercises', 'Revision', 90, 'Complete a set of TypeScript + React revision exercises'],
    ['Context API', 'React', 60, 'Implement a theme/auth context provider'],
    ['State management with Zustand', 'React', 60, 'Move global state into a Zustand store'],
    ['Component architecture', 'React', 60, 'Refactor the app into features/components/hooks folders'],
    ['Performance: memo, useMemo and useCallback', 'React', 60, 'Profile a slow list and optimise it with memoisation'],
    ['Error boundaries and error handling', 'React', 60, 'Add an error boundary with a fallback UI'],
    ['React Testing Library introduction', 'Testing', 60, 'Set up Vitest + React Testing Library and write a first test'],
    ['Write component tests', 'Testing', 60, 'Write tests for the form, list and router components'],
    ['Build frontend for the AI platform project', 'Project', 120, 'Build the AI Knowledge Platform dashboard UI shell'],
    ['Review, fix bugs and push to GitHub', 'Revision', 90, 'Fix outstanding bugs, write a README and push the frontend'],
    // Month 2: Python + FastAPI + PostgreSQL
    ['Python revision: functions, OOP and modules', 'Python', 60, 'Write a small OOP module with classes and functions'],
    ['Exception handling and custom exceptions', 'Python', 60, 'Create custom exception classes and handle them gracefully'],
    ['List/dictionary comprehensions and generators', 'Python', 60, 'Rewrite loops as comprehensions and build a generator pipeline'],
    ['Async and await in Python', 'Python', 60, 'Fetch several URLs concurrently with asyncio'],
    ['Virtual environments, pip and project structure', 'Python', 60, 'Create a venv-based project with requirements and package layout'],
    ['FastAPI setup and first API', 'FastAPI', 60, 'Create a FastAPI app with a health-check endpoint'],
    ['HTTP methods and status codes', 'FastAPI', 60, 'Implement GET/POST/PUT/DELETE endpoints with correct status codes'],
    ['Pydantic models and validation', 'FastAPI', 60, 'Define request/response models with Pydantic validation'],
    ['Query parameters and path parameters', 'FastAPI', 60, 'Add filtering endpoints using path and query parameters'],
    ['API error handling', 'FastAPI', 60, 'Add HTTPException usage and a global exception handler'],
    ['PostgreSQL installation and basics', 'Database', 60, 'Install PostgreSQL and create a database and user'],
    ['Tables, primary keys and foreign keys', 'Database', 60, 'Design users/documents tables with PK/FK constraints'],
    ['SQL CRUD, joins and relationships', 'Database', 60, 'Write CRUD queries and INNER/LEFT joins'],
    ['SQLAlchemy ORM', 'Database', 60, 'Model the tables with SQLAlchemy and run ORM queries'],
    ['Database migrations using Alembic', 'Database', 60, 'Initialise Alembic and create the first migrations'],
    ['Connect FastAPI to PostgreSQL', 'FastAPI', 60, 'Add a DB session dependency to FastAPI'],
    ['Build CRUD APIs', 'FastAPI', 90, 'Build full CRUD endpoints backed by PostgreSQL'],
    ['Pagination, filtering and sorting', 'FastAPI', 60, 'Add limit/offset pagination, filters and sorting'],
    ['JWT authentication', 'Auth', 60, 'Implement JWT token issue and verification'],
    ['Password hashing and signup/login', 'Auth', 60, 'Build signup/login with bcrypt password hashing'],
    ['Role-based access control', 'Auth', 60, 'Add admin/user roles with dependency-based guards'],
    ['File upload and storage basics', 'FastAPI', 60, 'Implement a file upload endpoint with validation'],
    ['Background tasks', 'FastAPI', 60, 'Process uploaded files using BackgroundTasks'],
    ['API logging and configuration', 'FastAPI', 60, 'Add structured logging and pydantic-settings config'],
    ['Pytest fundamentals', 'Testing', 60, 'Write unit tests with fixtures and parametrisation'],
    ['FastAPI API testing', 'Testing', 60, 'Test endpoints with TestClient and a test database'],
    ['Build document-management backend', 'Project', 120, 'Build the document-management backend for the AI platform'],
    ['Connect React frontend to FastAPI', 'Project', 90, 'Wire the React frontend to the FastAPI backend (CORS, API client)'],
    ['Implement login and database integration', 'Project', 90, 'Implement end-to-end login and persisted data'],
    ['Review, test and push backend to GitHub', 'Revision', 90, 'Run all tests, fix bugs, document and push the backend'],
    // Month 3: Testing + Docker + GenAI + Deployment
    ['Docker fundamentals and installation', 'DevOps', 60, 'Install Docker and run/inspect a few containers'],
    ['Dockerfile for FastAPI', 'DevOps', 60, 'Write a production-ready Dockerfile for the FastAPI app'],
    ['Docker Compose for frontend, backend and database', 'DevOps', 90, 'Create a docker-compose.yml for the full stack'],
    ['Environment variables and secrets', 'DevOps', 60, 'Move configuration to .env files and avoid committing secrets'],
    ['Git branching, pull requests and merge conflicts', 'DevOps', 60, 'Practise feature branches, PRs and resolving a merge conflict'],
    ['GitHub Actions introduction', 'DevOps', 60, 'Create a first GitHub Actions workflow'],
    ['CI pipeline for automated testing', 'DevOps', 60, 'Run frontend and backend tests in CI on every push'],
    ['React component and integration testing', 'Testing', 60, 'Add integration tests for key React flows'],
    ['Backend testing with Pytest', 'Testing', 60, 'Increase backend test coverage for auth and documents'],
    ['Fix bugs and improve test coverage', 'Testing', 90, 'Fix failing cases and raise coverage on critical modules'],
    ['RAG architecture revision', 'GenAI', 60, 'Draw the RAG architecture for the AI platform'],
    ['Document ingestion and text extraction', 'GenAI', 60, 'Extract text from PDF/DOCX/TXT uploads'],
    ['Chunking strategies and metadata', 'GenAI', 60, 'Implement and compare two chunking strategies with metadata'],
    ['Embeddings and vector search', 'GenAI', 60, 'Generate embeddings and store them in a vector database'],
    ['Retrieval quality and similarity search', 'GenAI', 60, 'Tune top-k and similarity thresholds on sample questions'],
    ['Reranking and hybrid search concepts', 'GenAI', 60, 'Prototype hybrid (keyword + vector) search with reranking'],
    ['Citations and source-grounded answers', 'GenAI', 60, 'Return answers with source citations from retrieved chunks'],
    ['RAG evaluation and hallucination checks', 'GenAI', 60, 'Build a small evaluation set and measure answer faithfulness'],
    ['LLM function/tool calling', 'GenAI', 60, 'Implement an LLM tool call that queries your API'],
    ['Streaming AI responses', 'GenAI', 60, 'Stream LLM responses from FastAPI to React'],
    ['Chat history and conversation management', 'GenAI', 60, 'Persist chat sessions and messages in PostgreSQL'],
    ['Token usage, latency and cost tracking', 'GenAI', 60, 'Log token usage, latency and estimated cost per request'],
    ['Deploy FastAPI backend', 'Deployment', 90, 'Deploy the backend to a cloud host'],
    ['Deploy React frontend', 'Deployment', 60, 'Deploy the frontend to a static host'],
    ['Configure production database and environment', 'Deployment', 60, 'Provision a managed PostgreSQL and production env vars'],
    ['Production logging and monitoring', 'Deployment', 60, 'Add error tracking, uptime checks and log monitoring'],
    ['End-to-end application testing', 'Testing', 90, 'Run end-to-end tests against the deployed app'],
    ['Improve UI, performance and error handling', 'Project', 90, 'Polish UI, fix performance issues and improve error states'],
    ['README, architecture diagram and demo video', 'Project', 90, 'Write the README, draw the architecture diagram and record a demo'],
    ['Final review, portfolio and resume update', 'Revision', 90, 'Update portfolio and resume with the completed project']
  ];

  const RESOURCES = {
    React: [{ label: 'React docs', url: 'https://react.dev/learn' }],
    TypeScript: [{ label: 'TypeScript handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' }],
    Python: [{ label: 'Python tutorial', url: 'https://docs.python.org/3/tutorial/' }],
    FastAPI: [{ label: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' }],
    Database: [{ label: 'PostgreSQL docs', url: 'https://www.postgresql.org/docs/current/tutorial.html' }, { label: 'SQLAlchemy docs', url: 'https://docs.sqlalchemy.org/' }],
    Auth: [{ label: 'FastAPI security', url: 'https://fastapi.tiangolo.com/tutorial/security/' }],
    Testing: [{ label: 'Testing Library', url: 'https://testing-library.com/docs/react-testing-library/intro/' }, { label: 'Pytest docs', url: 'https://docs.pytest.org/' }],
    DevOps: [{ label: 'Docker docs', url: 'https://docs.docker.com/get-started/' }, { label: 'GitHub Actions docs', url: 'https://docs.github.com/actions' }],
    GenAI: [{ label: 'OpenAI docs', url: 'https://platform.openai.com/docs' }, { label: 'Gemini API docs', url: 'https://ai.google.dev/gemini-api/docs' }],
    Deployment: [{ label: 'Render docs', url: 'https://render.com/docs' }, { label: 'Vercel docs', url: 'https://vercel.com/docs' }],
    Project: [{ label: 'GitHub docs', url: 'https://docs.github.com/' }],
    Revision: []
  };

  const ROADMAP = RAW.map(([title, category, minutes, practice], i) => {
    const day = i + 1;
    const month = Math.ceil(day / 30);
    const isRevision = category === 'Revision';
    const tasks = isRevision
      ? ['Review notes from the previous days', practice, 'List topics that need more revision', 'Commit and push your work to GitHub']
      : [`Study the concepts: ${title}`, practice, 'Write a short summary in your notes', 'Commit your practice code to GitHub'];
    return {
      day,
      month,
      week: Math.ceil(day / 7),
      title,
      category,
      minutes,
      description: `Day ${day} of Month ${month}: ${title}. Learn the core concepts, practise them hands-on and record what you learned.`,
      objectives: [`Understand ${title.toLowerCase()}`, practice, 'Be able to explain the topic in your own words'],
      tasks,
      resources: RESOURCES[category] || []
    };
  });

  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  const SKILLS = [
    { group: 'Frontend', name: 'JavaScript', days: range(1, 14) },
    { group: 'Frontend', name: 'React', days: [...range(1, 14), ...range(20, 29), 58, 84, 88] },
    { group: 'Frontend', name: 'TypeScript', days: range(15, 21) },
    { group: 'Frontend', name: 'HTML/CSS', days: [2, 5, 14, 29, 88] },
    { group: 'Backend', name: 'Python', days: range(31, 35) },
    { group: 'Backend', name: 'FastAPI', days: [...range(36, 40), ...range(46, 54), 57, 62] },
    { group: 'Backend', name: 'REST APIs', days: [12, 19, ...range(36, 40), 47, 48, 58] },
    { group: 'Backend', name: 'PostgreSQL', days: [...range(41, 43), 46, 85] },
    { group: 'Backend', name: 'SQLAlchemy', days: [44, 45, 46] },
    { group: 'Backend', name: 'Authentication', days: [11, 49, 50, 51, 59] },
    { group: 'AI', name: 'OpenAI/Gemini APIs', days: [77, 79, 80, 82] },
    { group: 'AI', name: 'RAG', days: range(71, 78) },
    { group: 'AI', name: 'Embeddings', days: [74, 75] },
    { group: 'AI', name: 'Vector databases', days: [74, 75, 76] },
    { group: 'AI', name: 'RAG evaluation', days: [78] },
    { group: 'AI', name: 'AI agents and tool calling', days: [79, 81] },
    { group: 'Engineering', name: 'Git', days: [30, 60, 65] },
    { group: 'Engineering', name: 'Docker', days: range(61, 64) },
    { group: 'Engineering', name: 'GitHub Actions', days: [66, 67] },
    { group: 'Engineering', name: 'Automated testing', days: [27, 28, 55, 56, ...range(67, 70), 87] },
    { group: 'Engineering', name: 'Cloud deployment', days: range(83, 85) },
    { group: 'Engineering', name: 'Monitoring', days: [82, 86] }
  ];

  const PROJECT = {
    name: 'AI Knowledge Management Platform',
    description: 'Build a full-stack application that allows users to upload documents, search information and ask questions using RAG.',
    tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Vector database', 'OpenAI/Gemini API', 'Docker'],
    milestones: ['Project setup', 'React dashboard', 'Backend architecture', 'Authentication', 'Database design', 'Document upload',
      'Document processing', 'Embeddings', 'Vector retrieval', 'AI chat', 'Source citations', 'Streaming responses',
      'Automated tests', 'Docker setup', 'Deployment', 'Documentation']
  };

  global.TRACKER_DATA = { ROADMAP, SKILLS, PROJECT, LEVELS: ['Beginner', 'Basic', 'Intermediate', 'Advanced'] };
})(window);
