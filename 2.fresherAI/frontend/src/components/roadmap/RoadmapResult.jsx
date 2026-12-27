import React from 'react';
import { motion } from "motion/react";
import {
  FiCheckCircle,
  FiClock,
  FiMap,
  FiTarget,
  FiX
} from 'react-icons/fi';
import ModuleCard from './ModuleCard';

function RoadmapResult({ roadmap, onClear }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-purple-100/90 backdrop-blur-2xl border border-purple-200 rounded-2xl p-5 mb-5 shadow-[0_8px_32px_rgba(139,92,246,0.12)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/40 via-transparent to-transparent pointer-events-none" />

        <div className="relative flex items-start justify-between mb-4">
          <div>
            <p className="text-xs text-purple-800 tracking-widest uppercase mb-1">
              Your Roadmap
            </p>

            <h2 className="text-xl font-bold text-purple-950">
              {roadmap.title}
            </h2>

            <p className="text-sm text-purple-800 mt-0.5">
              Target:{' '}
              <span className="text-violet-700 font-medium">
                {roadmap.targetPackage}
              </span>
            </p>
          </div>

          <button
            onClick={onClear}
            aria-label="Clear roadmap"
            className="text-purple-600 hover:text-purple-950 transition-colors mt-0.5"
          >
            <FiX size={16} />
          </button>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {[
            {
              icon: FiTarget,
              label: "Difficulty",
              value: roadmap.level
            },
            {
              icon: FiClock,
              label: "Duration",
              value: roadmap.duration
            },
            {
              icon: FiCheckCircle,
              label: "Modules",
              value: `${roadmap.modules.length} topics`
            }
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-xl p-3 bg-purple-50 border border-purple-200"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Icon size={11} className="text-purple-600" />

                <span className="text-xs text-purple-700">
                  {label}
                </span>
              </div>

              <p className="text-sm font-semibold text-purple-950">
                {value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="mb-4">
        <p className="text-xs text-purple-700 font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
          <FiMap size={12} />
          Learning Modules
        </p>

        <div className="flex flex-col gap-2">
          {roadmap.modules.map((m, i) => (
            <ModuleCard key={m.title} mod={m} index={i} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default RoadmapResult;
