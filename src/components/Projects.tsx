import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowRight, Lock } from 'lucide-react';
import Section from './common/Section';
import portfolioData from '../data/portfolioData.json';

const Projects: React.FC = () => {
    const { projects, personalInfo } = portfolioData;

    return (
        <Section id="projects" title="Projects" subtitle="A few things I've built outside work.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {projects.map((project, index) => (
                    <motion.article
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-white/60 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 p-6 flex flex-col"
                    >
                        <h3 className="text-xl font-bold text-foreground dark:text-white mb-3">{project.title}</h3>
                        <p className="text-muted-foreground dark:text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                            {project.description}
                        </p>
                        <ul className="flex flex-wrap gap-2 mb-5" aria-label="Tech used">
                            {project.tech.map((tech) => (
                                <li
                                    key={tech}
                                    className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                                >
                                    {tech}
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-wrap gap-4 text-sm font-medium border-t border-gray-200 dark:border-white/10 pt-4">
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                                    <ExternalLink size={16} aria-hidden="true" /> Live site
                                </a>
                            )}
                            {project.github ? (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-foreground dark:text-gray-200 hover:text-primary">
                                    <Github size={16} aria-hidden="true" /> Code
                                </a>
                            ) : (
                                <span className="inline-flex items-center gap-1.5 text-muted-foreground dark:text-gray-400">
                                    <Lock size={16} aria-hidden="true" /> Private repo
                                </span>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>

            <div className="text-center">
                <a
                    href={`${personalInfo.github}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                    All repositories on GitHub <ArrowRight size={16} aria-hidden="true" />
                </a>
            </div>
        </Section>
    );
};

export default Projects;
