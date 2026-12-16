/**
 * Centralized Portfolio Data
 * Grounded in verified resume (Sagar_Pawar_Resume.pdf) and existing project assets.
 */
window.PORTFOLIO_DATA = {
    profile: {
        name: "Sagar Pawar",
        positioning: "Full-Stack Mobile & Web Developer",
        headline: "Building applications from idea to production.",
        intro: "Full-Stack Software Developer with nearly two years of experience building and maintaining mobile, web, and desktop applications across React Native, React.js, Next.js, Node.js, PostgreSQL, and AWS. Focused on application performance, startup time, native integrations, and production reliability.",
        resumeUrl: "./assets/resume/Sagar_Pawar_Resume.pdf",
        resumeFileName: "Sagar_Pawar_Resume.pdf",
        githubUrl: "https://github.com/SPpawar027",
        linkedinUrl: "https://www.linkedin.com/in/sagar-pawar-844781250/",
        email: "pawarsagar27000@gmail.com",
        phone: "+91 9171478439",
        phoneHref: "tel:+919171478439"
    },

    availability: {
        enabled: true,
        status: "Open to Full-Stack Mobile & Web Engineering Roles"
    },

    experience: [
        {
            role: "React Native Developer — Full-Stack Responsibilities",
            company: "Ideal IT Techno Pvt. Ltd.",
            location: "Indore, Madhya Pradesh",
            startDate: "2025-03-01",
            endDate: null,
            displayRange: "March 2025 – Present",
            highlights: [
                "Developed and maintained Android, iOS, desktop, and web applications across React Native, React.js, and Next.js.",
                "Built REST APIs for authentication, notifications, search, and analytics within existing Node.js services.",
                "Improved application responsiveness through pagination, caching, list virtualization, and reusable components.",
                "Diagnosed production failures involving notification delivery, checkout, application lifecycle, and API integrations.",
                "Published Android and iOS builds via Play Console and App Store Connect; managed desktop updates on Microsoft Store and Mac App Store."
            ]
        }
    ],

    capabilities: [
        {
            id: "mobile",
            title: "Mobile Engineering",
            icon: "ri-smartphone-line",
            featured: true,
            summary: "Cross-platform Android and iOS apps built for responsiveness, native depth, and reliable store delivery.",
            points: [
                "React Native CLI & Expo production apps",
                "Native Kotlin integrations, FCM push & deep linking",
                "List virtualization, startup time & release management"
            ]
        },
        {
            id: "web",
            title: "Web & Desktop Engineering",
            icon: "ri-layout-grid-line",
            featured: false,
            summary: "Maintainable web interfaces, admin dashboards, and desktop clients with predictable state boundaries.",
            points: [
                "React.js & Next.js web apps and admin portals",
                "Complex evaluation workflows & reusable components",
                "Windows & macOS desktop application updates"
            ]
        },
        {
            id: "backend",
            title: "Backend & Data Systems",
            icon: "ri-database-2-line",
            featured: false,
            summary: "Structured REST APIs and relational or document schemas designed for clean access control.",
            points: [
                "Node.js & Express.js REST APIs with JWT/RBAC",
                "PostgreSQL, MongoDB & SQLite schema design",
                "Paginated search, filtering & analytics endpoints"
            ]
        },
        {
            id: "cloud",
            title: "Cloud & Application Delivery",
            icon: "ri-cloud-line",
            featured: false,
            summary: "Taking applications from CI/CD pipelines to AWS infrastructure, store releases, and log-based debugging.",
            points: [
                "AWS EC2, S3 presigned uploads, IAM & CloudWatch",
                "GitHub Actions CI/CD & Dockerized deployments",
                "Production log analysis & root-cause debugging"
            ]
        }
    ],

    aiEngineering: {
        title: "Engineering in the AI Era",
        statement: "Build with AI. Think like an engineer.",
        workflow: [
            { step: "Problem", note: "Clarify constraints & edge cases" },
            { step: "Design", note: "Define architecture & data flow" },
            { step: "Build", note: "Accelerate implementation" },
            { step: "Review", note: "Inspect logic, types & security" },
            { step: "Validate", note: "Test behavior & performance" },
            { step: "Deploy", note: "Ship & monitor in production" }
        ],
        principles: [
            "Understand requirements and system boundaries before generating code",
            "Review, debug, and refactor AI-assisted output for maintainability",
            "Validate performance, security, and edge cases before production",
            "Own architectural decisions and production reliability end-to-end"
        ]
    },

    toolkit: [
        {
            category: "Mobile & Frontend",
            icon: "ri-smartphone-line",
            items: [
                { name: "React Native CLI", level: "core" },
                { name: "Expo & Expo Router", level: "core" },
                { name: "TypeScript", level: "core" },
                { name: "JavaScript", level: "core" },
                { name: "Kotlin (Native Android)", level: "hands-on" },
                { name: "React.js & Next.js", level: "core" },
                { name: "Redux Toolkit", level: "core" },
                { name: "TanStack Query & Zustand", level: "core" },
                { name: "Tailwind CSS, HTML & CSS", level: "core" }
            ]
        },
        {
            category: "Backend & Databases",
            icon: "ri-server-line",
            items: [
                { name: "Node.js", level: "core" },
                { name: "Express.js", level: "core" },
                { name: "REST APIs & Auth", level: "core" },
                { name: "Socket.IO", level: "hands-on" },
                { name: "PostgreSQL & Sequelize", level: "hands-on" },
                { name: "MongoDB", level: "core" },
                { name: "SQLite", level: "hands-on" }
            ]
        },
        {
            category: "Cloud, CI/CD & Tools",
            icon: "ri-cloud-line",
            items: [
                { name: "AWS S3, EC2 & IAM", level: "hands-on" },
                { name: "AWS CloudWatch", level: "hands-on" },
                { name: "AWS Lambda & Amplify", level: "hands-on" },
                { name: "GitHub Actions", level: "hands-on" },
                { name: "Docker (Basic)", level: "hands-on" },
                { name: "Git, GitHub & GitLab", level: "core" },
                { name: "Android Studio & Xcode", level: "core" },
                { name: "Play Console & App Store Connect", level: "core" },
                { name: "Postman", level: "core" }
            ]
        },
        {
            category: "Performance & Integrations",
            icon: "ri-speed-up-line",
            items: [
                { name: "Pagination & Virtualization", level: "core" },
                { name: "Caching & Render Optimization", level: "core" },
                { name: "Startup & App Size Tuning", level: "hands-on" },
                { name: "Firebase & FCM Push", level: "core" },
                { name: "Deep Linking & Google Maps", level: "core" },
                { name: "Production Troubleshooting", level: "core" }
            ]
        }
    ],

    professionalProjects: [
        {
            id: "visualible",
            name: "Visualible — MeBook",
            category: "Digital Reading Platform",
            platforms: ["Android", "iOS", "Windows", "macOS", "Web"],
            summary: "Digital reading ecosystem spanning a reader mobile app, web storefront, Windows/macOS desktop apps, and an administrative dashboard.",
            role: "Full-Stack & Mobile Contributor",
            contributions: [
                "Contributed to the admin dashboard, reader mobile app, website, and Windows/macOS desktop apps.",
                "Built admin workflows for reader feedback, review moderation, evaluation surveys, and configuration.",
                "Developed and integrated REST APIs, resolving backend issues and improving client-server communication.",
                "Investigated production checkout, purchase event tracking, and API failures via AWS CloudWatch logs."
            ],
            tech: ["Next.js", "React Native", "REST APIs", "AWS CloudWatch", "Windows & macOS"],
            image: null,
            mockupLabel: "Admin, Web, Mobile & Desktop",
            links: []
        },
        {
            id: "kickscore",
            name: "KickScore",
            category: "Live Sports Platform · 50K+ Users",
            platforms: ["Android", "iOS"],
            summary: "Live sports platform serving 50K+ users with real-time match scores, lineups, push alerts, and personalized team feeds.",
            role: "React Native Mobile Developer",
            contributions: [
                "Contributed to a live sports platform serving 50K+ users, focusing on mobile performance and reliability.",
                "Optimized large fixture lists through pagination, caching, and list virtualization.",
                "Resolved notification delivery issues, prevented duplicate live updates, and handled deep links across lifecycle states."
            ],
            tech: ["React Native", "Expo", "TypeScript", "Firebase"],
            image: "./images/kickscore.png",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.app.kickscore&hl=en_IN", icon: "ri-google-play-line" },
                { label: "App Store", url: "https://apps.apple.com/us/app/livescore-by-kickscore/id6754694311", icon: "ri-apple-line" }
            ]
        },
        {
            id: "veels",
            name: "Veels",
            category: "Social Media & OTT Platform",
            platforms: ["Android", "iOS", "Web"],
            summary: "Entertainment streaming and social media platform combining mobile video feeds with web administration and S3 media workflows.",
            role: "Frontend & Mobile Developer",
            contributions: [
                "Optimized media rendering in video feeds and streaming workflows to improve responsiveness.",
                "Built content and media upload workflows with AWS S3 presigned URLs and validation.",
                "Improved codebase maintainability using reusable components, custom hooks, and dynamic theming."
            ],
            tech: ["React Native", "Next.js", "AWS S3", "Firebase"],
            image: "./images/veels.png",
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
            summary: "Cross-platform travel planning mobile application supporting itinerary flows, checkout, dynamic currency display, and iOS releases.",
            role: "Mobile Application Developer",
            contributions: [
                "Implemented payment/checkout workflows and dynamic multi-currency formatting.",
                "Improved navigation structure, session state persistence, and environment configuration.",
                "Managed iOS build generation and TestFlight distribution."
            ],
            tech: ["React Native", "TypeScript", "TestFlight", "App Store Connect"],
            image: null,
            mockupLabel: "Android & iOS Travel App",
            links: []
        }
    ],

    independentProjects: [
        {
            id: "findshopeasily",
            name: "FindShopEasily",
            featured: true,
            status: "Pre-launch",
            category: "Local Product Discovery Platform",
            summary: "Independently built location-based product discovery platform connecting customers with nearby retail shops across mobile, web, admin portals, and AWS infrastructure.",
            highlights: [
                "Independently built customer apps, admin portals, REST APIs, and PostgreSQL/Sequelize schema",
                "Implemented location-based product discovery, search, filtering, pagination, and AWS S3 storage",
                "Automated Android APK/AAB builds and AWS EC2 backend deployments using GitHub Actions",
                "Configured AWS infrastructure, custom domain, and PostgreSQL database deployment (analytics pipeline planned)"
            ],
            tech: ["React Native", "Next.js", "Node.js", "Express.js", "PostgreSQL", "Sequelize", "AWS S3 & EC2", "GitHub Actions", "Docker"],
            image: null,
            links: []
        },
        {
            id: "focuslock",
            name: "FocusLock",
            featured: false,
            status: "Android Build",
            category: "Productivity & Native Android App",
            summary: "Real-time Android app blocker built with Kotlin native modules bridged to React Native, backed by local SQLite storage and biometric protection.",
            highlights: [
                "Real-time app blocking via Kotlin AccessibilityService, full-screen BlockingActivity & ForegroundService timer",
                "Strict Mode, PIN/fingerprint lock via BiometricPrompt, and daily app-list change limits",
                "SQLite storage for focus sessions & distraction logs; 100-point Focus Score, heatmaps, streaks, XP & achievements"
            ],
            tech: ["React Native", "TypeScript", "Kotlin", "Android Native Modules", "SQLite"],
            image: null,
            links: []
        },
        {
            id: "nk-two-wheelers",
            name: "NK Two Wheelers",
            featured: false,
            status: "Independent Build",
            category: "Automobile Service Management",
            summary: "Workshop service booking and management platform for appointment slots, staff assignments, notifications, and QR-based customer discounts.",
            highlights: [
                "Service appointment booking with real-time slot availability and staff assignment",
                "QR-based discount generation/validation and status notifications",
                "Administrative dashboard for workshop scheduling"
            ],
            tech: ["React Native", "Next.js", "Node.js", "MongoDB"],
            image: null,
            links: []
        }
    ],

    architecture: {
        project: "FindShopEasily",
        flows: [
            {
                id: "all",
                label: "Full System",
                description: "Complete FindShopEasily architecture from client apps through Express APIs, PostgreSQL & S3, to Dockerized AWS EC2 infrastructure.",
                activeNodes: ["rn-app", "next-web", "next-admin", "rest-api", "auth", "search", "analytics", "postgres", "s3", "ec2", "docker"]
            },
            {
                id: "search",
                label: "Product Search Flow",
                description: "Customer Mobile/Web → Express Search Endpoint → Indexed PostgreSQL & Sequelize query with location, category, and pagination.",
                activeNodes: ["rn-app", "next-web", "search", "postgres", "ec2"]
            },
            {
                id: "upload",
                label: "Presigned Media Upload",
                description: "Admin Portal → JWT Auth Check → Express generates short-lived S3 Presigned URL → Client uploads image directly to AWS S3.",
                activeNodes: ["next-admin", "auth", "rest-api", "s3", "ec2"]
            },
            {
                id: "protected",
                label: "Protected API Request",
                description: "Client sends Bearer JWT → Express Auth & RBAC Middleware verifies role → Executes business logic against PostgreSQL.",
                activeNodes: ["rn-app", "next-admin", "auth", "rest-api", "postgres", "docker"]
            }
        ],
        layers: [
            {
                id: "client",
                label: "Client Layer",
                nodes: [
                    {
                        id: "rn-app",
                        name: "React Native App",
                        status: "implemented",
                        detail: "Customer Android/iOS app built with React Native for nearby shop discovery, product search, and user accounts."
                    },
                    {
                        id: "next-web",
                        name: "Next.js Customer Web",
                        status: "implemented",
                        detail: "Web storefront for searching nearby retail shops and browsing paginated product listings."
                    },
                    {
                        id: "next-admin",
                        name: "Next.js Admin Portals",
                        status: "implemented",
                        detail: "Shop owner and platform admin portals for inventory management, store setup, and direct S3 media uploads."
                    }
                ]
            },
            {
                id: "application",
                label: "Application Layer (Node.js / Express)",
                nodes: [
                    {
                        id: "auth",
                        name: "JWT Auth & RBAC",
                        status: "implemented",
                        detail: "Verifies JWT tokens and enforces role-based access control between customer, shop owner, and admin endpoints."
                    },
                    {
                        id: "search",
                        name: "Search & Filtering API",
                        status: "implemented",
                        detail: "Location-aware product discovery, category filtering, and paginated queries backed by indexed PostgreSQL tables."
                    },
                    {
                        id: "rest-api",
                        name: "Core Business & Presign API",
                        status: "implemented",
                        detail: "Handles shop/product CRUD and issues short-lived AWS S3 presigned URLs so media uploads bypass the API server."
                    },
                    {
                        id: "analytics",
                        name: "Analytics Pipeline",
                        status: "planned",
                        detail: "Shop view and product demand event aggregation pipeline (planned post-launch; not yet active in production)."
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
                        detail: "Relational database storing users, shops, products, categories, and coordinates with foreign-key constraints."
                    },
                    {
                        id: "s3",
                        name: "AWS S3",
                        status: "implemented",
                        detail: "Object storage for shop and product images uploaded directly from clients via presigned URLs."
                    }
                ]
            },
            {
                id: "infra",
                label: "Infrastructure & CI/CD",
                nodes: [
                    {
                        id: "ec2",
                        name: "AWS EC2",
                        status: "implemented",
                        detail: "Hosts the backend API and PostgreSQL deployment with environment-isolated configuration and custom domain."
                    },
                    {
                        id: "docker",
                        name: "Docker & GitHub Actions",
                        status: "implemented",
                        detail: "GitHub Actions automates Android APK/AAB builds and EC2 backend deployments alongside Dockerized runtime setup."
                    }
                ]
            }
        ],
        decisions: [
            {
                title: "PostgreSQL + Sequelize for relational integrity",
                detail: "Shops, products, categories, and user roles are tightly relational; PostgreSQL enforces schema integrity and indexed search queries."
            },
            {
                title: "Direct-to-S3 presigned uploads",
                detail: "Express issues a short-lived S3 presigned URL after auth verification, keeping image upload bandwidth off the Node.js server."
            },
            {
                title: "Automated CI/CD via GitHub Actions",
                detail: "Automates Android APK/AAB builds and AWS EC2 backend deployments to keep releases repeatable."
            },
            {
                title: "Consistent analytics status",
                detail: "Core discovery, auth, S3 storage, and EC2 deployment are implemented; shop analytics aggregation remains planned for post-launch."
            }
        ]
    },

    exploring: [
        { name: "React Native New Architecture", note: "JSI and TurboModules for synchronous native calls." },
        { name: "Fabric Renderer", note: "Modern rendering pipeline and layout scheduling." },
        { name: "Advanced SQL", note: "Query planning, composite indexes, and aggregations." },
        { name: "System Design", note: "Service boundaries, caching, and fault-tolerant flows." },
        { name: "Backend Scalability", note: "Connection pooling, rate limiting, and horizontal scaling." }
    ],

    beyond: [
        { title: "Volleyball & Team Sports", detail: "Playing volleyball regularly—nothing teaches communication and quick recovery faster than a live rally." },
        { title: "Hands-On Tinkering", detail: "Exploring how mobile OS internals, native bridges, and cloud primitives behave under real constraints." },
        { title: "Building Everyday Tools", detail: "Turning local problems into working prototypes outside of day-to-day client work." }
    ],

    caseStudies: {
        visualible: {
            title: "Visualible — MeBook",
            subtitle: "Digital Reading Platform · Android, iOS, Windows, macOS & Web",
            type: "Professional Work",
            role: "Full-Stack & Mobile Contributor",
            platforms: "Android, iOS, Windows, macOS, Website",
            logo: null,
            bannerColor: "linear-gradient(135deg, #101622 0%, #192438 50%, #0b0f17 100%)",
            brandColor: "#60a5fa",
            links: [],
            overview: "Visualible — MeBook is a multi-platform digital reading ecosystem spanning a reader mobile app, website, Windows/macOS desktop apps, and an administrative dashboard.",
            myRole: [
                "Contributed to the admin dashboard, reader mobile app, website, and Windows/macOS desktop applications.",
                "Built admin workflows for reader feedback, review moderation, evaluation surveys, and configuration management.",
                "Developed and integrated REST APIs, resolving backend issues and improving frontend-backend communication.",
                "Investigated production checkout, purchase event tracking, and API failures using AWS CloudWatch and application logs."
            ],
            challenges: "Coordinating conditional evaluation workflows, review moderation, and purchase tracking across mobile, web, and desktop clients while diagnosing intermittent production checkout failures.",
            approach: "Modularized conditional survey and admin configuration views, aligned REST API contracts across clients, and traced production checkout/event-tracking failures directly through AWS CloudWatch logs.",
            decisions: [
                "Separated conditional survey step rules from UI components for cleaner maintenance.",
                "Used AWS CloudWatch log correlation to isolate checkout and purchase event tracking discrepancies."
            ],
            highlights: [
                "Multi-platform delivery (Android, iOS, Windows, macOS, Web)",
                "Conditional evaluation surveys & review moderation",
                "REST API development & AWS CloudWatch debugging"
            ],
            architecture: "Multi-client architecture (Next.js web/admin, React Native mobile, desktop clients) backed by Node.js REST APIs with AWS CloudWatch observability.",
            outcomes: [
                "Delivered reliable admin workflows for feedback, moderation, and configuration management.",
                "Resolved production checkout and purchase tracking issues using CloudWatch log diagnostics."
            ],
            learnings: [
                "Structured log correlation in CloudWatch dramatically shortens root-cause analysis on checkout and event-tracking bugs."
            ],
            techStack: [
                { name: "Next.js & React Native", desc: "Web admin dashboard, website, mobile reader, and desktop application contributions." },
                { name: "REST APIs", desc: "Backend endpoint development, bug fixes, and client-server integration." },
                { name: "AWS CloudWatch", desc: "Production log investigation for checkout, purchase events, and API failures." }
            ],
            screenshots: []
        },

        kickscore: {
            title: "KickScore",
            subtitle: "Live Sports Platform serving 50K+ users · Android & iOS",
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
            overview: "KickScore is a live sports platform serving 50K+ users across Android and iOS with real-time match scores, fixture schedules, lineups, push notifications, and deep-linked match views.",
            myRole: [
                "Contributed to a live sports platform serving 50K+ users, focusing on mobile performance and reliability.",
                "Optimized large fixture lists through pagination, caching, and list virtualization.",
                "Resolved notification delivery issues, prevented duplicate updates, and handled deep links across application lifecycle states."
            ],
            challenges: "Rendering large fixture lists and frequent live match updates without frame drops, duplicated entries, or broken deep links when transitioning between background and terminated states.",
            approach: "Paired paginated data loading and caching with virtualized list rendering, enforced state deduplication on live updates, and handled FCM notification deep links across all app lifecycle states.",
            decisions: [
                "Deduplicated incoming live match payloads at the state boundary to prevent redundant UI re-renders.",
                "Handled deep-link routing consistently across cold-start, background, and foreground lifecycle transitions."
            ],
            highlights: [
                "Serving 50K+ users on Google Play & App Store",
                "Paginated, cached, and virtualized fixture lists",
                "Lifecycle-aware FCM push notifications & deep linking"
            ],
            architecture: "React Native + Expo mobile client (TypeScript) consuming paginated REST endpoints and live updates, integrated with Firebase Cloud Messaging for notifications and deep linking.",
            outcomes: [
                "Improved fixture list rendering responsiveness and prevented duplicate live score updates.",
                "Reliable push notification delivery and deep-link navigation across app states."
            ],
            learnings: [
                "Controlling state update boundaries and testing cold-start deep links are essential for real-time mobile apps."
            ],
            techStack: [
                { name: "React Native & Expo", desc: "Cross-platform Android and iOS mobile application." },
                { name: "TypeScript", desc: "Type-safe match, fixture, and notification state handling." },
                { name: "Firebase", desc: "FCM push notifications and deep-link event handling." }
            ],
            screenshots: ["./images/kickscore.png", "./images/kickscore_demo.gif"]
        },

        veels: {
            title: "Veels",
            subtitle: "Social Media & OTT Platform · Android, iOS & Web",
            type: "Professional Work",
            role: "Frontend & Mobile Developer",
            platforms: "Android, iOS, Web",
            logo: "./images/veels.png",
            bannerColor: "linear-gradient(135deg, #1b0a2d 0%, #2b1347 50%, #10061d 100%)",
            brandColor: "#a855f7",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.veelsappstreaming&hl=en", icon: "fab fa-google-play" },
                { label: "App Store", url: "https://apps.apple.com/jp/app/veels/id6484162831?l=en-US", icon: "fab fa-apple" }
            ],
            overview: "Veels is a social media and OTT entertainment platform spanning mobile streaming apps and web administration for managing video feeds, banners, and media assets.",
            myRole: [
                "Optimized media rendering in video feeds and streaming workflows to improve responsiveness.",
                "Built content management and media upload workflows using AWS S3 presigned URLs.",
                "Improved maintainability using reusable components, custom hooks, and dynamic theming."
            ],
            challenges: "Keeping video feeds responsive on mobile while ensuring heavy media uploads from the web admin don't bottleneck application servers.",
            approach: "Optimized feed media rendering, extracted shared logic into custom hooks and reusable themed components, and used AWS S3 presigned URLs for direct client-to-bucket uploads.",
            decisions: [
                "Standardized UI patterns via custom hooks and dynamic theming to reduce component duplication.",
                "Used direct-to-S3 presigned uploads with pre-upload validation."
            ],
            highlights: [
                "Optimized video feed and streaming responsiveness",
                "Reusable components, custom hooks & dynamic theming",
                "AWS S3 presigned media upload workflows"
            ],
            architecture: "React Native mobile client and Next.js web interface backed by Node.js APIs, Firebase services, and AWS S3 media storage.",
            outcomes: [
                "Smoother video feed rendering and cleaner, more maintainable frontend architecture."
            ],
            learnings: [
                "Custom hooks and theming tokens pay off quickly when maintaining both mobile and web surfaces."
            ],
            techStack: [
                { name: "React Native & Next.js", desc: "Cross-platform mobile streaming and web administration." },
                { name: "AWS S3 & Firebase", desc: "Presigned media uploads, authentication, and push notifications." }
            ],
            screenshots: ["./images/veels.png", "./images/veels_demo.gif"]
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
            overview: "Joyvoy is a cross-platform travel planning mobile application supporting itinerary browsing, checkout flows, dynamic currency formatting, and persistent user state.",
            myRole: [
                "Implemented payment and checkout workflows and dynamic multi-currency formatting.",
                "Improved navigation structure, state persistence, and environment configuration.",
                "Handled iOS build generation and TestFlight distribution."
            ],
            challenges: "Keeping multi-currency totals consistent across screens, preserving booking progress across restarts, and managing iOS release builds.",
            approach: "Centralized currency formatting helpers, persisted critical session state, isolated environment configs, and streamlined TestFlight archive distribution.",
            decisions: [
                "Single shared currency formatter to prevent price display drift between listings and checkout."
            ],
            highlights: [
                "Payment & checkout reliability",
                "Dynamic currency formatting & state persistence",
                "iOS build generation & TestFlight distribution"
            ],
            architecture: "React Native client with persistent local state, environment-scoped API configuration, and checkout integration.",
            outcomes: [
                "Consistent multi-currency checkout UX and reliable iOS TestFlight releases."
            ],
            learnings: [
                "Environment isolation is non-negotiable for payment-sensitive mobile builds."
            ],
            techStack: [
                { name: "React Native & TypeScript", desc: "Cross-platform UI, navigation, and checkout flows." },
                { name: "TestFlight & App Store Connect", desc: "iOS build archiving and release distribution." }
            ],
            screenshots: []
        },

        findshopeasily: {
            title: "FindShopEasily",
            subtitle: "Local Product Discovery Platform · Pre-launch",
            type: "Self-Initiated Product",
            role: "Solo Full-Stack Engineer & Architect",
            platforms: "Android, iOS, Web, Admin",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1a1025 0%, #28173b 50%, #0f0a17 100%)",
            brandColor: "#956afa",
            links: [],
            overview: "FindShopEasily is a pre-launch location-based product discovery platform connecting customers with nearby retail shops across mobile, web, admin portals, and AWS cloud infrastructure.",
            myRole: [
                "Independently built customer applications, admin portals, REST APIs, and PostgreSQL/Sequelize database architecture.",
                "Implemented location-based product discovery, search, filtering, pagination, and AWS S3 media storage.",
                "Automated Android APK/AAB builds and AWS EC2 backend deployments using GitHub Actions.",
                "Configured AWS infrastructure, custom domain, and PostgreSQL database deployment."
            ],
            challenges: "Coordinating mobile, web, and admin portals against a single relational API while automating both Android builds and EC2 deployments.",
            approach: "Designed a normalized PostgreSQL schema with Sequelize, used S3 presigned URLs for direct media uploads, and automated Android APK/AAB + EC2 deployments with GitHub Actions.",
            decisions: [
                "PostgreSQL + Sequelize for relational integrity across shops, products, categories, and users.",
                "GitHub Actions CI/CD to automate Android APK/AAB artifacts and EC2 backend deploys.",
                "Shop analytics aggregation deferred to planned post-launch phase so core discovery ships cleanly."
            ],
            highlights: [
                "Location-based discovery, search, filtering & pagination",
                "GitHub Actions automated APK/AAB & EC2 deployments",
                "AWS S3 presigned uploads & PostgreSQL architecture"
            ],
            architecture: "Client Layer (React Native, Next.js Web & Admin) → Express REST API (JWT/RBAC, Search, Presign) → PostgreSQL & AWS S3 → AWS EC2 + Docker + GitHub Actions.",
            outcomes: [
                "Core discovery, auth, S3 media, and automated CI/CD deployed in pre-launch; analytics aggregation planned post-launch."
            ],
            learnings: [
                "Automating mobile builds and backend deploys early frees time for schema and query tuning."
            ],
            techStack: [
                { name: "React Native & Next.js", desc: "Customer mobile app, web storefront, and admin portals." },
                { name: "Node.js, Express, PostgreSQL & Sequelize", desc: "REST APIs, JWT/RBAC, and relational schema." },
                { name: "AWS EC2, S3, Docker & GitHub Actions", desc: "Cloud hosting, presigned storage, and CI/CD automation." }
            ],
            screenshots: []
        },

        focuslock: {
            title: "FocusLock",
            subtitle: "Android Productivity & Native App Blocker",
            type: "Self-Initiated Product",
            role: "Mobile & Native Android Engineer",
            platforms: "Android",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1f0d14 0%, #361321 50%, #12070c 100%)",
            brandColor: "#fd5252",
            links: [],
            overview: "FocusLock is an Android productivity application combining React Native UI with custom Kotlin native modules for real-time app blocking, biometric locks, and SQLite-backed focus analytics.",
            myRole: [
                "Built real-time Android app blocking using Kotlin AccessibilityService, a full-screen BlockingActivity, and a ForegroundService timer bridged to React Native.",
                "Implemented Strict Mode, PIN and fingerprint authentication via BiometricPrompt, and daily app-list change limits.",
                "Designed SQLite storage for focus sessions and distraction logs; built a 100-point Focus Score, heatmaps, streaks, XP levels, and achievements."
            ],
            challenges: "Enforcing reliable, tamper-resistant app blocking and persistent focus timers on Android, which standard React Native APIs cannot access directly.",
            approach: "Implemented native Android services in Kotlin (AccessibilityService + ForegroundService + full-screen BlockingActivity + BiometricPrompt) exposed to TypeScript/React Native via a clean native module bridge and backed by local SQLite.",
            decisions: [
                "Used SQLite locally so session logs, streaks, and heatmaps work completely offline with zero latency.",
                "Paired BiometricPrompt with Strict Mode and daily app-list change limits to prevent bypassing focus rules."
            ],
            highlights: [
                "Kotlin AccessibilityService + BlockingActivity + ForegroundService",
                "BiometricPrompt (PIN/fingerprint) & Strict Mode",
                "SQLite focus/distraction logs, 100-point Focus Score & heatmaps"
            ],
            architecture: "React Native (TypeScript) UI ↔ Custom Kotlin Native Module Bridge ↔ Android OS (AccessibilityService, ForegroundService, BiometricPrompt) + SQLite.",
            outcomes: [
                "Working real-time Android app blocker with offline SQLite analytics, streaks, and XP progression."
            ],
            learnings: [
                "Building native Android services taught how foreground/accessibility lifecycles interact with React Native bridges."
            ],
            techStack: [
                { name: "React Native & TypeScript", desc: "Focus dashboard, heatmaps, streaks, and rule configuration UI." },
                { name: "Kotlin & Android Native Modules", desc: "AccessibilityService, BlockingActivity, ForegroundService, and BiometricPrompt." },
                { name: "SQLite", desc: "Local persistence for focus sessions, distraction logs, and Focus Score history." }
            ],
            screenshots: []
        },

        "nk-two-wheelers": {
            title: "NK Two Wheelers",
            subtitle: "Automobile Service Management Platform",
            type: "Self-Initiated Product",
            role: "Full-Stack Developer",
            platforms: "Android, Web Admin",
            logo: null,
            bannerColor: "linear-gradient(135deg, #1f140d 0%, #332013 50%, #120b07 100%)",
            brandColor: "#f59e0b",
            links: [],
            overview: "NK Two Wheelers is an automobile service management platform digitizing workshop appointment booking, staff assignment, slot availability, and QR-based customer discounts.",
            myRole: [
                "Built customer booking flows in React Native and the workshop admin dashboard in Next.js.",
                "Developed Node.js REST APIs and MongoDB schemas for service slots, staff assignments, and QR discounts."
            ],
            challenges: "Preventing double-booked service slots while enabling dynamic staff assignment and one-time QR discount validation.",
            approach: "Validated slot capacity and QR discount eligibility server-side in Node.js before confirming bookings.",
            decisions: [
                "Server-side slot & QR validation to prevent race conditions or duplicate redemptions."
            ],
            highlights: [
                "Appointment booking & real-time slot availability",
                "Staff assignment & workshop admin dashboard",
                "QR-based discount validation"
            ],
            architecture: "React Native mobile app + Next.js admin dashboard backed by Node.js REST APIs and MongoDB.",
            outcomes: [
                "End-to-end service booking and workshop scheduling workflow."
            ],
            learnings: [
                "Operational tools need fast, unambiguous admin slot-management screens."
            ],
            techStack: [
                { name: "React Native & Next.js", desc: "Customer booking app and workshop admin interface." },
                { name: "Node.js & MongoDB", desc: "Booking APIs, staff assignment, and QR discount persistence." }
            ],
            screenshots: []
        },

        stationery: {
            title: "Pawar Stationery",
            subtitle: "Stationery & Photocopy Services App · Google Play",
            type: "Self-Initiated Product",
            role: "Full-Stack Mobile Developer",
            platforms: "Android",
            logo: "./images/stationery.png",
            bannerColor: "linear-gradient(135deg, #2a1b0a 0%, #3e2710 50%, #150d04 100%)",
            brandColor: "#ff9933",
            links: [
                { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.pawar.stationery&hl=en_IN", icon: "fab fa-google-play" }
            ],
            overview: "Pawar Photocopy & Stationery is an Android application streamlining stationery ordering and photocopy service requests with GPS address auto-fill and FCM order alerts.",
            myRole: [
                "Built the React Native Android app and Node.js/Express/MongoDB backend.",
                "Integrated GPS reverse-geocoding, AsyncStorage cart persistence, Firebase FCM alerts, and WhatsApp receipts."
            ],
            challenges: "Reducing mobile checkout friction for local delivery addresses.",
            approach: "Combined device GPS reverse-geocoding with local AsyncStorage cart persistence.",
            decisions: [
                "Persisted cart drafts locally so users keep items across sessions."
            ],
            highlights: [
                "GPS reverse-geocoding address fill",
                "Firebase FCM order notifications",
                "AsyncStorage cart persistence & WhatsApp support"
            ],
            architecture: "React Native Android app connected to Node.js/Express, MongoDB, and Firebase FCM.",
            outcomes: [
                "Published on Google Play Store with automated order alerts."
            ],
            learnings: [
                "GPS address auto-fill noticeably reduces mobile checkout friction."
            ],
            techStack: [
                { name: "React Native", desc: "Android UI and AsyncStorage cart caching." },
                { name: "Node.js, Express & MongoDB", desc: "REST API and order persistence." },
                { name: "Firebase FCM", desc: "Real-time order notifications." }
            ],
            screenshots: ["./images/stationery.png"]
        }
    }
};
