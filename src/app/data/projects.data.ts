export interface ProjectImage {
  src: string;
  alt: string;
}

export interface TechnicalDecision {
  title: string;
  body: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  architecturePoints: string[];
  decisions: TechnicalDecision[];
  currentScope: string;
  nextSteps: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  cover: string;
  coverAlt: string;
  images: ProjectImage[];
  repoUrl?: string;
  featured: boolean;
  caseStudy?: CaseStudy;
}

const gallery = (slug: string, labels: string[]): ProjectImage[] =>
  labels.map((label, index) => ({
    src: `/assets/work/${slug}/${String(index + 1).padStart(2, '0')}.webp`,
    alt: label,
  }));

export const featuredProjects: Project[] = [
  {
    id: 'ebank',
    title: 'EBank MCP Agent Platform',
    category: 'Banking · Applied AI',
    summary:
      'A Spring Cloud banking platform where microservices, Keycloak security, Kafka events and MCP-powered agents turn a credit request into a traceable, assisted workflow.',
    description:
      'An AI-assisted e-banking platform built as a set of Spring Boot microservices, with an Angular client, Keycloak identity, Kafka events and an MCP tool layer that lets an LLM agent answer account questions and open credit requests.',
    technologies: [
      'Java',
      'Spring Boot',
      'Keycloak',
      'Kafka',
      'MCP',
      'Spring AI',
      'Spring Cloud Gateway',
      'Eureka',
      'OpenFeign',
      'Resilience4j',
      'Angular',
      'H2',
    ],
    highlights: [
      'Spring Cloud services with Eureka discovery, a WebFlux gateway and OpenFeign calls with Resilience4j fallback.',
      'MCP tools expose customer, account and credit operations to a Spring AI agent with conversation memory.',
      'Kafka carries credit-request events to an idempotent notification consumer scoped by JWT subject.',
    ],
    cover: '/assets/work/ebank/architecture.webp',
    coverAlt:
      'Architecture diagram of the EBank MCP Agent Platform showing the Angular client, Keycloak, Spring Cloud Gateway, Eureka, customer, e-bank, credit, notification and bot services connected through MCP and Kafka.',
    images: [
      {
        src: '/assets/work/ebank/architecture.webp',
        alt: 'EBank MCP Agent Platform system architecture, including users and clients, business and discovery services, MCP tool layer, AI agent, Kafka eventing and persistence.',
      },
    ],
    repoUrl: 'https://github.com/OMAIMA-ASSIF/ebank-mcp-agent-platform',
    featured: true,
    caseStudy: {
      problem:
        'A banking demo rarely gets past a single service and a mocked balance. The real engineering problem is coordination: customer and account data live in separate services, a credit request must be role-protected and traceable, and a conversational assistant should act on domain data without bypassing ownership rules.',
      solution:
        'I split the platform into focused Spring Boot services behind Eureka discovery and a Spring Cloud Gateway. Keycloak provides OIDC/PKCE login for Angular and service credentials for the bot. Domain operations are exposed through MCP so a Spring AI agent, backed by a Groq-hosted model, can call explicit tools instead of reaching into databases. Credit requests cross service boundaries as Kafka events, and notifications are kept idempotent per user.',
      architecturePoints: [
        'Angular SPA authenticates with Keycloak using OIDC + PKCE, then reaches protected services through Spring Cloud Gateway and Eureka-backed discovery.',
        'customer-service (:8056) and ebank-service (:8057) each own an H2 store. ebank-service reads customers through OpenFeign with a Resilience4j circuit breaker and fallback.',
        'credit-service (:8059) enforces roles and exposes both REST and MCP Streamable HTTP endpoints; credit decisions are published to Kafka only after the database commit.',
        'ebank-bot (:8058) runs a Spring AI agent with conversation memory, MCP tool calls and REST endpoints for blocking /chat and streaming /chatStream.',
        'Kafka topic credit-request-events carries CREATED and DECIDED events keyed by credit reference; notification-service (:8060) consumes DECIDED, deduplicates by eventId and scopes reads to the JWT subject.',
      ],
      decisions: [
        {
          title: 'Tool calling instead of prompt-stuffing',
          body: 'Banking operations are exposed as MCP tools, so the agent asks for a customer, lists accounts or creates a credit request through explicit, inspectable calls rather than free-form database access.',
        },
        {
          title: 'Clear service boundaries, pragmatic call paths',
          body: 'Customer and account services keep their own in-memory H2 databases. Cross-domain reads go through Eureka-discovered OpenFeign with a circuit breaker and fallback, keeping the failure mode deliberate.',
        },
        {
          title: 'Events after commit, processed idempotently',
          body: 'credit-service publishes events after the transaction commits, keyed by credit reference. notification-service stores unique eventIds so a redelivered message does not create a duplicate notification.',
        },
        {
          title: 'Identity chosen for each audience',
          body: 'The Angular client uses OIDC Authorization Code + PKCE, while the bot authenticates as a Keycloak service-account client. Credit and notification endpoints validate JWTs and derive ownership from the token subject.',
        },
        {
          title: 'One agent core, multiple channels',
          body: 'Telegram long polling and a Discord JDA adapter reuse the same agent service as the REST chat endpoints, so channel handling stays separate from banking tools and conversation memory.',
        },
      ],
      currentScope:
        'This is an engineering project, not a production banking system. Customer and account REST/MCP endpoints are not yet OAuth resource servers, and the gateway currently configures routes for credit-service and notification-service; client calls to /EBANK-SERVICE/** and /EBANK-BOT/** are documented as the next routing step.',
      nextSteps: [
        'Complete gateway routing for every client-facing service and make each service an OAuth2 resource server.',
        'Replace in-memory H2 stores with persistent databases and cover the event flow with Testcontainers integration tests.',
        'Add metrics and distributed tracing around gateway routes, Kafka consumers and agent tool calls.',
      ],
    },
  },
  {
    id: 'patient-management',
    title: 'Patient Management System',
    category: 'Healthcare · Distributed systems',
    summary:
      'A secure patient platform built across Spring Boot services: a JWT-protected gateway, REST patient records, gRPC billing calls and Kafka events feeding downstream consumers.',
    description:
      'A microservices system where an API gateway protects patient routes, a patient service handles REST CRUD and publishes Protobuf events to Kafka, and a billing service is called synchronously over gRPC.',
    technologies: [
      'Java',
      'Spring Boot',
      'Kafka',
      'gRPC',
      'JWT',
      'Spring Cloud Gateway',
      'Protobuf',
      'Docker',
      'REST',
      'WebFlux',
    ],
    highlights: [
      'Custom WebFlux gateway filter validates JWTs before requests reach the patient service.',
      'Patient creation combines REST persistence, a typed gRPC billing call and a Protobuf Kafka event.',
      'Analytics consumer processes patient events independently, keeping read-side work off the request path.',
    ],
    cover: '/assets/work/patient-management/architecture.webp',
    coverAlt:
      'Microservices architecture overview for the Patient Management System, showing the API gateway, auth service, patient service, billing service, analytics service, notification service and Kafka topic with REST, gRPC and Kafka message flows.',
    images: [
      {
        src: '/assets/work/patient-management/architecture.webp',
        alt: 'Patient Management System complete microservices architecture with client, API gateway, auth, patient, billing, analytics, notification and Kafka components.',
      },
    ],
    repoUrl: 'https://github.com/OMAIMA-ASSIF/Patient-Management-System',
    featured: true,
    caseStudy: {
      problem:
        'Patient records are rarely isolated. Creating a patient also has to provision a billing account and notify downstream systems, without turning one REST request into a fragile chain of blocking dependencies or leaving protected data open at the edge.',
      solution:
        'I built a Spring Boot microservices system with an API Gateway as the single entry point. Auth Service issues and verifies JWTs, and a custom gateway filter validates tokens on protected routes. Patient Service owns REST CRUD, validation and explicit error handling, creates a billing account synchronously over gRPC, then publishes a Protobuf PatientEvent to Kafka. An Analytics Service consumes the stream in its own consumer group, and each service ships with a Dockerfile.',
      architecturePoints: [
        'Client calls land on API Gateway (:4004). /auth/** routes to auth-service (:4005), while /api/patients/** passes through the JwtValidation gateway filter before reaching patient-service (:4000).',
        'Auth Service signs HMAC JWTs with the user email as subject and a role claim; the gateway delegates token validation to it through a WebClient-backed filter.',
        'Patient Service exposes validated REST CRUD, maps entities to DTOs, and models duplicate-email and not-found cases as explicit exceptions.',
        'On patient creation, Patient Service calls Billing Service (:4001, gRPC :9001) with a generated Protobuf blocking stub before emitting its event.',
        'Patient Service publishes a Protobuf-encoded PATIENT_CREATED event to Kafka topic patient; analytics-service consumes it with its own group id and parses it with the shared generated schema.',
      ],
      decisions: [
        {
          title: 'Two protocols, each with a job',
          body: 'REST keeps the public patient API simple for clients. gRPC handles the internal billing call through a typed Protobuf contract, and Kafka carries events to consumers that should not block patient creation.',
        },
        {
          title: 'Validation at the edge',
          body: 'A custom JwtValidationGatewayFilterFactory centralises token checks in the gateway, while auth-service owns token creation and verification. Unauthenticated traffic fails fast before reaching the domain service.',
        },
        {
          title: 'A shared Protobuf event contract',
          body: 'Patient events are generated from patient_event.proto and serialized as bytes, giving producer and consumer a typed schema rather than loosely shaped JSON.',
        },
        {
          title: 'Explicit domain failure modes',
          body: 'Duplicate emails and missing patients are modelled as dedicated exceptions, and Bean Validation annotations guard request DTOs at the boundary.',
        },
        {
          title: 'Consumer isolation through Kafka',
          body: 'Analytics runs as an independent consumer group, so read-side work can grow without adding latency to patient creation.',
        },
      ],
      currentScope:
        'Analytics consumption is implemented in the repository, while the notification consumer appears in the architecture diagram. Billing Service currently returns a stub billing account, and the integration test suite exercises authenticated access through the gateway.',
      nextSteps: [
        'Implement the notification-service consumer shown in the architecture and persist billing accounts in a real datastore.',
        'Package the full stack with Docker Compose and add Testcontainers coverage for auth, Kafka and gRPC flows.',
        'Add retry / outbox handling around billing calls and Kafka publishing so partial failures can be recovered safely.',
      ],
    },
  },
  {
    id: 'rihla',
    title: 'Rihla — AI Tour Guide for Morocco',
    category: 'Travel tech · Applied AI · Team project',
    summary:
      "A five-person team's AI tour guide for Morocco: real-time multilingual voice, photo-based landmark recognition with abstention, sourced RAG answers and a deterministic itinerary planner across six cities.",
    description:
      'Rihla (رحلة) combines real-time voice dialogue in French, English and Arabic, photo-based monument recognition, a sourced cultural corpus with RAG, a deterministic itinerary planner and an interactive OpenStreetMap interface. Built by a five-person team, with my contribution on the platform track (M5): auth and SQLite persistence, Docker and CI, pipeline integration, tests, latency instrumentation and demo delivery.',
    technologies: [
      'Python',
      'FastAPI',
      'Pipecat',
      'LangGraph',
      'React Native',
      'Expo',
      'Qdrant',
      'CLIP',
      'SQLite',
      'Docker',
      'Groq',
      'Cartesia',
      'Nginx',
    ],
    highlights: [
      'Real-time voice pipeline over WebRTC (Pipecat, Cartesia, LangGraph) in French, English and Arabic.',
      'CLIP landmark recognition with abstention and sourced RAG answers behind a 0.869 refusal threshold.',
      'My M5 scope: JWT auth and SQLite, Docker Compose, GitHub Actions CI, 295 fast backend tests and demo kit.',
    ],
    cover: '/assets/work/rihla/architecture.webp',
    coverAlt:
      'Rihla architecture diagram showing the Expo / React Native Web frontend, FastAPI backend with a Pipecat voice pipeline, vision, RAG knowledge and itinerary planner modules, Qdrant and SQLite storage, and Groq, Cartesia, Tavus, Serper and Google Maps integrations.',
    images: [
      {
        src: '/assets/work/rihla/architecture.webp',
        alt: 'Rihla complete system architecture across user clients, FastAPI backend, data layer and external AI and API services.',
      },
      {
        src: '/assets/work/rihla/01.webp',
        alt: 'Rihla login screen with the app logo, secure sign-in form and Explorer, AI Guide and Photos shortcuts.',
      },
      {
        src: '/assets/work/rihla/02.webp',
        alt: 'Rihla account creation screen with sign-up form and cards for intelligent planning, immersive navigation and shared memories.',
      },
      {
        src: '/assets/work/rihla/03.webp',
        alt: 'Rihla guide home with the 3D guide avatar, voice chat panel and language selector.',
      },
      {
        src: '/assets/work/rihla/04.webp',
        alt: 'Rihla guide home showing a Marrakech map route with numbered stops and an eight-step itinerary preview.',
      },
      {
        src: '/assets/work/rihla/05.webp',
        alt: 'Rihla explorer with a travel preferences dialog for destinations, days, interests, pace, transport and accessibility.',
      },
      {
        src: '/assets/work/rihla/06.webp',
        alt: 'Rihla explorer map showing a Marrakech day itinerary with timed stops and a side panel listing the route.',
      },
      {
        src: '/assets/work/rihla/07.webp',
        alt: 'Rihla saved itineraries screen with a save form for the current itinerary and previously saved trips.',
      },
      {
        src: '/assets/work/rihla/08.webp',
        alt: 'Rihla profile screen showing account details, trip statistics and support options.',
      },
    ],
    repoUrl: 'https://github.com/OMAIMA-ASSIF/ai-smart-city-guide-avatar',
    featured: true,
    caseStudy: {
      problem:
        'A travel guide has to work across three languages and three input modes — voice, photo and text — while staying honest about what it does not know. For Morocco, that means recognizing monuments without inventing them, answering cultural questions from citable sources, and turning visitor preferences into an itinerary that respects time and distance constraints.',
      solution:
        'Rihla is a five-person project built across vision (M1), knowledge and multilingual RAG (M2), itinerary planning (M3), interface and avatar (M4) and the platform track (M5). A Pipecat WebRTC voice pipeline (Silero VAD, Cartesia STT/TTS, LangGraph agent, Groq LLM) drives the conversation, while CLIP-based recognition, sourced RAG and a deterministic planner sit behind it. I owned M5: platform foundations, REST contracts, JWT authentication and SQLite persistence, Docker Compose deployment, GitHub Actions CI, E2E tests, latency instrumentation, security hardening, the demo kit and Rihla branding.',
      architecturePoints: [
        'The Expo Router / React Native Web client (served by Nginx on :8080) covers login, guide home with subtitles and an optional video / 3D avatar, a Leaflet / OpenStreetMap explorer, saved itineraries and profile, with French, English and Arabic (RTL) interfaces.',
        'The FastAPI backend (:3001, Python 3.12) exposes M1–M3 REST endpoints for landmark identification, knowledge search with sources, itineraries, POIs and routes, alongside M5 endpoints for auth, profile and saved itineraries, plus POST /offer for the WebRTC SDP exchange.',
        'The Pipecat pipeline carries audio over WebRTC: Silero VAD, Cartesia STT, a LangGraph agent with tools (search_knowledge, plan_itinerary, find_places, web search, geocoding), Cartesia TTS, image reassembly per session and an itinerary narrator emitting step_focus / step_done events.',
        'Qdrant (:6333) stores landmark embeddings for 37 places / 148 reference photos and 110 sourced documents chunked into 2,635 passages with multilingual-e5-small. CLIP ViT-B/32 returns recognized, uncertain or unknown, and RAG passes only passages above a 0.869 threshold. The planner uses 60 POIs across 6 cities with Haversine and intercity matrices.',
        'SQLite holds users, itineraries, favorites, session logs and LangGraph checkpoints. Docker Compose runs Qdrant, the Python 3.12 backend and the nginx frontend with healthchecks; GitHub Actions runs ruff, pytest, eslint / typecheck and Docker build; 295 fast backend tests and ruff pass on the final branch.',
      ],
      decisions: [
        {
          title: 'Abstain before inventing',
          body: 'Landmark recognition returns recognized, uncertain or unknown from CLIP ViT-B/32 thresholds, and RAG refuses when the best passage is below 0.869. In the team evaluations that produced 0% false recognitions for out-of-catalogue photos and refusal on 9 of 10 trap questions.',
        },
        {
          title: 'A deterministic planner, not an LLM guess',
          body: 'Itineraries are solved under explicit hard constraints over 60 POIs in 6 cities. Across 10 evaluation scenarios the solver returned 43 visits with zero hard-constraint violations and 783 minutes of travel, versus 937 for alphabetical ordering (−16.4%) and 925 for an LLM (−15.3%).',
        },
        {
          title: 'Typed contracts between voice, map and UI',
          body: 'I froze WebRTC data-channel message contracts (messages.py / messages.ts) and fixtures so landmarks, sources, itineraries, subtitle events and step_focus / step_done signals stay in sync between the pipeline, the Leaflet map and the avatar.',
        },
        {
          title: 'Replace mocked auth with a real platform path',
          body: 'The original prototype used mock auth and fake profile statistics. M5 added SQLAlchemy / SQLite models, bcrypt-hashed passwords, JWT access and refresh tokens, restricted CORS, upload validation, rate limiting and a persistent SQLite LangGraph checkpointer.',
        },
        {
          title: 'Reproducible deployment and quality gates',
          body: 'A single Docker Compose stack starts Qdrant, a non-root Python 3.12 backend whose entrypoint builds missing indexes, and the nginx frontend. CI runs ruff, pytest, frontend typecheck / eslint and Docker build, backed by 295 fast backend tests and a GO / NO-GO demo check script.',
        },
      ],
      currentScope:
        'Rihla is a team project built for a working demo rather than production scale: SQLite and a single backend process would need to change for multi-instance load, and the published latency numbers come from simulated timestamps that validate the instrumentation, not live provider timings. The Tavus video avatar is optional; disabling it falls back to audio with the local 3D avatar.',
      nextSteps: [
        'Move off SQLite and the single backend process to managed persistence and horizontal scaling for production traffic.',
        'Extend automated coverage to full end-to-end WebRTC voice sessions and validate Arabic prompts and speech with native speakers.',
        'Broaden evaluation sets beyond the current 50-question RAG set and small landmark catalogue, and collect live provider latency metrics.',
      ],
    },
  },
];

