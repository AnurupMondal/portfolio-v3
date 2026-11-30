import React from "react";
import { motion } from "framer-motion";
import Section from "./common/Section";
import portfolioData from "../data/portfolioData.json";
import { getTechIcon } from "../utils/techIcons";

const Experience: React.FC = () => {
    const { experience } = portfolioData;

    return (
        <Section id="experience" title="Experience" subtitle="Most recent first.">
            <ol className="relative max-w-3xl mx-auto border-l-2 border-gray-200 dark:border-white/10 space-y-10">
                {experience.map((job, index) => (
                    <motion.li
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="relative pl-8"
                    >
                        <span
                            className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-background border-2 border-primary"
                            aria-hidden="true"
                        />
                        <div className="p-6 bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl">
                            <p className="font-mono text-sm font-bold text-primary mb-2">{job.period}</p>
                            <h3 className="text-xl font-bold text-foreground dark:text-white">{job.role}</h3>
                            <p className="text-lg text-gray-700 dark:text-gray-300 mb-3">{job.company}</p>
                            <p className="text-muted-foreground dark:text-gray-400 text-sm leading-relaxed mb-4">
                                {job.description}
                            </p>
                            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                                {job.technologies.map((tech) => (
                                    <li
                                        key={tech}
                                        className="flex items-center gap-1.5 text-xs px-2.5 py-1 bg-white/50 dark:bg-white/5 rounded-full border border-gray-200 dark:border-white/5 text-gray-700 dark:text-gray-300"
                                    >
                                        {getTechIcon(tech, "text-sm")}
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
