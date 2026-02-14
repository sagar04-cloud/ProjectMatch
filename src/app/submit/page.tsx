"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, CheckCircle, Loader2, UploadCloud } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default function SubmitPage() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [techStack, setTechStack] = useState<string[]>([]);
    const [techInput, setTechInput] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
        }, 2000);
    };

    const addTech = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && techInput) {
            e.preventDefault();
            if (!techStack.includes(techInput)) {
                setTechStack([...techStack, techInput]);
            }
            setTechInput("");
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4">
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="text-green-500 w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Project Submitted!</h2>
                    <p className="text-zinc-400 mb-6">Your idea is now live on the deck. Mentors will start swiping soon.</p>
                    <div className="flex flex-col gap-3">
                        <Link href="/explore">
                            <Button className="w-full bg-white text-black hover:bg-zinc-200">Start Swiping Other Ideas</Button>
                        </Link>
                        <Link href="/">
                            <Button variant="ghost" className="w-full text-zinc-400">Back to Home</Button>
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-zinc-950 relative">
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-900/20 to-transparent z-0 pointer-events-none" />

            <header className="relative z-10 p-6">
                <Link href="/" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
                </Link>
            </header>

            <main className="relative z-10 max-w-2xl mx-auto px-6 pb-20">
                <h1 className="text-3xl font-bold text-white mb-2">Pitch Your Idea</h1>
                <p className="text-zinc-400 mb-8">Share your innovation with the world in less than 2 minutes.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Project Title</label>
                        <input
                            required
                            placeholder="e.g. AI Waste Sorter"
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-zinc-600"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">Category</label>
                            <select className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none">
                                <option>Web Development</option>
                                <option>Artificial Intelligence</option>
                                <option>Blockchain</option>
                                <option>Mobile App</option>
                                <option>IoT / Hardware</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">Difficulty Level</label>
                            <select className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none">
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Problem Statement</label>
                        <textarea
                            rows={3}
                            placeholder="What specific problem are you solving?"
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-zinc-600 resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Proposed Solution</label>
                        <textarea
                            rows={4}
                            placeholder="Describe your solution and how it works..."
                            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-zinc-600 resize-none"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Tech Stack</label>
                        <div className="flex flex-wrap gap-2 mb-2 min-h-[2.5rem] p-2 bg-zinc-900/30 rounded-lg border border-zinc-800/50">
                            {techStack.map(tech => (
                                <Badge key={tech} className="bg-purple-500/20 text-purple-300 border-purple-500/30">{tech}</Badge>
                            ))}
                            <input
                                value={techInput}
                                onChange={(e) => setTechInput(e.target.value)}
                                onKeyDown={addTech}
                                placeholder={techStack.length === 0 ? "Type and press Enter (e.g. React, Python)" : ""}
                                className="bg-transparent border-none focus:outline-none text-white text-sm flex-1 min-w-[120px]"
                            />
                        </div>
                        <p className="text-xs text-zinc-500">Press Enter to add a tag.</p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Demo Video / Presentation</label>
                        <div className="border-2 border-dashed border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-zinc-700 transition-colors cursor-pointer bg-zinc-900/20">
                            <UploadCloud className="w-10 h-10 text-zinc-500 mb-3" />
                            <p className="text-sm text-zinc-400">Click to upload or drag and drop</p>
                            <p className="text-xs text-zinc-600 mt-1">PDF, MP4, or PPTX (Max 10MB)</p>
                        </div>
                    </div>

                    <Button
                        disabled={loading}
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-lg shadow-lg shadow-purple-900/20"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : "Submit Idea"}
                    </Button>
                </form>
            </main>
        </div>
    );
}
