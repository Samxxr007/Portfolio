import nvidiaImg from "../assets/certificates/nvidia.jpg";
import googleCloudImg from "../assets/certificates/google-cloud.png";
import ibmImg from "../assets/certificates/ibm.png";
import bcgxImg from "../assets/certificates/bcg-x.jpg";
import nptelImg from "../assets/certificates/nptel.jpg";
import corizoInternImg from "../assets/certificates/corizo-internship.jpg";
import corizoTrainImg from "../assets/certificates/corizo-training.jpg";


export const experiences = [
    {
        id: "truck-hai",
        role: "React Native Developer",
        type: "Active Internship",
        company: "Truck Hai",
        subline: "Logistics & Freight Mobility",
        location: "India · Remote",
        period: "Jul 2026 - Present",
        isCurrent: true,

        points: [
            { label: "Cross-Platform Mobile Engineering", desc: "Architected and built core screens for the Truck Hai driver & fleet app using React Native, Expo, TypeScript, and Go." },
            { label: "Backend & Microservices", desc: "Contributed to high-throughput backend services in Go, integrating REST APIs with optimized payload latency." },
            { label: "Relational Database Testing", desc: "Engineered PostgreSQL schemas, queries, and migrations for local development workflows and integration test suites." },
            { label: "Team Velocity & Quality", desc: "Managed pull requests, peer code reviews, and followed weekly Agile sprints to rapidly ship driver dispatch and tracking features." }
        ],
        skills: ["React Native", "Expo", "TypeScript", "Go (Golang)", "PostgreSQL", "REST APIs", "Agile Sprint"]
    },
    {
        id: "skybrisk",
        role: "Web Developer Intern",
        type: "Enterprise ERP",
        company: "The Skybrisk",
        subline: "Enterprise Business Systems",
        location: "Remote",
        period: "Feb 2026 - Apr 2026",
        isCurrent: false,

        points: [
            { label: "Enterprise ERP Architecture", desc: "Developed and deployed a production-grade ERP web platform using MERN Stack and Material-UI." },
            { label: "RBAC Security", desc: "Built a multi-tier Role-Based Access Control authorization engine, securing sensitive administrative and client records." },
            { label: "Workflow Optimization", desc: "Streamlined data entry workflows, reducing operational friction across inventory, invoicing, and order pipelines." }
        ],
        skills: ["React", "Node.js", "Express", "MongoDB", "Material-UI", "RBAC Engine", "JWT"]
    },
    {
        id: "rmkart",
        role: "Full Stack Intern",
        type: "E-Commerce Platform",
        company: "RMkart",
        subline: "ShopSphere Platform",
        location: "Remote",
        period: "Feb 2026 - Mar 2026",
        isCurrent: false,

        points: [
            { label: "BFF Pattern Transition", desc: "Transitioned monolithic e-commerce endpoints to a decoupled Backend-for-Frontend (BFF) architecture, improving mobile responsiveness." },
            { label: "Authentication & Security", desc: "Implemented JWT token rotation and secure session management across buyer and seller portals." },
            { label: "Scalable React/Vite UI", desc: "Designed interactive product catalogs and lightning-fast checkout experiences." }
        ],
        skills: ["React", "Node.js", "BFF Pattern", "JWT Rotation", "Vite", "Tailwind CSS"]
    },
    {
        id: "corizo",
        role: "Full Stack Web Development Intern",
        type: "Engineering Training",
        company: "Corizo Edutech Pvt. Ltd.",
        subline: "Edutech Solutions",
        location: "Remote",
        period: "Jun 2025 - Aug 2025",
        isCurrent: false,

        points: [
            { label: "Hands-On Full Stack Training", desc: "Completed intensive 2-month engineering projects mastering modern web fundamentals, REST API conventions, and frontend state." },
            { label: "Code Quality", desc: "Adhered to industry coding standards, participating in mentor-guided code reviews and agile sprints." }
        ],
        skills: ["Full Stack Web", "JavaScript ES6+", "HTML5/CSS3", "REST APIs", "Git/GitHub"]
    },
    {
        id: "education",
        role: "B.Tech in Information Technology",
        type: "3rd Year Undergraduate",
        company: "SIMATS University",
        subline: "School of Engineering",
        location: "Chennai, Tamil Nadu",
        period: "2024 - Present",
        isEducation: true,

        cgpa: "9.35",
        points: [
            { label: "Academic Standing", desc: "Currently in 3rd Year (Pre-Final Year) with a 9.35 CGPA, focusing on Distributed Systems, Cloud Architecture, and Machine Learning." },
            { label: "Core Coursework", desc: "Data Structures & Algorithms, Database Management Systems (PostgreSQL), Computer Networks, and Software Engineering Principles." }
        ],
        skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"]
    }
];

export const certificates = [
    {
        title: "AI for All: From Basics to GenAI Practice",
        issuer: "NVIDIA Academy",
        date: "November 2025",
        image: nvidiaImg,
        verified: true,
    },
    {
        title: "Introduction to Generative AI",
        issuer: "Google Cloud / Simplilearn",
        date: "November 2025",
        image: googleCloudImg,
        verified: true,
    },
    {
        title: "AI Literacy",
        issuer: "IBM SkillsBuild",
        date: "November 2025",
        image: ibmImg,
        verified: true,
    },
    {
        title: "GenAI Job Simulation",
        issuer: "BCG X (Forage)",
        date: "November 2025",
        image: bcgxImg,
        verified: true,
    },
    {
        title: "Introduction to Internet of Things",
        issuer: "NPTEL (IIT Kharagpur)",
        date: "October 2025",
        image: nptelImg,
        verified: true,
        score: "77% / Elite",
    },
    {
        title: "Web Development Internship",
        issuer: "Mood Indigo (IIT-B) / Corizo",
        date: "July 2025",
        image: corizoInternImg,
        verified: true,
    },
    {
        title: "Web Development Training",
        issuer: "Corizo",
        date: "July 2025",
        image: corizoTrainImg,
        verified: true,
        credentialUrl: "https://credentials.corizo.in/credential/a13bc29d-3986-448b-a461-6b773f18b772"
    }
];

export const skillGroups = [
    {
        title: "Mobile & Frontend",

        skills: ["React Native", "Expo", "React 19", "Next.js 14", "TypeScript", "Tailwind CSS"]
    },
    {
        title: "Backend & Cloud",

        skills: ["Go (Golang)", "Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Prisma"]
    },
    {
        title: "AI & Computer Vision",

        skills: ["YOLOv11", "OpenCV", "Scikit-Learn", "REST APIs", "BFF Patterns"]
    },
    {
        title: "DevOps & Tooling",

        skills: ["Docker", "CI/CD", "GitHub Actions", "Git", "Vercel", "Render"]
    },
    {
        title: "Core Languages",

        skills: ["TypeScript", "JavaScript", "Go", "Python", "Java", "C/C++"]
    },
    {
        title: "UI/UX & Interactive",

        skills: ["Framer Motion", "Material-UI", "Recharts", "Leaflet GIS", "Responsive UI"]
    }
];