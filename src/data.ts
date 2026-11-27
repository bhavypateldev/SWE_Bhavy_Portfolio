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
            title: "Secure E-Commerce Platform",
            category: "Full-Stack",
            description: "A full-stack e-commerce app with implemented security best practices, including JWT authentication, input sanitization, and secure payment processing.",
            highlights: [
                "Stateless JWT authentication with role-based route protection and token rotation.",
                "Strict server-side input sanitization and parameterized database queries to mitigate OWASP Top 10 vectors.",
                "Containerized deployment architecture with Stripe-ready checkout flow."
            ],
            tech: ["React", "Node.js", "PostgreSQL", "Docker", "Stripe"],
            link: "#"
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
