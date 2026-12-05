export const categories = ["All", "AI & Machine Learning", "Full Stack & Web", "Systems & DevOps"];

/** @typedef {{id:string,title:string,category:string,status:string,description:string,architecture:string,highlights:string[],tags:string[],github?:string,deploy?:string,deployLabel?:string,metric?:string}} Project */
/** @type {Project[]} */
export const projects = [
    {
        id: "pollution",
        title: "AI Industrial Pollution Monitoring",
        category: "Environmental monitoring",
        status: "Sensor dashboard prototype",
        description: "Explore industrial gas trends in a monitoring prototype. An Express service reads ThingSpeak feeds and estimates the next gas reading by linear extrapolation. A separate dashboard simulates sensor nodes and hazard alerts.",
        architecture: "ThingSpeak feed → Express API → gas trend estimate",
        highlights: ["Latest readings and historical feeds are available through the API", "Simulated nodes let the dashboard demonstrate alert states"],
        tags: ["React", "Express", "ThingSpeak", "JavaScript"],
    },
{
    "id": "voxrelay",
    "number": "01",
    "title": "VoxRelay",
    "category": "Embedded control",
    "status": "Native Android",
    "metric": "Voice to relay",
    "featured": true,
    "description": "Speak a command on Android to switch an ESP32 relay or test its buzzer over Bluetooth.",
    "tags": [
        "Kotlin",
        "Jetpack Compose",
        "ESP32",
        "Bluetooth SPP"
    ],
    "architecture": "Speech input → command parser → Bluetooth serial → ESP32 GPIO",
    "highlights": [
        "Manual controls work over a local connection",
        "The ESP32 sends a response after a command"
    ],
    "github": "https://github.com/Samxxr007/Voxrelay-Your-voice-Your-control",
    "deploy": "https://github.com/Samxxr007/Voxrelay-Your-voice-Your-control/releases/latest",
    "deployLabel": "Android release"
},
{
    "id": "signalweave",
    "number": "02",
    "title": "SignalWeave",
    "category": "Product analytics",
    "status": "Data warehouse",
    "metric": "Reviews to patterns",
    "featured": true,
    "description": "Trace recurring complaints across products by mining customer reviews in a dimensional warehouse.",
    "tags": [
        "React",
        "FastAPI",
        "PostgreSQL",
        "Scikit-learn"
    ],
    "architecture": "Review ingestion → ETL → star schema → text mining → dashboard",
    "highlights": [
        "Explore sentiment by product and aspect",
        "Cluster reviews and inspect association rules"
    ],
    "github": "https://github.com/Samxxr007/SignalWeave-Product-Feedback-Design-Intelligence-Platform"
},
{
    "id": "procureflow",
    "number": "03",
    "title": "ProcureFlow",
    "category": "Enterprise software",
    "status": "Procurement ERP",
    "metric": "Request to payment",
    "featured": true,
    "description": "Follow a purchase from requisition to invoice verification, then exercise the same workflow with automated QA.",
    "tags": [
        "React",
        "Node.js",
        "FastAPI",
        "Prisma"
    ],
    "architecture": "Purchase requisition → approval → invoice verification → disbursement",
    "highlights": [
        "Test authorization across workflow states",
        "Select regression tests based on predicted risk"
    ],
    "github": "https://github.com/Samxxr007/ProcureFlow-Procurement-Purchase-Management-ERP"
},
{
    "id": "aerosim",
    "number": "04",
    "title": "AeroSim",
    "category": "Simulation",
    "status": "Research prototype",
    "metric": "Flight by flight",
    "featured": true,
    "description": "Compare a component’s predicted response with recorded flight data, then use inspection evidence to update its digital twin.",
    "tags": [
        "Digital twins",
        "Historical telemetry",
        "Physics modelling"
    ],
    "architecture": "Flight history → prediction → observed response → inspection update",
    "highlights": [
        "Retain the prediction made before each flight",
        "Update damage estimates using inspection evidence"
    ],
    "github": "https://github.com/Samxxr007/AEROSIM"
},
    {
        id: "indiax",
        number: "01",
        title: "IndiaX — Farm Chemical Intelligence",
        subtitle: "Unified Traceability & PHI Compliance Engine",
        category: "AI & Machine Learning",
        status: "SIH 2026 Prototype",
        metric: "7 ML Models • 100% PHI Precision",
        featured: false,
        tagline: "Connecting crop pesticides, livestock antimicrobials, and regulatory compliance through trained ML inference.",
        description: "SIH 2026 unified farm-level chemical intelligence and cross-domain traceability platform connecting crop pesticides, livestock antimicrobials, and regulatory compliance with 7 trained Scikit-Learn/XGBoost models.",
        architecture: "React & TypeScript Frontend → FastAPI Gateway → Scikit-Learn/XGBoost Inference Engine → Prisma ORM & PostgreSQL DB",
        highlights: [
            "7 Trained ML Classification Models for PHI Compliance",
            "Cross-domain chemical traceability (Crops & Livestock)",
            "Automated regulatory threshold violation alerts"
        ],
        tags: ["React", "TypeScript", "FastAPI", "Python ML", "Prisma", "PostgreSQL"],
        github: "https://github.com/Samxxr007/IndiaX-Unified-Farm-Chemical-Intelligence-Traceability-Platform",
        deploy: "https://frontend-ten-mauve-81.vercel.app/"
    },
    {
        id: "roadguard",
        number: "02",
        title: "RoadGuard AI",
        subtitle: "Real-Time Spatial CCTV Road Damage Detection",
        category: "AI & Machine Learning",
        status: "Real-Time AI",
        metric: "YOLOv11 • <45ms CCTV GIS Tracking",
        featured: false,
        tagline: "Sub-45ms computer vision pipeline identifying road surface hazards from municipal video feeds with GIS geotagging.",
        description: "Intelligent Smart City road surface damage detection and predictive maintenance planning system utilizing municipal CCTV video streams, YOLOv11 Computer Vision, and interactive Leaflet GIS mapping.",
        architecture: "Municipal CCTV Feed → OpenCV Frame Extraction → YOLOv11 Damage Detector (<45ms) → FastAPI GIS Spatial Service → Leaflet UI",
        highlights: [
            "Sub-45ms real-time inference on 1080p CCTV feeds",
            "Automatic pothole severity classification & GIS geotagging",
            "Predictive repair route scheduling for municipal squads"
        ],
        tags: ["React 19", "FastAPI", "YOLOv11", "OpenCV", "PostgreSQL", "Leaflet"],
        github: "https://github.com/Samxxr007/RoadGuard-AI"
    },
    {
        id: "fishconnect",
        number: "03",
        title: "FishConnect AI",
        subtitle: "Marine Demand Forecasting & Fair Auction Platform",
        category: "AI & Machine Learning",
        status: "Live Production",
        metric: "AI Demand Forecast • Direct Marketplace",
        featured: false,
        tagline: "Direct B2B auction platform eliminating middlemen for coastal fishing communities with oceanographic demand intelligence.",
        description: "Mobile-first Next.js 14 application for coastal Indian fishermen in Tamil Nadu & Kerala featuring AI-powered marine demand forecasting, real-time ocean data, and direct bulk buyer matchmaking.",
        architecture: "Next.js 14 App Router → AI Time-Series Forecaster → Real-Time Oceanography API → Direct Bulk Buyer Match Engine",
        highlights: [
            "AI Marine catch demand forecasting charts via Recharts",
            "Direct B2B fisherman-to-buyer bulk auction engine",
            "Zero middleman fair-price realization for coastal communities"
        ],
        tags: ["Next.js 14", "AI", "TypeScript", "Recharts", "Tailwind CSS"],
        github: "https://github.com/Samxxr007/Fish-Connect",
        deploy: "https://fish-connect.vercel.app/"
    },
    {
        id: "autoship",
        number: "04",
        title: "AutoShip Pipeline",
        subtitle: "Automated Multi-Stage Container CI/CD Engine",
        category: "Systems & DevOps",
        status: "CI/CD Ecosystem",
        metric: "100% Automated Build & Deploy",
        featured: false,
        tagline: "Automated microservice containerization, testing matrix, and zero-downtime deployment pipeline.",
        description: "Production-grade CI/CD ecosystem designed for automated containerization, unit testing, and continuous deployment of Next.js microservices using Docker and GitHub Actions workflows.",
        architecture: "Git Push → GitHub Actions Matrix Test → Docker Multi-Stage Image Build → Container Registry → Automated Production Deploy",
        highlights: [
            "Multi-stage Docker builds reducing image footprint by 65%",
            "Automated test runner with zero-downtime container rollout",
            "GitHub Actions workflow pipeline with instant rollback triggers"
        ],
        tags: ["DevOps", "Docker", "CI/CD", "Next.js", "GitHub Actions"],
        github: "https://github.com/Samxxr007/Autoship-Pipeline-Automation"
    },
    {
        id: "shopsphere",
        number: "05",
        title: "ShopSphere Forensic Mirror",
        category: "AI & Machine Learning",
        status: "HackHustle AI",
        metric: "Visual DNA • Zero Return Fraud",
        description: "Edge AI and Cloud Forensic DNA verification pipeline engineered to eliminate return fraud through automated image tampering checks and serialized visual authentication.",
        architecture: "Product Packing Camera → Edge Feature Hash Extractor → Cloud Visual DNA Matcher → Serialized Return Verification",
        highlights: [
            "Visual fingerprinting matching items at packing vs. return",
            "Image manipulation & tampering detection at pixel level",
            "Engineered for high-volume retail supply chains"
        ],
        tags: ["Edge AI", "TypeScript", "React", "Python", "Computer Vision"],
        github: "https://github.com/Samxxr007/Fraud-Mirror-App-HackHustle"
    },
    {
        id: "crowdrisk",
        number: "06",
        title: "Smart Crowd Risk Analysis",
        category: "AI & Machine Learning",
        status: "Surveillance AI",
        metric: "OpenCV • Real-Time Stampede Prediction",
        description: "AI surveillance platform for high-density public venues providing real-time crowd density analysis, motion intelligence, and stampede risk prediction using OpenCV and FastAPI.",
        architecture: "RTSP Video Stream → Optical Flow & Density Estimator → Risk Threshold Matrix → FastAPI Alert Dispatcher",
        highlights: [
            "Optical flow tracking identifying sudden panic surges",
            "Real-time density heatmaps of high-risk bottleneck zones",
            "Sub-second alert dispatch to venue operations"
        ],
        tags: ["Computer Vision", "FastAPI", "OpenCV", "Next.js 14", "Python"],
        github: "https://github.com/Samxxr007/Stampede-Alert-System-Using-CV"
    },
    {
        id: "luminary",
        number: "07",
        title: "Luminary Studio",
        category: "Full Stack & Web",
        status: "Luxury Showcase",
        metric: "60 FPS Framer Motion • Editorial UI",
        description: "Premium luxury-minimalist digital agency homepage demonstrating editorial UI design, smooth micro-interactions, responsive ergonomics, and high-performance React features.",
        architecture: "Next.js 14 → Tailwind CSS Layout Engine → Framer Motion Spring Animations → Vercel Edge CDN",
        highlights: [
            "Silky smooth 60 FPS viewport transitions",
            "Editorial typographic hierarchy & dynamic cursors",
            "Full mobile and tablet gesture optimization"
        ],
        tags: ["Next.js 14", "Framer Motion", "UI/UX", "Tailwind CSS"],
        github: "https://github.com/Samxxr007/Design-Agency-Home-Page",
        deploy: "https://design-agency-home-page.vercel.app"
    },
    {
        id: "droneswarm",
        number: "08",
        title: "DroneSwarm Pathfinder",
        category: "Systems & DevOps",
        status: "DAA Capstone",
        metric: "Convex Hull & Closest Pair O(n log n)",
        description: "Algorithmic capstone web application applying Convex Hull and Closest-Pair algorithms for collision-free drone swarm geometric formation and dynamic delivery route planning.",
        architecture: "Geometric Coordinate Plane → Graham Scan Convex Hull Engine → Divide & Conquer Closest Pair → Interactive Canvas UI",
        highlights: [
            "O(n log n) Graham Scan bounding hull computation",
            "Dynamic obstacle evasion with proximity threshold alerts",
            "Real-time interactive canvas vector rendering"
        ],
        tags: ["Algorithms", "TypeScript", "React", "Tailwind CSS", "DAA"],
        github: "https://github.com/Samxxr007/Drone-Swarm-Path-Finder-Project"
    },
    {
        id: "skybrisk",
        number: "09",
        title: "Skybrisk ERP App",
        category: "Full Stack & Web",
        status: "MERN Stack",
        metric: "Multi-Role RBAC • Inventory Workflow",
        description: "Comprehensive enterprise business ERP management system built with role-based access control, secure authentication, and inventory order workflow tracking.",
        architecture: "React Frontend → Express REST API → MongoDB Cluster → JWT Auth & RBAC Middleware",
        highlights: [
            "Granular permission matrix (Admin, Manager, Staff)",
            "Automated stock level calculations and low-inventory alerts",
            "Secure session handling with refresh tokens"
        ],
        tags: ["React", "Node.js", "Express", "MongoDB", "Material-UI"],
        github: "https://github.com/Samxxr007/Skybrisk-ERP-App",
        deploy: "https://skybrisk-erp-app.vercel.app"
    },
    {
        id: "prashikshan",
        number: "10",
        title: "Prashikshan",
        category: "Full Stack & Web",
        status: "Student–industry platform",
        description: "Connect students looking for practical experience with industry teams offering projects. Separate student, company and admin workspaces support the matching process.",
        architecture: "Student profile → project recommendations → industry workspace → administrator review",
        highlights: ["Companies publish projects and explore student profiles", "Students browse opportunities and receive recommendations"],
        tags: ["React", "Vite", "Express", "Firebase"],
        github: "https://github.com/Samxxr007/Prashikshan",
        deploy: "https://prashikshan-ten.vercel.app"
    },
    {
        id: "rmkart",
        number: "11",
        title: "RM-Kart Shopping App",
        category: "Full Stack & Web",
        status: "E-Commerce BFF",
        metric: "BFF Architecture • Custom JWT RBAC",
        description: "Interactive e-commerce marketplace platform built with Backend-for-Frontend (BFF) architecture, custom JWT validation, and multi-tier user authorization.",
        architecture: "React SPA → Dedicated BFF Layer → Product Catalog Microservice → Cart & Checkout Orchestration",
        highlights: [
            "BFF design pattern reducing redundant client API calls by 40%",
            "Stateful shopping cart with local-sync resilience",
            "Secure multi-role buyer/seller dashboards"
        ],
        tags: ["React", "Node.js", "BFF Pattern", "JWT", "E-Commerce"],
        github: "https://github.com/Samxxr007/RM-Kart-Shopping-App",
        deploy: "https://rm-kart-shopping-app.vercel.app"
    },
    {
        id: "cityclean",
        number: "12",
        title: "CityClean360",
        category: "Embedded control",
        status: "Smart bin telemetry",
        description: "Bring an ESP32 bin sensor into a browser. The dashboard displays the latest fill level and update time alongside a location map.",
        architecture: "ESP32 sensor → telemetry feed → backend API → React dashboard",
        highlights: ["The dashboard polls for updated bin readings", "Leaflet maps the browser’s reported location"],
        tags: ["ESP32", "React", "Leaflet", "Node.js"],
        github: "https://github.com/Samxxr007/Cityclean360"
    }
];
