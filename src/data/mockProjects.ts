export interface Project {
    id: string;
    title: string;
    description: string;
    fullDescription: string;
    techStack: string[];
    creator: string;
    role: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    estimatedTime: string;
    image: string;
    category: "Web" | "AI" | "Mobile" | "Blockchain" | "IoT";
}

export const mockProjects: Project[] = [
    {
        id: "1",
        title: "AI-Powered Recycling Assistant",
        description: "Scan waste to know if it's recyclable using computer vision.",
        fullDescription: "A mobile application that uses TensorFlow.js to identify waste types from camera input and guides users on proper disposal methods. Includes a gamified points system.",
        techStack: ["React Native", "TensorFlow.js", "Firebase", "Node.js"],
        creator: "Alex Chen",
        role: "Full Stack Developer",
        difficulty: "Advanced",
        estimatedTime: "3 months",
        image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop",
        category: "AI"
    },
    {
        id: "2",
        title: "Decentralized Voting System",
        description: "Secure, transparent voting platform on Ethereum blockchain.",
        fullDescription: "Leverages smart contracts to ensure vote integrity. Voters use biometric authentication via mobile app to access the ballot. Zero-knowledge proofs specifically used for privacy.",
        techStack: ["Solidity", "React", "Web3.js", "IPFS"],
        creator: "Sarah Jones",
        role: "Blockchain Engineer",
        difficulty: "Advanced",
        estimatedTime: "4 months",
        image: "https://images.unsplash.com/photo-1639322537228-ad712163a8d6?q=80&w=2072&auto=format&fit=crop",
        category: "Blockchain"
    },
    {
        id: "3",
        title: "Smart Garden Monitor",
        description: "IoT system to monitor soil moisture and sunlight for home plants.",
        fullDescription: "Uses ESP32 microcontrollers and capacitive soil moisture sensors. Data is sent to a dashboard which alerts users when to water. Includes optimal growth database.",
        techStack: ["C++", "Python", "Flask", "React"],
        creator: "Mike Ross",
        role: "Embedded Systems Engineer",
        difficulty: "Intermediate",
        estimatedTime: "2 months",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2232&auto=format&fit=crop",
        category: "IoT"
    },
    {
        id: "4",
        title: "Peer-to-Peer Study Group Finder",
        description: "Tinder-like matching for finding study partners on campus.",
        fullDescription: "Students create profiles with subjects and availability. The algorithm suggests study partners based on overlapping schedules and complementary skill sets.",
        techStack: ["Next.js", "PostgreSQL", "Socket.io", "Tailwind"],
        creator: "Emily White",
        role: "Frontend Developer",
        difficulty: "Intermediate",
        estimatedTime: "6 weeks",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
        category: "Web"
    },
    {
        id: "5",
        title: "HyperLocal News Aggregator",
        description: "Community-driven news platform for neighborhoods.",
        fullDescription: "Allows residents to post verified local news. Features map-based browsing and community trust scores to filter misinformation.",
        techStack: ["Vue.js", "Django", "PostGIS", "Docker"],
        creator: "David Kim",
        role: "Backend Developer",
        difficulty: "Beginner",
        estimatedTime: "1 month",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop",
        category: "Web"
    }
];
