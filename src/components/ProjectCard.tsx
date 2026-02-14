import { Project } from "@/data/mockProjects";
import { Badge } from "@/components/ui/Badge";
import { motion, PanInfo, useMotionValue, useTransform } from "framer-motion";
import { X, Check, Info } from "lucide-react";

interface ProjectCardProps {
    project: Project;
    onSwipe: (direction: "left" | "right") => void;
    index: number;
}

export const ProjectCard = ({ project, onSwipe, index }: ProjectCardProps) => {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-25, 25]);
    const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0.5, 1, 1, 1, 0.5]);

    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x > 100) {
            onSwipe("right");
        } else if (info.offset.x < -100) {
            onSwipe("left");
        }
    };

    return (
        <motion.div
            style={{ x, rotate, opacity }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            className="absolute top-0 w-full h-full max-w-md cursor-grab active:cursor-grabbing"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="relative h-full w-full rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl shadow-black/50">
                {/* Helper Overlay for Swipe Directions */}
                <motion.div
                    style={{ opacity: useTransform(x, [50, 150], [0, 1]) }}
                    className="absolute top-8 left-8 z-20 border-4 border-green-500 rounded-lg px-4 py-2 -rotate-12"
                >
                    <span className="text-4xl font-bold text-green-500 uppercase tracking-widest">LIKE</span>
                </motion.div>

                <motion.div
                    style={{ opacity: useTransform(x, [-50, -150], [0, 1]) }}
                    className="absolute top-8 right-8 z-20 border-4 border-red-500 rounded-lg px-4 py-2 rotate-12"
                >
                    <span className="text-4xl font-bold text-red-500 uppercase tracking-widest">NOPE</span>
                </motion.div>

                {/* Image Section */}
                <div className="h-3/5 w-full relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10 bottom-0 h-32" />
                    <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        <span className="text-xs font-medium text-white">{project.category}</span>
                    </div>
                </div>

                {/* Content Section */}
                <div className="h-2/5 p-6 flex flex-col justify-between bg-zinc-900 relative z-10 -mt-6">
                    <div>
                        <div className="flex justify-between items-start mb-2">
                            <h2 className="text-2xl font-bold text-white leading-tight">{project.title}</h2>
                            <span className={`text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700`}>
                                {project.difficulty}
                            </span>
                        </div>

                        <p className="text-zinc-400 text-sm line-clamp-2 mb-4">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.techStack.slice(0, 3).map((tech) => (
                                <Badge key={tech} className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700">
                                    {tech}
                                </Badge>
                            ))}
                            {project.techStack.length > 3 && (
                                <Badge className="bg-zinc-800 text-zinc-500 border-zinc-800">+{project.techStack.length - 3}</Badge>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-zinc-500 text-xs mt-2">
                        <div className="flex items-center gap-1">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-[10px] text-white font-bold">
                                {project.creator.substring(0, 1)}
                            </div>
                            <span>By {project.creator}</span>
                        </div>
                        <button className="text-white hover:text-purple-400 transition-colors flex items-center gap-1">
                            <Info size={14} /> Full Details
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};
