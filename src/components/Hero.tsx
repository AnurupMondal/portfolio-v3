import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sun, Moon, Users, Award, Github, Linkedin, Instagram, Mail, BadgeCheck, GraduationCap } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

type LeadershipItem = (typeof portfolioData.leadership)[number];

const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const Hero: React.FC = () => {
    const { personalInfo, leadership, certificates } = portfolioData;
    const gcpCert = certificates.find((c) => c.issuer === 'Google');

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-12">
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                    {/* Left Column - Intro */}
                    <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center lg:items-start text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="mb-6"
                        >
                            <img
                                src={personalInfo.avatar}
                                alt={personalInfo.name}
                                width={160}
                                height={160}
                                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white/10 shadow-2xl"
                            />
                        </motion.div>

                        <motion.div variants={containerVariants} initial="hidden" animate="visible">
                            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight mb-4 leading-tight text-gray-900 dark:text-white">
                                Hi, I'm <span className="text-primary">{personalInfo.name}</span>
                            </motion.h1>

                            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 mb-3 font-medium">
                                {personalInfo.role}
                            </motion.p>

                            <motion.p variants={itemVariants} className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
                                Full-stack engineer working with Node.js, React, TypeScript and AWS/GCP.
                            </motion.p>

                            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                                <a
                                    href="#contact"
                                    onClick={scrollTo('contact')}
                                    className="px-7 py-3.5 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-colors shadow-lg shadow-primary/25 flex items-center gap-2 group"
                                >
                                    Contact Me <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
                                </a>
                                <a
                                    href="#projects"
                                    onClick={scrollTo('projects')}
                                    className="px-7 py-3.5 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-foreground dark:text-white font-medium rounded-full hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
                                >
                                    View Projects
                                </a>
                            </motion.div>

                            <motion.div variants={itemVariants} className="flex gap-4 text-gray-500 dark:text-gray-400 justify-center lg:justify-start">
                                <SocialLink href={personalInfo.github} icon={<Github size={22} />} label="GitHub" />
                                <SocialLink href={personalInfo.linkedin} icon={<Linkedin size={22} />} label="LinkedIn" />
                                <SocialLink href={personalInfo.instagram} icon={<Instagram size={22} />} label="Instagram" />
                                <SocialLink href={`mailto:${personalInfo.email}`} icon={<Mail size={22} />} label="Email" />
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Column - About */}
                    <div className="lg:col-span-7 space-y-8 mt-12 lg:mt-0" id="about">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="bg-white/60 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-3xl p-8 md:p-10 shadow-xl"
                        >
                            <h2 className="text-3xl font-bold text-foreground dark:text-white mb-6">About Me</h2>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                {personalInfo.bio}
                            </p>
                            <div className="flex flex-wrap gap-3 mt-8">
                                <LocalTimeBadge location={personalInfo.location} />
                                <InfoBadge icon={<GraduationCap size={16} />} text="B.Tech CSE, NIT Rourkela" />
                            </div>
                        </motion.div>

                        {gcpCert && (
                            <motion.a
                                href={gcpCert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="flex items-center gap-5 p-6 bg-white/60 dark:bg-black/40 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-primary/40 transition-colors"
                            >
                                <BadgeCheck size={36} className="text-primary shrink-0" aria-hidden="true" />
                                <div>
                                    <p className="text-lg font-bold text-foreground dark:text-white">{gcpCert.title}</p>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{gcpCert.issuer} · {gcpCert.date}</p>
                                </div>
                            </motion.a>
                        )}

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="space-y-6"
                        >
                            <h2 className="text-2xl font-bold text-foreground dark:text-white">Leadership & Service</h2>
                            <div className="grid gap-4">
                                {leadership.map((item) => (
                                    <LeadershipCard key={item.id} item={item} />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-white/50 dark:bg-white/5 rounded-full hover:bg-white/80 dark:hover:bg-white/10 text-gray-700 dark:text-white transition-colors border border-gray-200 dark:border-white/5 hover:border-primary/50"
        aria-label={label}
    >
        {icon}
    </a>
);

const InfoBadge = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
    <div className="flex items-center gap-2 bg-white/50 dark:bg-white/5 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 text-sm text-gray-700 dark:text-gray-300">
        <span className="text-primary" aria-hidden="true">{icon}</span>
        <span>{text}</span>
    </div>
);

const istTime = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
const istHour = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata' });

// Live clock for Bengaluru so visitors in other time zones know when to expect a reply
const LocalTimeBadge = ({ location }: { location: string }) => {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 30_000);
        return () => clearInterval(timer);
    }, []);

    const hour = Number(istHour.format(now));
    const isDaytime = hour >= 7 && hour < 22;

    return (
        <InfoBadge
            icon={isDaytime ? <Sun size={16} /> : <Moon size={16} />}
            text={`${location} · ${istTime.format(now)} IST`}
        />
    );
};

const LeadershipCard = ({ item }: { item: LeadershipItem }) => (
    <div className="p-6 bg-white/60 dark:bg-black/40 rounded-2xl border border-gray-200 dark:border-white/10">
        <div className="flex items-start gap-5">
            <div className="p-3 rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                {item.type === 'leadership' ? <Users size={24} /> : <Award size={24} />}
            </div>
            <div>
                <h3 className="text-lg font-bold text-foreground dark:text-white">{item.title}</h3>
                <p className="text-primary text-sm mb-3 font-medium">{item.organization} | {item.period}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
        </div>
    </div>
);

export default Hero;
