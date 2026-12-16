/**
 * Centralized Portfolio Data
 * Single source of truth for homepage sections and engineering case studies.
 */
window.PORTFOLIO_DATA = {
    profile: {
        name: "Sagar Pawar",
        positioning: "Full-Stack Mobile & Web Developer",
        supportingIdentity: "Mobile Engineering · Web Development · Backend Systems · Cloud Deployment · AI-Assisted Engineering",
        headline: "Building applications from idea to production.",
        intro: [
            "I'm Sagar Pawar, a software developer with nearly two years of industry experience building mobile and web applications. I work across frontend development, backend systems, databases and cloud deployment, with a focus on application performance, reliability and real-world problem-solving.",
            "I leverage AI-assisted development to improve productivity while maintaining a strong focus on engineering fundamentals, code quality and understanding the systems I build."
        ],
        resumeUrl: "./assets/resume/Sagar_Pawar_Resume.pdf",
        resumeFileName: "Sagar_Pawar_Resume.pdf",
        githubUrl: "https://github.com/SPpawar027",
        linkedinUrl: "https://www.linkedin.com/in/sagar-pawar-844781250/",
        email: "pawarsagar27000@gmail.com",
        phone: "+91 9171478439",
        phoneHref: "tel:+919171478439",
        whatsappUrl: "https://wa.me/9171478439"
    },

    // Toggle availability banner cleanly from one place
    availability: {
        enabled: true,
        status: "Open to Full-Stack Mobile & Web Engineering Roles",
        detail: "Available for full-time opportunities and impactful product teams"
    },

    experience: [
        {
            role: "React Native Developer",
            company: "Ideal It Techno Pvt Ltd",
            location: "Indore, MP",
            startDate: "2025-03-01",
            endDate: null, // null = Present
            displayRange: "March 2025 – Present",
            highlights: [
                "Cross-platform mobile application development for Android and iOS using React Native, Expo, and TypeScript.",
                "React and Next.js web development for administrative dashboards, workflows, and customer-facing interfaces.",
                "Backend and REST API contributions including business logic, authentication, and data management.",
                "Application performance improvements through list virtualization, memoization, caching, and controlled re-renders.",
                "Production debugging and root-cause troubleshooting across mobile builds and API integrations.",
                "Android and iOS application releases via Google Play Console, App Store Connect, and TestFlight.",
                "Cloud integrations including Firebase Cloud Messaging, deep linking, and AWS S3 media workflows.",
                "Collaboration with cross-functional product, design, backend, and QA teams to ship reliable releases."
            ]
        }
    ],

    capabilities: [
        {
            id: "mobile",
            title: "Mobile Engineering",
            icon: "ri-smartphone-line",
            featured: true,
            summary: "End-to-end Android and iOS applications built for responsiveness, offline resilience, and smooth native feel.",
            points: [
                "Cross-platform Android and iOS applications",
                "Native integrations",
                "Deep linking and push notifications",
                "Application lifecycle management",
                "Performance optimization",
                "Production builds and distribution"
            ]
        },
        {
            id: "web",
            title: "Web Engineering",
            icon: "ri-layout-grid-line",
            featured: false,
            summary: "Maintainable web interfaces and internal tools built around clear state boundaries and reusable components.",
            points: [
                "Responsive web applications",
                "Administrative dashboards",
                "Complex forms and workflows",
                "State management",
                "Reusable frontend architecture"
            ]
        },
        {
            id: "backend",
            title: "Backend & Data Systems",
            icon: "ri-database-2-line",
            featured: false,
            summary: "Structured APIs and relational or document data models designed for predictable behavior and clean access control.",
            points: [
                "REST API development",
                "Authentication and authorization",
                "Database design",
                "Search and pagination",
                "Business logic and data management"
            ]
        },
        {
            id: "cloud",
            title: "Cloud & Application Delivery",
            icon: "ri-cloud-line",
            featured: false,
            summary: "Taking applications from local development through containerized environments, cloud storage, and store releases.",
            points: [
                "AWS infrastructure and storage",
                "Docker-based deployment",
                "Environment management",
                "Application releases",
                "Production debugging"
            ]
        }
    ],

    aiEngineering: {
        title: "Engineering in the AI Era",
        statement: "AI accelerates development. Engineering fundamentals make it reliable.",
        workflow: [
            { step: "Problem", note: "Clarify constraints & edge cases" },
            { step: "Design", note: "Define architecture & data flow" },
            { step: "Build", note: "AI-assisted implementation" },
            { step: "Review", note: "Inspect logic, security & types" },
            { step: "Validate", note: "Test behavior & performance" },
            { step: "Deploy", note: "Ship & monitor in production" }
        ],
        principles: [
            "Understanding requirements before generating solutions",
            "Breaking complex problems into manageable components",
            "Making architectural decisions",
            "Reviewing and understanding AI-generated code",
            "Debugging beyond AI-generated suggestions",
            "Evaluating performance and security implications",
            "Refactoring for readability and maintainability",
            "Validating functionality before production deployment"
        ],
        tools: ["Antigravity", "Cursor", "Windsurf"]
    },

    toolkit: [
        {
            category: "Mobile Development",
            icon: "ri-smartphone-line",
            items: [
                { name: "React Native CLI", level: "core" },
                { name: "Expo", level: "core" },
                { name: "TypeScript", level: "core" },
                { name: "React Navigation", level: "core" },
                { name: "Redux Toolkit", level: "core" },
                { name: "Zustand", level: "core" },
                { name: "TanStack Query", level: "core" },
                { name: "Firebase Cloud Messaging", level: "core" },
                { name: "Native integrations", level: "hands-on" }
            ]
        },
        {
            category: "Web Development",
            icon: "ri-window-line",
            items: [
                { name: "React.js", level: "core" },
                { name: "Next.js", level: "core" },
                { name: "JavaScript", level: "core" },
                { name: "TypeScript", level: "core" },
                { name: "Tailwind CSS", level: "core" },
                { name: "HTML & CSS", level: "core" }
            ]
        },
        {
            category: "Backend & Databases",
            icon: "ri-server-line",
            items: [
                { name: "Node.js", level: "core" },
                { name: "Express.js", level: "core" },
                { name: "PostgreSQL", level: "hands-on" },
                { name: "MongoDB", level: "core" },
                { name: "Sequelize", level: "hands-on" },
                { name: "REST APIs", level: "core" },
                { name: "JWT Authentication", level: "core" },
                { name: "Role-Based Access Control", level: "hands-on" }
            ]
        },
        {
            category: "Cloud & Developer Tools",
            icon: "ri-cloud-line",
            items: [
                { name: "AWS EC2", level: "hands-on" },
                { name: "AWS S3", level: "hands-on" },
                { name: "AWS IAM", level: "hands-on" },
                { name: "Docker", level: "hands-on" },
                { name: "Git", level: "core" },
                { name: "GitHub", level: "core" },
                { name: "Vercel", level: "core" },
                { name: "Google Play Console", level: "core" },
                { name: "App Store Connect", level: "core" },
                { name: "TestFlight", level: "core" }
            ]
        },
        {
            category: "Performance & Reliability",
            icon: "ri-speed-up-line",
            items: [
                { name: "List virtualization", level: "core" },
                { name: "Pagination", level: "core" },
                { name: "Render optimization", level: "core" },
                { name: "Caching strategies", level: "core" },
                { name: "Application startup performance", level: "hands-on" },
                { name: "Application size optimization", level: "hands-on" },
                { name: "Debugging", level: "core" },
                { name: "Production troubleshooting", level: "core" }
            ]
        }
    ],

    professionalProjects: [
        {
            id: "visualible",
            name: "Visualible — MeBook",
            category: "Digital Reading Platform",
            platforms: ["Mobile", "Web Admin"],
            summary: "Digital reading platform with reader feedback workflows, book gifting, and administrative tooling for managing content, customers, and orders.",
            role: "Full-Stack & Mobile Contributor",
            contributions: [
                "Reader feedback and review management systems",
                "Conditional survey and evaluation workflows",
                "Administrative dashboards and configurations",
                "Book gifting and access management features",
                "Customer and order management",
                "API integration and development",
                "Mobile application improvements",
                "Production debugging and release support"
            ],
            focusAreas: "Complex business workflows, frontend architecture, API integration and administrative systems.",
            tech: ["React Native", "React.js", "TypeScript", "REST APIs", "State Management"],
            image: null,
            mockupType: "dashboard",
            links: []
        },
        {
            id: "kickscore",
            name: "KickScore",
            category: "Live Sports Platform",
            platforms: ["Android", "iOS"],
            summary: "Live sports companion application delivering real-time match scores, lineups, notifications, and personalized team updates.",
            role: "React Native Mobile Developer",
            contributions: [
                "Real-time sports data handling",
                "Optimized fixture lists using pagination and virtualization",
                "Duplicate live update prevention",
                "Push notification integration",
                "Deep linking",
                "Application lifecycle management",
                "Production application deployment"
            ],
            focusAreas: "Real-time data, mobile performance, state management and reliable user experience.",
            tech: ["React Native", "Expo", "TypeScript", "Firebase"],
            image: "./images/kickscore.png",
            demoImage: "./images/kickscore_demo.gif",
            mockupType: "mobile",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.app.kickscore&hl=en_IN", icon: "ri-google-play-line" },
                { label: "App Store", url: "https://apps.apple.com/us/app/livescore-by-kickscore/id6754694311", icon: "ri-apple-line" }
            ]
        },
        {
            id: "veels",
            name: "Veels",
            category: "OTT Entertainment Platform",
            platforms: ["Web Admin", "Mobile"],
            summary: "OTT entertainment platform combining a mobile streaming experience with an administrative interface for managing media assets and banners.",
            role: "Frontend & Mobile Developer",
            contributions: [
                "Content management dashboard",
                "Media upload workflows",
                "AWS S3 integration using presigned uploads",
                "Banner and poster management",
                "Responsive administration interfaces",
                "Media validation and content management workflows"
            ],
            focusAreas: "Cloud storage, media management and administrative frontend development.",
            tech: ["React Native", "React.js", "AWS S3", "Firebase", "Node.js"],
            image: "./images/veels.png",
            demoImage: "./images/veels_demo.gif",
            mockupType: "mobile",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.veelsappstreaming&hl=en", icon: "ri-google-play-line" },
                { label: "App Store", url: "https://apps.apple.com/jp/app/veels/id6484162831?l=en-US", icon: "ri-apple-line" }
            ]
        },
        {
            id: "joyvoy",
            name: "Joyvoy",
            category: "Travel Planning Platform",
            platforms: ["Android", "iOS"],
            summary: "Cross-platform travel planning application supporting itinerary flows, checkout, multi-currency display, and iOS release distribution.",
            role: "Mobile Application Developer",
            contributions: [
                "Payment and checkout workflows",
                "Dynamic currency formatting",
                "Navigation improvements",
                "Application state persistence",
                "Environment configuration",
                "iOS build generation and distribution",
                "User experience and reliability improvements"
            ],
            focusAreas: "Mobile application reliability, payments and production workflows.",
            tech: ["React Native", "TypeScript", "State Persistence", "TestFlight", "App Store Connect"],
            image: null,
            mockupType: "mobile-placeholder",
            links: []
        }
    ],

    independentProjects: [
        {
            id: "findshopeasily",
            name: "FindShopEasily",
            featured: true,
            status: "Active Development · Pre-Launch",
            category: "Location-Based Product Discovery Platform",
            summary: "A location-based product discovery platform connecting customers with nearby retail shops through unified mobile, web, and shop administration apps.",
            highlights: [
                "Location-based discovery",
                "Nearby shop and product search",
                "Database schema design",
                "Search optimization",
                "Customer and shop administration platforms",
                "Authentication and authorization",
                "Shop analytics and event tracking",
                "Cloud storage and deployment",
                "Product development and architectural decisions"
            ],
            tech: ["React Native CLI", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Sequelize", "AWS S3", "AWS EC2", "Docker"],
            links: []
        },
        {
            id: "nk-two-wheelers",
            name: "NK Two Wheelers",
            featured: false,
            status: "Independent Build",
            category: "Automobile Service Management Platform",
            summary: "End-to-end service booking and workshop management system connecting vehicle owners with service slots, staff assignments, and QR-based discounts.",
            highlights: [
                "Service appointment booking",
                "Staff assignment",
                "Slot availability",
                "QR-based discounts",
                "Notifications",
                "Administrative dashboard"
            ],
            tech: ["React Native", "Next.js", "Node.js", "MongoDB"],
            links: []
        },
        {
            id: "focuslock",
            name: "FocusLock",
            featured: false,
            status: "Engineering Experiment",
            category: "Android Productivity & Native Module Exploration",
            summary: "A productivity application exploring native Android capabilities beyond standard JavaScript UI layers, bridging OS-level app blocking with React Native.",
            highlights: [
                "Native module integration",
                "Application blocking functionality",
                "Native and React Native communication",
                "Exploring operating system capabilities"
            ],
            tech: ["React Native", "Android Native Modules", "Java / Kotlin Bridge"],
            links: []
        }
    ],

    architecture: {
        project: "FindShopEasily",
        layers: [
            {
                id: "client",
                label: "Client Layer",
                nodes: [
                    {
                        id: "rn-app",
                        name: "React Native Mobile App",
                        status: "implemented",
                        detail: "Customer-facing iOS & Android app built with React Native CLI for location-based shop discovery, product browsing, and user sessions."
                    },
                    {
                        id: "next-web",
                        name: "Next.js Customer Website",
                        status: "implemented",
                        detail: "SEO-friendly web storefront allowing users to search nearby shops and inspect product availability from desktop or mobile browsers."
                    },
                    {
                        id: "next-admin",
                        name: "Next.js Admin Platforms",
                        status: "implemented",
                        detail: "Dedicated administration interfaces for shop owners and platform operators to manage inventory, media uploads, and shop analytics."
                    }
                ]
            },
            {
                id: "application",
                label: "Application Layer",
                nodes: [
                    {
                        id: "rest-api",
                        name: "Node.js & Express.js REST APIs",
                        status: "implemented",
                        detail: "Modular REST endpoints handling catalog queries, shop management, and structured request validation."
                    },
                    {
                        id: "auth",
                        name: "Authentication & Authorization",
                        status: "implemented",
                        detail: "JWT-based session verification paired with Role-Based Access Control (RBAC) separating customer, shop owner, and admin privileges."
                    },
                    {
                        id: "search",
                        name: "Search & Business Logic",
                        status: "implemented",
                        detail: "Location-aware shop and product filtering with pagination and indexed queries to keep discovery fast."
                    },
                    {
                        id: "analytics",
                        name: "Analytics & Event Tracking",
                        status: "planned",
                        detail: "Shop view, product click, and search demand event pipeline (core schema designed; advanced aggregation dashboards planned)."
                    }
                ]
            },
            {
                id: "data",
                label: "Data & Storage Layer",
                nodes: [
                    {
                        id: "postgres",
                        name: "PostgreSQL + Sequelize",
                        status: "implemented",
                        detail: "Relational store for users, shops, products, categories, and location coordinates with foreign-key integrity."
                    },
                    {
                        id: "s3",
                        name: "AWS S3",
                        status: "implemented",
                        detail: "Object storage for shop banners and product imagery using presigned upload URLs so files bypass the API server."
                    }
                ]
            },
            {
                id: "infra",
                label: "Infrastructure",
                nodes: [
                    {
                        id: "ec2",
                        name: "AWS EC2",
                        status: "implemented",
                        detail: "Compute host running containerized backend services with environment-isolated configuration."
                    },
                    {
                        id: "docker",
                        name: "Docker",
                        status: "implemented",
                        detail: "Containerized runtime ensuring consistent behavior between local development and EC2 deployment."
                    }
                ]
            }
        ],
        decisions: [
            {
                title: "Why PostgreSQL was selected",
                detail: "Shop, product, category, and user relationships are inherently relational. PostgreSQL provides strong schema integrity, indexed filtering, and clean join semantics via Sequelize."
            },
            {
                title: "How product search works",
                detail: "Queries combine location parameters with paginated, indexed text and category filters on the backend rather than loading full catalogs onto the client."
            },
            {
                title: "How presigned uploads work",
                detail: "The API authenticates the request and issues a short-lived AWS S3 presigned URL. The client uploads media directly to S3, reducing Node.js server memory and bandwidth load."
            },
            {
                title: "How access control is managed",
                detail: "JWT tokens carry user identity and role claims verified in Express middleware, enforcing strict boundaries between customer, shop owner, and admin routes."
            },
            {
                title: "How shop analytics are collected",
                detail: "Lightweight interaction events (shop impressions, product views) are structured for non-blocking capture so shop owners can understand local demand."
            },
            {
                title: "How application environments are separated",
                detail: "Configuration, database credentials, and AWS IAM keys are isolated per environment using environment variables and Dockerized service definitions."
            }
        ]
    },

    exploring: [
        {
            name: "React Native New Architecture",
            note: "JSI, TurboModules, and synchronous native interoperability."
        },
        {
            name: "Fabric Renderer",
            note: "Understanding the modern rendering pipeline and layout scheduling."
        },
        {
            name: "Advanced SQL",
            note: "Query planning, composite indexing, and efficient aggregations."
        },
        {
            name: "System Design",
            note: "Service boundaries, caching layers, and fault-tolerant data flows."
        },
        {
            name: "Backend Scalability",
            note: "Rate limiting, connection pooling, and horizontal service scaling."
        }
    ],

    beyond: [
        {
            title: "Building independent products",
            detail: "Turning everyday local problems into working software from scratch."
        },
        {
            title: "Exploring new technologies",
            detail: "Digging into how runtimes, native bridges, and cloud primitives work."
        },
        {
            title: "Volleyball and sports",
            detail: "Staying active on the court and enjoying team-driven competition."
        },
        {
            title: "Learning through experimentation",
            detail: "Prototyping small tools and experiments to test unfamiliar concepts."
        }
    ],

    caseStudies: {
        visualible: {
            title: "Visualible — MeBook",
            subtitle: "Digital Reading Platform · Mobile & Web Admin",
            type: "Professional Work",
            role: "Full-Stack & Mobile Contributor",
            platforms: "Mobile, Web Admin",
            logo: null,
            bannerColor: "linear-gradient(135deg, #101622 0%, #192438 50%, #0b0f17 100%)",
            brandColor: "#60a5fa",
            links: [],
            overview: "Visualible — MeBook is a digital reading platform combining a reader-facing mobile experience with administrative web tooling for managing books, reader evaluations, gifting workflows, and customer orders.",
            myRole: [
                "Built and maintained reader feedback, review management, and conditional survey/evaluation workflows.",
                "Developed administrative dashboard screens and configuration controls for platform operators.",
                "Implemented book gifting, access management, and customer/order management features.",
                "Integrated backend APIs, contributed API endpoints, improved mobile UX, and supported production debugging and releases."
            ],
            challenges: "Conditional evaluation workflows and gifting/access rules introduced branching state across both the reader mobile app and the web admin panel, requiring consistent validation and predictable API contracts.",
            approach: "Structured form and survey flows around explicit state transitions, kept admin configuration views modular, and coordinated API payloads cleanly between the mobile client and administrative dashboards.",
            decisions: [
                "Separated conditional survey step logic from presentation components to make evaluation rules easier to maintain.",
                "Centralized order and access state handling to keep gifting and customer management views consistent with backend responses."
            ],
            highlights: [
                "Conditional survey & reader evaluation workflows",
                "Book gifting and access management",
                "Admin dashboards for customers, orders, and configurations",
                "Cross-platform mobile improvements and release support"
            ],
            architecture: "Client applications (Mobile & Web Admin) communicate with backend REST APIs managing reader profiles, book access entitlements, orders, and conditional survey definitions.",
            outcomes: [
                "Delivered cohesive admin and reader-facing workflows supporting reviews, gifting, and order management.",
                "Improved maintainability of multi-step evaluation forms and reduced friction during production release cycles."
            ],
            learnings: [
                "Designing conditional workflows with clear data contracts upfront prevents edge-case drift between mobile and admin interfaces."
            ],
            techStack: [
                { name: "React Native", desc: "Mobile reader experience and cross-platform UI improvements." },
                { name: "React.js & TypeScript", desc: "Type-safe administrative dashboards and complex configuration forms." },
                { name: "REST APIs", desc: "End-to-end integration and backend endpoint contributions for orders, reviews, and gifting." }
            ],
            screenshots: [],
            video: null
        },

        kickscore: {
            title: "KickScore",
            subtitle: "Live Sports Platform · Android & iOS",
            type: "Professional Work",
            role: "React Native Mobile Developer",
            platforms: "Android, iOS",
            logo: "./images/kickscore.png",
            bannerColor: "linear-gradient(135deg, #071f11 0%, #152d21 50%, #0d1b15 100%)",
            brandColor: "#22c55e",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.app.kickscore&hl=en_IN", icon: "fab fa-google-play" },
                { label: "App Store", url: "https://apps.apple.com/us/app/livescore-by-kickscore/id6754694311", icon: "fab fa-apple" }
            ],
            overview: "KickScore is a live sports companion application for Android and iOS, providing real-time match scores, fixture schedules, lineups, push notifications, and personalized team feeds.",
            myRole: [
                "Handled real-time sports data subscriptions and state updates across live match screens.",
                "Optimized long fixture lists using pagination and list virtualization.",
                "Implemented duplicate live update prevention, Firebase push notifications, and deep linking.",
                "Managed application lifecycle transitions (foreground/background) and supported production store deployments."
            ],
            challenges: "Handling frequent live match updates across large fixture lists without unnecessary component re-renders, scroll jank, or duplicated event data during rapid state transitions.",
            approach: "Combined paginated API fetching with virtualized list rendering, controlled state updates, and deduplication guards keyed by match/event identifiers, alongside clean lifecycle listeners to pause/refresh streams when backgrounded.",
            decisions: [
                "Enforced deduplication at the state update boundary so repeated socket or poll payloads do not trigger redundant UI renders.",
                "Configured deep linking routes alongside FCM push payloads so users land directly on the relevant match screen."
            ],
            highlights: [
                "Virtualized and paginated fixture lists",
                "Duplicate live update prevention",
                "FCM push notifications & deep linking",
                "App lifecycle-aware data synchronization"
            ],
            architecture: "React Native + Expo mobile client (TypeScript) consuming REST endpoints for schedules/stats and live update streams, integrated with Firebase Cloud Messaging for real-time match alerts.",
            outcomes: [
                "More reliable handling of live match data without duplicated entries.",
                "Responsive scrolling and smoother list performance across Android and iOS builds."
            ],
            learnings: [
                "In real-time mobile feeds, controlling when and how state updates propagate is just as important as the rendering optimization itself."
            ],
            techStack: [
                { name: "React Native & Expo", desc: "Cross-platform mobile UI and native build workflow for Android and iOS." },
                { name: "TypeScript", desc: "Typed match, fixture, and notification payloads to prevent runtime regressions." },
                { name: "Firebase (FCM)", desc: "Push notification delivery and deep link routing into live match views." }
            ],
            screenshots: ["./images/kickscore.png", "./images/kickscore_demo.gif"],
            video: "./images/kickscore_demo.gif"
        },

        veels: {
            title: "Veels",
            subtitle: "OTT Entertainment Platform · Web Admin & Mobile",
            type: "Professional Work",
            role: "Frontend & Mobile Developer",
            platforms: "Web Admin, Mobile",
            logo: "./images/veels.png",
            bannerColor: "linear-gradient(135deg, #1b0a2d 0%, #2b1347 50%, #10061d 100%)",
            brandColor: "#a855f7",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.veelsappstreaming&hl=en", icon: "fab fa-google-play" },
                { label: "App Store", url: "https://apps.apple.com/jp/app/veels/id6484162831?l=en-US", icon: "fab fa-apple" }
            ],
            overview: "Veels is an OTT entertainment platform featuring a cross-platform mobile streaming app and a dedicated web administration dashboard for managing catalogs, posters, banners, and media uploads.",
            myRole: [
                "Built responsive content management dashboard interfaces for catalog and banner administration.",
                "Implemented media upload workflows using AWS S3 presigned URLs.",
                "Added client-side media validation for posters, banners, and asset dimensions/formats.",
                "Contributed to mobile app features and cross-platform playback/notification workflows."
            ],
            challenges: "Uploading large media assets and promotional banners through traditional backend proxy routes creates server bottlenecks and slow admin feedback.",
            approach: "Integrated AWS S3 presigned upload workflows so the admin frontend validates media locally and uploads directly to S3, while updating catalog metadata via lightweight API calls.",
            decisions: [
                "Used direct-to-S3 presigned URLs to keep media bytes off the application server.",
                "Enforced pre-upload media validation in the admin UI to catch invalid formats or oversized assets early."
            ],
            highlights: [
                "AWS S3 presigned media upload pipeline",
                "Banner, poster, and catalog management",
                "Responsive web admin UI",
                "Mobile streaming & FCM notifications"
            ],
            architecture: "Web Admin and Mobile clients interact with backend services for authentication and metadata, while heavy media assets flow directly to AWS S3 via short-lived presigned URLs.",
            outcomes: [
                "Streamlined content publishing for administrators with reliable media validation.",
                "Reduced backend load during poster and video asset uploads."
            ],
            learnings: [
                "Validating media constraints on the client before requesting presigned URLs saves both bandwidth and failed upload cleanups."
            ],
            techStack: [
                { name: "React.js & React Native", desc: "Shared component thinking across the web admin dashboard and mobile client." },
                { name: "AWS S3", desc: "Presigned URL upload workflow for banners, posters, and media assets." },
                { name: "Firebase & Node.js", desc: "Authentication, push notifications, and catalog metadata APIs." }
            ],
            screenshots: ["./images/veels.png", "./images/veels_demo.gif"],
            video: "./images/veels_demo.gif"
        },

        joyvoy: {
            title: "Joyvoy",
            subtitle: "Travel Planning Platform · Android & iOS",
            type: "Professional Work",
            role: "Mobile Application Developer",
            platforms: "Android, iOS",
            logo: null,
            bannerColor: "linear-gradient(135deg, #0d1f26 0%, #16333d 50%, #09151a 100%)",
            brandColor: "#38bdf8",
            links: [],
            overview: "Joyvoy is a cross-platform travel planning mobile application supporting trip discovery, booking checkout flows, multi-currency pricing, and persistent user state.",
            myRole: [
                "Implemented and refined payment and checkout workflows.",
                "Built dynamic currency formatting across travel listings and booking summaries.",
                "Improved navigation structure and application state persistence across sessions.",
                "Managed environment configurations and handled iOS build generation and TestFlight distribution."
            ],
            challenges: "Maintaining consistent pricing display across currencies, preserving in-progress booking state across app restarts, and keeping iOS release builds reliable across environments.",
            approach: "Standardized currency formatting helpers, persisted critical booking/session state cleanly, isolated environment configs, and streamlined iOS archive/TestFlight distribution.",
            decisions: [
                "Centralized currency formatting logic so checkout totals and listing cards never diverge.",
                "Separated environment configurations to prevent staging/production endpoint mix-ups during iOS builds."
            ],
            highlights: [
                "Payment and checkout workflow reliability",
                "Dynamic multi-currency formatting",
                "State persistence & navigation polish",
                "iOS build generation & TestFlight distribution"
            ],
            architecture: "Cross-platform React Native client with persistent local state, environment-scoped API configuration, and integrated payment checkout flows.",
            outcomes: [
                "More predictable checkout and currency presentation across travel flows.",
                "Reliable iOS build generation and distribution for testing and release."
            ],
            learnings: [
                "Explicit environment separation and state persistence checks are critical for payment-sensitive mobile flows."
            ],
            techStack: [
                { name: "React Native & TypeScript", desc: "Cross-platform mobile UI, navigation, and checkout screens." },
                { name: "State Persistence", desc: "Preserves user trip context and checkout progress reliably." },
                { name: "iOS Build & TestFlight", desc: "Certificate/profile management, archive generation, and distribution." }
            ],
            screenshots: [],
            video: null
        },

        findshopeasily: {
            title: "FindShopEasily",
            subtitle: "Location-Based Product Discovery Platform · Featured Independent Product",
            type: "Independent Product · Active Development (Pre-Launch)",
            role: "Solo Product Engineer & Architect",
            platforms: "Mobile (iOS/Android), Web, Admin",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1a1025 0%, #28173b 50%, #0f0a17 100%)",
            brandColor: "#956afa",
            links: [],
            overview: "FindShopEasily is an end-to-end location-based product discovery platform connecting customers with nearby retail shops. I designed and built the mobile app, customer website, shop administration platforms, backend REST APIs, database schema, and cloud deployment.",
            myRole: [
                "Architected and built the React Native CLI mobile app, Next.js customer web app, and Next.js admin platforms.",
                "Designed the PostgreSQL relational schema with Sequelize and implemented Node.js/Express REST APIs.",
                "Implemented JWT authentication, role-based access control, location-based shop/product search, and shop analytics tracking.",
                "Configured AWS S3 presigned media uploads and Dockerized deployment on AWS EC2."
            ],
            challenges: "Coordinating three client surfaces (mobile, web, admin) against a single relational backend while keeping nearby product search fast and avoiding server bottlenecks during shop media uploads.",
            approach: "Used PostgreSQL with indexed queries and pagination for search, issued short-lived AWS S3 presigned URLs for direct client-to-bucket image uploads, and containerized the backend with Docker for consistent EC2 deployment.",
            decisions: [
                "Selected PostgreSQL + Sequelize for strong relational integrity between shops, products, categories, and users.",
                "Used AWS S3 presigned uploads so product images never pass through the Express API server.",
                "Enforced JWT + RBAC middleware to cleanly separate customer, shop owner, and platform admin capabilities."
            ],
            highlights: [
                "Location-based nearby shop and product discovery",
                "PostgreSQL schema design & paginated search",
                "Customer & shop administration platforms",
                "AWS S3 presigned uploads & Docker on AWS EC2"
            ],
            architecture: "Client Layer (React Native CLI, Next.js Web, Next.js Admin) → Application Layer (Node.js/Express REST APIs, JWT/RBAC, Search, Analytics) → Data Layer (PostgreSQL, AWS S3) → Infrastructure (Docker on AWS EC2).",
            outcomes: [
                "Core mobile, web, admin, API, and cloud infrastructure implemented end-to-end; currently in pre-launch refinement with advanced analytics dashboards planned."
            ],
            learnings: [
                "Owning the full stack from schema design to Dockerized EC2 deployment clarifies how frontend UX decisions directly shape backend indexing and storage architecture."
            ],
            techStack: [
                { name: "React Native CLI & Next.js", desc: "Mobile app, SEO-ready customer web storefront, and shop admin dashboards." },
                { name: "Node.js & Express.js", desc: "REST API layer handling auth, RBAC, search, and shop event tracking." },
                { name: "PostgreSQL & Sequelize", desc: "Relational data modeling for shops, products, locations, and users." },
                { name: "AWS S3, EC2 & Docker", desc: "Presigned object storage and containerized cloud deployment." }
            ],
            screenshots: [],
            video: null
        },

        "nk-two-wheelers": {
            title: "NK Two Wheelers",
            subtitle: "Automobile Service Management Platform · Independent Build",
            type: "Independent Product",
            role: "Full-Stack Developer",
            platforms: "Mobile, Web Admin",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1f140d 0%, #332013 50%, #120b07 100%)",
            brandColor: "#f59e0b",
            links: [],
            overview: "NK Two Wheelers is an automobile service management platform designed to digitize workshop appointment booking, staff assignment, slot availability, and QR-based customer discounts.",
            myRole: [
                "Built customer-facing mobile booking flows and the Next.js administrative dashboard.",
                "Developed Node.js REST APIs and MongoDB schemas for appointments, service slots, staff assignments, and QR discount validation.",
                "Integrated notification workflows for booking confirmations and service status updates."
            ],
            challenges: "Preventing double-booked service slots while allowing workshop admins to assign staff dynamically and validate one-time QR discounts.",
            approach: "Modeled slot capacity and staff assignments in MongoDB with server-side availability checks before confirming bookings, paired with an admin dashboard for real-time workshop scheduling.",
            decisions: [
                "Validated slot availability and QR discount eligibility on the server to prevent race conditions or duplicate redemptions."
            ],
            highlights: [
                "Service appointment booking & slot availability",
                "Staff assignment & workshop admin dashboard",
                "QR-based discount generation and validation",
                "Customer service status notifications"
            ],
            architecture: "React Native mobile app and Next.js admin dashboard backed by a Node.js REST API and MongoDB database.",
            outcomes: [
                "Delivered a complete end-to-end service booking and workshop management workflow."
            ],
            learnings: [
                "Operational tools succeed when admin slot-management screens are as fast and clear as the customer booking flow."
            ],
            techStack: [
                { name: "React Native & Next.js", desc: "Customer booking mobile app and workshop administration web interface." },
                { name: "Node.js", desc: "REST API for booking validation, staff assignment, and QR discount logic." },
                { name: "MongoDB", desc: "Document storage for service appointments, slots, staff, and discount records." }
            ],
            screenshots: [],
            video: null
        },

        focuslock: {
            title: "FocusLock",
            subtitle: "Android Productivity & Native Module Experiment",
            type: "Engineering Experiment",
            role: "Mobile & Native Bridge Explorer",
            platforms: "Android",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1f0d14 0%, #361321 50%, #12070c 100%)",
            brandColor: "#fd5252",
            links: [],
            overview: "FocusLock is a productivity experiment built to explore Android operating system capabilities beyond standard React Native UI components—specifically implementing app blocking via custom native modules.",
            myRole: [
                "Built a custom React Native native module bridging JavaScript controls to Android OS APIs.",
                "Implemented application blocking logic and bidirectional communication between React Native and native Android code."
            ],
            challenges: "React Native does not expose OS-level foreground app detection or app-blocking controls out of the box, requiring direct native Android integration.",
            approach: "Authored a custom native Android module and exposed clean methods/events over the React Native bridge so the JS layer could configure focus rules and react to native state.",
            decisions: [
                "Kept the native module interface minimal and declarative so the JS UI remains decoupled from Android-specific implementation details."
            ],
            highlights: [
                "Custom Android native module integration",
                "OS-level application blocking exploration",
                "React Native ↔ Native Android bridge communication"
            ],
            architecture: "React Native UI layer communicating with a custom Android Native Module that interacts with Android system services.",
            outcomes: [
                "Validated bidirectional native module communication and deepened understanding of React Native's native boundary."
            ],
            learnings: [
                "Understanding how the native bridge works removes the ceiling on what cross-platform mobile apps can achieve."
            ],
            techStack: [
                { name: "React Native", desc: "Cross-platform UI for managing focus sessions and blocked app lists." },
                { name: "Android Native Modules", desc: "Custom native integration for OS-level app blocking capabilities." }
            ],
            screenshots: [],
            video: null
        },

        // Preserved legacy route for existing shared links
        stationery: {
            title: "Pawar Stationery",
            subtitle: "Stationery & Photocopy Services App · Published on Google Play",
            type: "Independent Product",
            role: "Full-Stack Mobile Developer",
            platforms: "Android",
            logo: "./images/stationery.png",
            bannerColor: "linear-gradient(135deg, #2a1b0a 0%, #3e2710 50%, #150d04 100%)",
            brandColor: "#ff9933",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.pawar.stationery&hl=en_IN", icon: "fab fa-google-play" }
            ],
            overview: "Pawar Photocopy & Stationery is an Android application streamlining stationery ordering and photocopy service requests with GPS-assisted address filling, FCM order alerts, and WhatsApp receipt integration.",
            myRole: [
                "Built the React Native mobile application and Node.js/Express/MongoDB backend.",
                "Integrated GPS reverse-geocoding, AsyncStorage cart persistence, Firebase FCM order alerts, and WhatsApp support."
            ],
            challenges: "Making local delivery address entry fast on mobile while keeping cart state resilient offline.",
            approach: "Used device GPS coordinates with reverse-geocoding for one-tap address completion and AsyncStorage for local cart persistence.",
            decisions: [
                "Persisted cart drafts locally in AsyncStorage so users never lose items between sessions."
            ],
            highlights: [
                "GPS reverse-geocoding address auto-fill",
                "Firebase FCM order notifications",
                "AsyncStorage cart caching & WhatsApp integration"
            ],
            architecture: "React Native Android app connected to a Node.js/Express REST API, MongoDB database, and Firebase Cloud Messaging.",
            outcomes: [
                "Published on Google Play Store with automated order alerts and streamlined checkout."
            ],
            learnings: [
                "Small UX touches like GPS address auto-fill significantly reduce checkout friction on mobile."
            ],
            techStack: [
                { name: "React Native", desc: "Android mobile interface and local AsyncStorage cart caching." },
                { name: "Node.js, Express & MongoDB", desc: "Backend REST API and order/catalog persistence." },
                { name: "Firebase FCM", desc: "Real-time order status and promotional notifications." }
            ],
            screenshots: ["./images/stationery.png"],
            video: "./images/stationery.png"
        }
    }
};