export const otherProjects: Project[] = [
  {
    id: 'finpulse',
    title: 'FinPulse',
    category: 'Fintech · Applied AI',
    summary:
      'AI-powered investment intelligence that reads financial reports, news and market data to surface company performance, risk signals and narrative consistency.',
    description:
      'An AI-powered investment intelligence platform that analyzes financial reports, news and market data to evaluate company performance and credibility. It generates investment insights, validates strategies, tracks a Negative Consistency Index (NCI) and keeps users informed with real-time alerts, sentiment tracking and watchlists.',
    technologies: ['Spring Boot', 'Python', 'Redis', 'Docker', 'PostgreSQL/pgvector', 'Angular', 'Mistral', 'RAG', 'Deep Learning'],
    highlights: ['Financial report, news and market-data analysis', 'Negative Consistency Index and sentiment tracking', 'Real-time alerts and watchlists'],
    cover: '/assets/work/finpulse/01.webp',
    coverAlt: 'FinPulse investment intelligence web application interface',
    images: gallery('finpulse', [
      'FinPulse web application — dashboard screenshot',
      'FinPulse web application — analysis screen',
      'FinPulse web application — company insights view',
      'FinPulse web application — research view',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/FinPulse',
    featured: false,
  },
  {
    id: 'enerassist',
    title: 'Enerassist',
    category: 'Industrial AI · RAG',
    summary:
      'An industrial troubleshooting assistant that answers from technical documentation through RAG and can turn a diagnosis into a Jira ticket.',
    description:
      'An industrial troubleshooting chatbot built on a RAG architecture. It provides technical solutions grounded in documentation and automatically generates Jira tickets for follow-up.',
    technologies: ['Qdrant', 'RAG', 'LangChain', 'FastAPI', 'Mistral AI', 'React', 'MCP Server', 'MongoDB', 'Express.js'],
    highlights: ['Documentation-grounded troubleshooting answers', 'RAG pipeline over Qdrant vector search', 'Automatic Jira ticket creation'],
    cover: '/assets/work/enerassist/01.webp',
    coverAlt: 'Enerassist industrial troubleshooting assistant interface',
    images: gallery('enerassist', [
      'Enerassist chat interface screenshot',
      'Enerassist troubleshooting flow screenshot',
      'Enerassist assistant view screenshot',
      'Enerassist application screen',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/Enerassist',
    featured: false,
  },
  {
    id: 'kritw9rit',
    title: 'KritW9rit',
    category: 'Education · Full-stack product',
    summary:
      'A Moroccan student platform built from scratch with real-time messaging, authentication and dedicated spaces for students, owners and admins.',
    description:
      'End-to-end development of a Moroccan student platform built from scratch. I selected the stack, designed the architecture and implemented core features including instant messaging, authentication and role-based experiences for students, owners and administrators.',
    technologies: ['Node.js', 'Express', 'Angular', 'MongoDB', 'JWT', 'Socket.IO'],
    highlights: ['Founding engineering role from stack selection to delivery', 'Real-time messaging and authentication', 'Owner, student and admin experiences'],
    cover: '/assets/work/kritw9rit/01.webp',
    coverAlt: 'KritW9rit student platform interface',
    images: gallery('kritw9rit', [
      'KritW9rit landing interface screenshot',
      'KritW9rit platform screen',
      'KritW9rit admin interface screenshot',
      'KritW9rit student interface screenshot',
      'KritW9rit owner interface screenshot',
    ]),
    featured: false,
  },
  {
    id: 'astromatch',
    title: 'AstroMatch',
    category: 'Space tech · NASA Space Apps',
    summary:
      'A NASA Space Apps Challenge project exploring Earth locations that are analogous to permanent Moon and Mars base sites.',
    description:
      'Built during the NASA Space Apps Challenge, AstroMatch identifies Earth locations that analog the permanent Moon base locations and Mars. The project was developed as part of a team effort during the 2026 challenge.',
    technologies: ['React.js', 'Python', 'Machine Learning'],
    highlights: ['Built for the NASA Space Apps Challenge', 'Earth-analog analysis for Moon and Mars sites', 'Team project with React and Python'],
    cover: '/assets/work/astromatch/01.webp',
    coverAlt: 'AstroMatch web application interface',
    images: gallery('astromatch', [
      'AstroMatch web application screenshot',
      'AstroMatch application screen',
      'AstroMatch analysis interface screenshot',
      'AstroMatch results view screenshot',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/ASTROMATCH',
    featured: false,
  },
  {
    id: 'smartglow',
    title: 'SmartGlow',
    category: 'Beauty tech · Generative AI',
    summary:
      'An AI skincare ecosystem combining selfie-based skin diagnostics, environmental context and product compatibility with voice and WhatsApp coaching.',
    description:
      'An intelligent skincare ecosystem that uses generative AI to provide personalized beauty routines. It combines selfie-based skin diagnostics with real-time environmental data such as pollution and UV levels, checks product-ingredient compatibility and delivers coaching through voice and WhatsApp.',
    technologies: ['Next.js', 'Gemini', 'ElevenLabs', 'Prompt Engineering', 'MongoDB', 'Supabase'],
    highlights: ['Selfie-based skin diagnostics', 'Environmental signals like pollution and UV', 'Voice coaching and WhatsApp integration'],
    cover: '/assets/work/smartglow/01.webp',
    coverAlt: 'SmartGlow AI skincare application interface',
    images: gallery('smartglow', [
      'SmartGlow application landing screen',
      'SmartGlow application interface screenshot',
      'SmartGlow skincare analysis screen',
      'SmartGlow routine view screenshot',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/SmartGlow',
    featured: false,
  },
  {
    id: 'thermosim',
    title: 'ThermoSim',
    category: 'Simulation · Machine learning',
    summary:
      'A web-based dynamic thermal simulation platform with machine learning and computer vision components, built during an engineering internship.',
    description:
      'A web-based dynamic thermal simulation platform combining a next-generation interface with machine learning, computer vision and asynchronous processing for simulation workflows.',
    technologies: ['Next.js', 'Express.js', 'FastAPI', 'MongoDB', 'Machine Learning', 'Computer Vision', 'React', 'Tailwind CSS', 'Celery', 'Redis'],
    highlights: ['Dynamic thermal simulation workflows', 'Machine learning and computer vision features', 'Built during the EMSI-LPRI internship'],
    cover: '/assets/work/thermosim/01.webp',
    coverAlt: 'ThermoSim thermal simulation platform interface',
    images: gallery('thermosim', [
      'ThermoSim simulation platform screenshot',
      'ThermoSim dashboard interface screenshot',
      'ThermoSim application view',
      'ThermoSim simulation results screen',
    ]),
    featured: false,
  },
  {
    id: 'client-portal',
    title: 'Client Portal',
    category: 'Enterprise · Dynamics 365',
    summary:
      'A client portal for SUEZ Morocco giving clients autonomous access to Dynamics 365 ERP data through a secure middleware API.',
    description:
      'An enterprise portal built during my time at SUEZ Morocco. It bridges clients and Dynamics 365 ERP data through a secure middleware API, replacing manual request handling with autonomous access.',
    technologies: ['Dynamics 365', 'PostgreSQL', 'React.js', 'Node.js', 'OData', 'Tailwind CSS'],
    highlights: ['Secure middleware in front of Dynamics 365', 'Client-facing portal and admin tools', 'Built during a full-stack internship at SUEZ Morocco'],
    cover: '/assets/work/client-portal/01.webp',
    coverAlt: 'SUEZ Morocco client portal interface',
    images: gallery('client-portal', [
      'Client portal interface screenshot',
      'Client portal application screen',
      'Client portal admin interface screenshot',
      'Client portal view screenshot',
    ]),
    featured: false,
  },
  {
    id: 'medisafe',
    title: 'MediSafe',
    category: 'Healthcare · Android',
    summary:
      'An Android medication companion for reminders, dosage tracking and easy access to a structured medication database.',
    description:
      'A mobile application designed to help users manage their medications effectively. It provides medication reminders and notifications, dosage tracking and a medication database so users can keep track of prescriptions.',
    technologies: ['Java', 'XML', 'Firebase', 'SQLite'],
    highlights: ['Medication reminders and notifications', 'Dosage tracking', 'SQLite persistence with Firebase integration'],
    cover: '/assets/work/medisafe/01.webp',
    coverAlt: 'MediSafe Android application screens',
    images: gallery('medisafe', [
      'MediSafe Android application screenshot',
      'MediSafe medication tracking screenshot',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/MediSafe',
    featured: false,
  },
  {
    id: 'benevolhub',
    title: 'BenevolHub',
    category: 'Social impact · Web platform',
    summary:
      'A volunteer management portal with real-time notifications, social engagement features and an admin moderation suite.',
    description:
      'A centralized volunteer management portal that connects volunteers with opportunities. It includes real-time notifications, social engagement systems and an admin moderation suite.',
    technologies: ['PHP', 'JavaScript', 'AJAX', 'MySQL', 'Tailwind CSS'],
    highlights: ['Volunteer and opportunity management', 'Real-time notifications and social features', 'Admin moderation suite'],
    cover: '/assets/work/benevolhub/01.webp',
    coverAlt: 'BenevolHub volunteer management platform interface',
    images: gallery('benevolhub', [
      'BenevolHub web application landing page',
      'BenevolHub dashboard screenshot',
      'BenevolHub engagement interface screenshot',
      'BenevolHub application screen',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/BenevolHub--Web-app',
    featured: false,
  },
  {
    id: 'hotel-predict-ai',
    title: 'Hotel Predict AI',
    category: 'Data science · Prediction',
    summary:
      'A machine learning application that predicts hotel booking cancellations to help management plan occupancy.',
    description:
      'A machine learning application predicting booking cancellations to help hotel management understand risk and optimize occupancy. Built with Python and scikit-learn and served through Flask.',
    technologies: ['Python', 'Scikit-learn', 'Flask', 'Machine Learning'],
    highlights: ['Booking cancellation prediction', 'End-to-end model to Flask app', 'Decision support for occupancy planning'],
    cover: '/assets/work/hotel-predict-ai/01.webp',
    coverAlt: 'Hotel Predict AI web application interface',
    images: gallery('hotel-predict-ai', [
      'Hotel Predict AI application screenshot',
      'Hotel Predict AI prediction screen',
    ]),
    repoUrl: 'https://github.com/OMAIMA-ASSIF/Predicting-hotel-booking',
    featured: false,
  },
];
