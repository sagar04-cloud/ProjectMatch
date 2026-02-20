import { Button } from "@/components/ui/Button";
import { MessageCircle, User } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

const mockMatches = [
    { id: 1, name: "Dr. Angela Yu", role: "Angel Investor", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop", lastMsg: "Loved your AI recycling concept!" },
    { id: 2, name: " sagar ars Inc.", role: "Incubator", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop", lastMsg: "When are you available for a pitch?" },
    { id: 3, name: "Prof. David Malan", role: "Faculty Mentor", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop", lastMsg: "I can help you with the algorithm part." },
];

export default function MatchesPage() {
    return (
        <div className="min-h-screen bg-zinc-950 p-6">
            <header className="mb-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Your Matches</h1>
                <Link href="/explore">
                    <Button variant="outline" className="border-zinc-800 text-zinc-300">Back to Swipe</Button>
                </Link>
            </header>

            <div className="max-w-2xl mx-auto space-y-4">
                {mockMatches.map(match => (
                    <div key={match.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center justify-between hover:bg-zinc-800/80 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <img src={match.image} className="w-14 h-14 rounded-full object-cover border-2 border-purple-500/30" alt={match.name} />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-900"></div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">{match.name}</h3>
                                <div className="flex items-center gap-2 mb-1">
                                    <Badge className="text-[10px] px-1.5 py-0 h-5 bg-zinc-800 text-zinc-400">{match.role}</Badge>
                                </div>
                                <p className="text-sm text-zinc-500 truncate max-w-[200px]">{match.lastMsg}</p>
                            </div>
                        </div>
                        <Button size="icon" variant="ghost" className="text-zinc-500 hover:text-white hover:bg-purple-500/20 rounded-full">
                            <MessageCircle size={20} />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    )
}
