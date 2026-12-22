export interface PortfolioLink {
    text: string;
    url: string;
    type: 'work' | 'skills' | 'github' | 'contact' | 'person';
}

export interface ProjectItem {
    title: string;
    category: 'AI / ML' | 'Security' | 'Full-Stack';
    description: string;
    highlights: string[];
    tech: string[];
    link: string;
    liveUrl?: string;
    featured?: boolean;
}

export const portfolioData = {
    personal: {
        name: "Hey! I am Bhavy",
        role: "Software Engineer & Security Analyst",
        status: "CS @ Cal State Fullerton · Open to SWE & Security Roles",
        bio: [
            "Computer Science student at Cal State Fullerton focused on",
            "building scalable software and secure systems through full-stack",
            "development and cybersecurity."
        ],
        about: "Computer Science student at Cal State Fullerton focused on building scalable software and secure systems through full-stack development and cybersecurity. Experienced with vulnerability assessment, algorithm optimization, and delivering reliable software solutions.",
        contact: {
            email: "bhavypatel1223@gmail.com",
            linkedin: "https://www.linkedin.com/in/bhavy-patel23/",
            github: "https://github.com/bhavypateldev"
        }
    },
    links: [
        {
            text: "View my Projects",
            url: "#work",
            type: "work"
        },
        {
            text: "Technical Skills",
            url: "#skills",
            type: "skills"
        },
        {
            text: "GitHub Profile",
            url: "https://github.com/bhavypateldev",
            type: "github"
        },
        {
            text: "Get in Touch",
            url: "#contact",
            type: "contact"
        }
    ] as PortfolioLink[],
    skills: [
        { category: "Languages", items: ["Java", "Python", "C++", "TypeScript", "SQL", "Bash"] },
        { category: "Security", items: ["Penetration Testing", "Network Security", "Cryptography", "OWASP Top 10", "Wireshark"] },
        { category: "Development", items: ["React", "Node.js", "Next.js", "Docker", "AWS", "Git"] },
        { category: "Core CS", items: ["Data Structures", "Algorithms", "OS", "Computer Networks", "DBMS"] }
    ],
    projects: [
        {
            title: "TuffyFlow",
            category: "Full-Stack",
            description: "A full-stack recommendation platform that turns a student's class schedule into clear decisions: where to park, when to arrive, where to study, and which of 320 clubs and events fit best. An explainable ranking engine gives the reason behind every result, backed by 190+ automated tests.",
            highlights: [
                "One reusable ranking engine in Python and FastAPI powers parking, study spot, and event recommendations through configurable filters and weighted scoring.",
                "Explainable by design: every recommendation comes with a match score and a plain-language reason.",
                "Rarity-weighted interest matching across 320 campus clubs, so niche matches outrank generic ones.",
                "190+ automated tests cover the scoring engine, API, and database security rules.",
                "Deployed on Vercel with Google and email sign-in, per-user access rules, strict API input validation, and interactive maps."
            ],
            tech: ["React", "TypeScript", "Python", "FastAPI", "Firebase", "Tailwind CSS", "Leaflet"],
            link: "https://github.com/SufiyanRauf/CPSC362_TuffyFlow",
            liveUrl: "https://tuffyflow.vercel.app",
            featured: true
        },
        {
            title: "AI Music Recommender Simulation",
            category: "AI / ML",
            description: "A content-based music recommender system that scores songs using weighted proximity formulas across 12 audio features and 15 genres. Simulates how platforms like Spotify generate personalized playlists from user taste profiles.",
            highlights: [
                "Weighted proximity scoring across 12 normalized audio dimensions (tempo, energy, valence, acousticness).",
                "Genre-affinity matching across 15 musical categories for balanced playlist discovery.",
                "Modular recommendation pipeline modeling taste-profile similarity."
            ],
            tech: ["Python", "AI/ML", "Content-Based Filtering", "Data Analysis"],
            link: "https://github.com/bhavypateldev/ai110-module3show-musicrecommendersimulation-starter",
            featured: true
        },
        {
            title: "Network Vulnerability Scanner",
            category: "Security",
            description: "Automated tool for scanning local networks to identify open ports and potential vulnerabilities, generating detailed security reports.",
            highlights: [
                "Automated TCP/UDP port discovery and service fingerprinting using Nmap and Scapy.",
                "Detects misconfigurations and exposed services across local subnets.",
                "Exports structured vulnerability summaries for rapid remediation."
            ],
            tech: ["Python", "Nmap", "Scapy", "Linux"],
            link: "#"
        },
        {
            title: "Encrypted Chat Application",
            category: "Security",
            description: "Real-time messaging application featuring end-to-end encryption to ensure user privacy and data integrity.",
            highlights: [
                "Low-latency bidirectional messaging over WebSockets backed by a Go server.",
                "Client-side AES-256 payload encryption so messages remain unreadable in transit and at rest.",
                "Session integrity checks to prevent tampering or replay attacks."
            ],
            tech: ["Go", "WebSockets", "AES-256", "React"],
            link: "#"
        }
    ] as ProjectItem[]
};
