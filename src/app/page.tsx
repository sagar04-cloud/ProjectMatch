import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Code, Cpu, Globe, Rocket, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.jpeg"
            alt="Ideas Meet Investments Logo"
            width={180}
            height={60}
            className="w-auto h-12 object-contain"
            priority
          />
        </Link>
        <div className="space-x-4">
          <Link href="/login" className="text-sm text-zinc-400 hover:text-white transition-colors">Log In</Link>
          <Button variant="outline" size="sm" className="border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800">Sign Up</Button>
        </div>
      </nav>

      <main className="z-10 text-center max-w-4xl px-4 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-purple-400 mb-6 animate-fade-in-up">
          <Zap size={12} className="fill-current" />
          <span>The #1 Platform for Student Innovations</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Swipe Right on <br />
          <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            Next-Gen Ideas
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Connect with student innovators, discover groundbreaking projects, and find your perfect collaboration match with a single swipe.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/explore">
            <Button size="lg" className="bg-white text-black hover:bg-zinc-200 w-full sm:w-auto font-semibold px-8 h-12 rounded-full">
              Start Exploring <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <Link href="/submit">
            <Button size="lg" variant="outline" className="border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 w-full sm:w-auto h-12 rounded-full">
              Submit Your Idea
            </Button>
          </Link>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-left w-full">
          <FeatureCard
            icon={<Code className="w-6 h-6 text-blue-400" />}
            title="Tech Stack Matching"
            desc="Filter projects by React, Python, or Blockchain to find exactly what fits your skills."
          />
          <FeatureCard
            icon={<Rocket className="w-6 h-6 text-purple-400" />}
            title="Instant Collaboration"
            desc="Match with creators and start chatting immediately to build the future together."
          />
          <FeatureCard
            icon={<Globe className="w-6 h-6 text-green-400" />}
            title="Global Exposure"
            desc="Showcase your project to mentors, investors, and peers worldwide."
          />
        </div>
      </main>

      <footer className="absolute bottom-6 text-center text-zinc-600 text-sm">
        © 2024 Ideas Meet Investments. Built for Visionaries.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:border-zinc-700 transition-colors">
      <div className="mb-4 p-3 bg-zinc-950 rounded-xl w-fit border border-zinc-800">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </div>
  )
}
