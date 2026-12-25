import { motion, useReducedMotion } from "motion/react";
import { FiCode, FiServer, FiCpu, FiFileText, FiClock, FiLayers, FiTarget, FiMap, FiChevronRight } from "react-icons/fi";

const roles = [
    {
        label: "Frontend Dev",
        icon: <FiCode />,
        blurb: "Build fast, accessible interfaces with modern JavaScript and React.",
        skills: ["HTML & CSS", "JavaScript", "React", "Testing"],
        duration: "6–8 months",
    },
    {
        label: "Backend Eng",
        icon: <FiServer />,
        blurb: "Design APIs, databases, and the services that power applications.",
        skills: ["Node.js", "SQL & NoSQL", "REST & GraphQL", "Docker"],
        duration: "7–9 months",
    },
    {
        label: "ML Engineer",
        icon: <FiCpu />,
        blurb: "Train, evaluate, and ship machine learning models into production.",
        skills: ["Python", "Statistics", "PyTorch", "MLOps"],
        duration: "9–12 months",
    },
];

const features = [
    { icon: <FiLayers />, title: "Ordered modules", desc: "Topics arranged from fundamentals to advanced, with difficulty levels." },
    { icon: <FiClock />, title: "Time estimates", desc: "Each module shows how long it takes, so you can plan your weeks." },
    { icon: <FiFileText />, title: "Resume-aware", desc: "Uses your resume to skip what you know and focus on your gaps." },
];

const pill = 'inline-flex items-center px-3 py-1.5 rounded-full border border-purple-200 bg-white text-purple-700 text-xs font-medium mb-4';

function RoadmapEmptyState({ onPick, recent = [], onOpen }) {
    const reduce = useReducedMotion();

    return (
        <div className='pb-4'>
            {/* feature strip */}
            <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className='grid md:grid-cols-3 gap-3 mb-10'>
                {features.map((f) => (
                    <div key={f.title} className='bg-white border border-purple-200 rounded-2xl p-4 flex gap-3'>
                        <div className='w-9 h-9 shrink-0 rounded-lg bg-purple-600 text-white flex items-center justify-center text-sm'>
                            {f.icon}
                        </div>
                        <div>
                            <p className='text-sm font-bold text-purple-950 mb-0.5'>{f.title}</p>
                            <p className='text-xs text-purple-700 leading-relaxed'>{f.desc}</p>
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* role cards */}
            <div className='text-center mb-6'>
                <div className={pill}>Popular paths</div>
                <h3 className='text-xl md:text-2xl font-extrabold text-purple-950'>Pick a role to start</h3>
            </div>

            <div className='grid md:grid-cols-3 gap-4 mb-10'>
                {roles.map((r, i) => (
                    <motion.button
                        key={r.label}
                        onClick={() => onPick?.(r.label)}
                        initial={reduce ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: i * 0.08 }}
                        whileHover={reduce ? undefined : { y: -6 }}
                        className='text-left bg-white border border-purple-200 rounded-2xl p-5 hover:border-purple-400 hover:shadow-[0_16px_40px_rgba(124,58,237,0.15)] transition-[box-shadow,border-color] duration-300 cursor-pointer'>

                        <div className='w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center text-base mb-4'>
                            {r.icon}
                        </div>

                        <p className='font-bold text-base text-purple-950 mb-1'>{r.label}</p>
                        <p className='text-xs text-purple-700 leading-relaxed mb-4'>{r.blurb}</p>

                        <div className='flex flex-wrap gap-1.5 mb-4'>
                            {r.skills.map((s) => (
                                <span key={s} className='text-[10px] font-medium px-2 py-1 rounded-md bg-purple-50 border border-purple-200 text-purple-800'>
                                    {s}
                                </span>
                            ))}
                        </div>

                        <div className='flex items-center gap-1.5 text-[11px] text-purple-600 font-semibold'>
                            <FiClock /> Typical timeline: {r.duration}
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* recent roadmaps */}
            {recent.length > 0 && (
                <div className='mb-10'>
                    <p className='text-xs font-bold tracking-widest text-purple-500 uppercase mb-3'>
                        Recent roadmaps
                    </p>

                    <div className='grid md:grid-cols-2 gap-3'>
                        {recent.map((h) => (
                            <button
                                key={h._id}
                                type='button'
                                onClick={() => onOpen?.(h._id)}
                                className='text-left bg-white border border-purple-200 rounded-xl p-4 flex items-center gap-3 hover:border-purple-400 hover:shadow-[0_12px_30px_rgba(124,58,237,0.12)] transition-all'>

                                <div className='w-9 h-9 shrink-0 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center'>
                                    <FiMap />
                                </div>

                                <div className='min-w-0 flex-1'>
                                    <p className='text-sm font-bold text-purple-950 truncate'>{h.title}</p>
                                    <p className='text-[11px] text-purple-500 mt-0.5'>
                                        {h.targetPackage} · {new Date(h.createdAt).toLocaleDateString()}
                                    </p>
                                </div>

                                <FiChevronRight className='text-purple-400 shrink-0' />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* resume tip */}
            <motion.div
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className='bg-purple-600/70 text-purple-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4'>
                <div className='w-10 h-10 shrink-0 rounded-xl bg-purple-600 text-white flex items-center justify-center'>
                    <FiTarget />
                </div>
                <div className='flex-1'>
                    <p className='font-bold text-white text-sm mb-1'>Get a roadmap that fits you</p>
                    <p className='text-xs text-purple-300 leading-relaxed'>
                        Attach your resume with the Resume button below. The roadmap will skip skills you already have and start from your real gaps.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

export default RoadmapEmptyState;