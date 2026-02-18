"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { mockProjects, Project } from "@/data/mockProjects";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Check, X, RotateCcw, Heart, Share2, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ExplorePage() {
    const [projects, setProjects] = useState<Project[]>(mockProjects);
    const [swipedProjects, setSwipedProjects] = useState<Project[]>([]); // For undo?
    // If array is empty, show "No more projects"

    const handleSwipe = (direction: "left" | "right", project: Project) => {
        console.log(`Swiped ${direction} on ${project.title}`);

        // Remove the project from the list (visually)
        // In a real app, API call here

        setTimeout(() => {
            setProjects((prev) => prev.filter((p) => p.id !== project.id));
            setSwipedProjects((prev) => [...prev, project]);
        }, 200); // Wait for animation to start
    };

    const handleManualSwipe = (direction: "left" | "right") => {
        if (projects.length === 0) return;
        const currentProject = projects[projects.length - 1];
        // Trigger swipe animation logic would require imperative handle or ref access to card
        // For simplicity, we just remove it for manual button press, 
        // but ideally we'd animate it out. 
        // We can simulate it by wrapping with AnimatePresence
        handleSwipe(direction, currentProject);
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center overflow-hidden">
            {/* Header */}
            <header className="w-full flex justify-between items-center p-6 px-8 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 z-50 sticky top-0">
                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/logo.jpeg"
                        alt="Ideas Meet Investments Logo"
                        width={150}
                        height={50}
                        className="w-auto h-10 object-contain"
                        priority
                    />
                </Link>
                <div className="flex gap-4">
                    <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                        <MessageCircle size={24} />
                    </Button>
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full" />
                </div>
            </header>

            {/* Main Swipe Area */}
            <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center relative p-4 h-[calc(100vh-80px)]">
                <div className="relative w-full h-[600px] flex items-center justify-center">
                    <AnimatePresence>
                        {projects.length > 0 ? (
                            projects.map((project, index) => (
                                // Only render the top 2 cards for performance, but we map all for stack effect
                                // Stack index logic:
                                index >= projects.length - 2 && (
                                    <div
                                        key={project.id}
                                        className="absolute w-full h-full flex items-center justify-center"
                                        style={{
                                            zIndex: index,
                                        }}
                                    >
                                        <ProjectCard
                                            project={project}
                                            onSwipe={(dir) => handleSwipe(dir, project)}
                                            index={index}
                                        />
                                    </div>
                                )
                            ))
                        ) : (
                            <div className="text-center p-10">
                                <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <RotateCcw className="text-zinc-500" size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">You've seen them all!</h3>
                                <p className="text-zinc-400 mb-8">Check back later for more amazing projects.</p>
                                <Button onClick={() => setProjects(mockProjects)} variant="outline" className="border-zinc-700 text-zinc-300">
                                    Start Over
                                </Button>
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Action Buttons */}
                {projects.length > 0 && (
                    <div className="flex items-center gap-6 mt-8 z-50">
                        <Button
                            onClick={() => handleManualSwipe("left")}
                            size="icon"
                            className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 text-red-500 hover:bg-zinc-800 hover:text-red-400 hover:border-red-500/50 shadow-lg transition-all"
                        >
                            <X size={28} />
                        </Button>

                        <Button
                            size="icon"
                            className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-blue-400 hover:bg-zinc-800 hover:text-blue-300 shadow-md"
                        >
                            <Share2 size={20} />
                        </Button>

                        <Button
                            onClick={() => handleManualSwipe("right")}
                            size="icon"
                            className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-400 hover:to-emerald-500 shadow-lg shadow-green-500/20 border-none transition-all hover:scale-105"
                        >
                            <Heart size={28} fill="currentColor" />
                        </Button>
                    </div>
                )}
            </main>
        </div>
    );
}
