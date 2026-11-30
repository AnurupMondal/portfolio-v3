import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Search, Home, Briefcase, FolderGit2, Cpu, Award, FileText, Mail, Download,
    Copy, SunMoon, Github, Linkedin, Code2, Gamepad2, CornerDownLeft,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import portfolioData from '../../data/portfolioData.json';
import { OPEN_PALETTE_EVENT } from '../../utils/commandPalette';

type Command = {
    id: string;
    label: string;
    group: 'Go to' | 'Actions' | 'Links';
    icon: React.ReactNode;
    keywords?: string;
    run: () => void | 'keep-open';
};

const CommandPalette: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const [status, setStatus] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { toggleTheme } = useTheme();
    const { personalInfo, contact } = portfolioData;
    const leetcode = contact.socialLinks.find((l) => l.name === 'LeetCode')?.url;

    const openPalette = () => {
        returnFocusRef.current = document.activeElement as HTMLElement | null;
        setQuery('');
        setActive(0);
        setStatus('');
        setOpen(true);
    };

    const close = () => {
        setOpen(false);
        // preventScroll: a plain focus() would cancel the smooth scroll a command just started
        returnFocusRef.current?.focus?.({ preventScroll: true });
    };

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (open) close();
                else openPalette();
            }
        };
        const onOpenEvent = () => openPalette();
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener(OPEN_PALETTE_EVENT, onOpenEvent);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener(OPEN_PALETTE_EVENT, onOpenEvent);
        };
    });

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    const commands = useMemo<Command[]>(() => {
        const goToSection = (id: string) => () => {
            const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
            if (location.pathname === '/') scroll();
            else {
                navigate('/');
                setTimeout(scroll, 150);
            }
        };
        const openUrl = (url: string) => () => {
            window.open(url, '_blank', 'noopener,noreferrer');
        };

        return [
            { id: 'home', label: 'Home', group: 'Go to', icon: <Home size={18} />, keywords: 'top about', run: goToSection('home') },
            { id: 'experience', label: 'Experience', group: 'Go to', icon: <Briefcase size={18} />, keywords: 'work jobs timeline searce', run: goToSection('experience') },
            { id: 'projects', label: 'Projects', group: 'Go to', icon: <FolderGit2 size={18} />, keywords: 'work portfolio', run: goToSection('projects') },
            { id: 'skills', label: 'Tech stack', group: 'Go to', icon: <Cpu size={18} />, keywords: 'skills technologies', run: goToSection('skills') },
            { id: 'certificates', label: 'Certifications', group: 'Go to', icon: <Award size={18} />, keywords: 'certificates google cloud', run: goToSection('certificates') },
            { id: 'contact', label: 'Contact', group: 'Go to', icon: <Mail size={18} />, keywords: 'message hire email', run: goToSection('contact') },
            { id: 'resume', label: 'Full resume', group: 'Go to', icon: <FileText size={18} />, keywords: 'cv', run: () => navigate('/resume') },
            {
                id: 'copy-email', label: `Copy email (${personalInfo.email})`, group: 'Actions', icon: <Copy size={18} />, keywords: 'mail contact clipboard',
                run: () => {
                    navigator.clipboard.writeText(personalInfo.email).then(
                        () => setStatus('Email copied to clipboard'),
                        () => setStatus(`Couldn't copy. The address is ${personalInfo.email}`),
                    );
                    return 'keep-open';
                },
            },
            { id: 'pdf', label: 'Download resume (PDF)', group: 'Actions', icon: <Download size={18} />, keywords: 'cv pdf', run: openUrl(personalInfo.resumePdf) },
            { id: 'theme', label: 'Toggle light / dark theme', group: 'Actions', icon: <SunMoon size={18} />, keywords: 'dark light mode', run: toggleTheme },
            { id: 'github', label: 'GitHub', group: 'Links', icon: <Github size={18} />, keywords: 'code repos', run: openUrl(personalInfo.github) },
            { id: 'linkedin', label: 'LinkedIn', group: 'Links', icon: <Linkedin size={18} />, run: openUrl(personalInfo.linkedin) },
            ...(leetcode ? [{ id: 'leetcode', label: 'LeetCode', group: 'Links' as const, icon: <Code2 size={18} />, keywords: 'dsa problems', run: openUrl(leetcode) }] : []),
            { id: 'gamer', label: 'Enter the Gamer Vault', group: 'Links', icon: <Gamepad2 size={18} />, keywords: 'games secret videos', run: () => navigate('/gamer') },
        ];
    }, [location.pathname, navigate, toggleTheme, personalInfo, leetcode]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return commands;
        return commands.filter((c) => `${c.label} ${c.keywords ?? ''} ${c.group}`.toLowerCase().includes(q));
    }, [commands, query]);

    const runCommand = (command: Command) => {
        if (command.run() !== 'keep-open') close();
    };

    const onInputKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((i) => (results.length ? (i + 1) % results.length : 0));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (results[active]) runCommand(results[active]);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            close();
        } else if (e.key === 'Tab') {
            e.preventDefault(); // keep focus in the dialog
        }
    };

    useEffect(() => {
        document.getElementById(`cmd-${results[active]?.id}`)?.scrollIntoView({ block: 'nearest' });
    }, [active, results]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] bg-black/50 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) close();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Command palette"
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-surface shadow-2xl"
                    >
                        <div className="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-white/10">
                            <Search size={18} className="text-muted-foreground shrink-0" aria-hidden="true" />
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActive(0);
                                }}
                                onKeyDown={onInputKeyDown}
                                placeholder="Jump to a section or run an action…"
                                className="w-full bg-transparent py-4 text-base text-foreground dark:text-white placeholder:text-muted-foreground focus:outline-none"
                                role="combobox"
                                aria-expanded="true"
                                aria-controls="command-list"
                                aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
                                aria-autocomplete="list"
                            />
                            <kbd className="hidden sm:inline text-xs text-muted-foreground border border-gray-200 dark:border-white/10 rounded px-1.5 py-0.5">Esc</kbd>
                        </div>

                        <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto p-2">
                            {results.length === 0 && (
                                <li className="px-3 py-6 text-center text-sm text-muted-foreground">No matches for “{query}”</li>
                            )}
                            {results.map((command, index) => {
                                const showGroup = index === 0 || results[index - 1].group !== command.group;
                                return (
                                    <React.Fragment key={command.id}>
                                        {showGroup && (
                                            <li role="presentation" className="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                                {command.group}
                                            </li>
                                        )}
                                        <li
                                            id={`cmd-${command.id}`}
                                            role="option"
                                            aria-selected={index === active}
                                            onMouseMove={() => setActive(index)}
                                            onClick={() => runCommand(command)}
                                            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer ${index === active
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-gray-700 dark:text-gray-200'
                                                }`}
                                        >
                                            <span aria-hidden="true">{command.icon}</span>
                                            <span className="flex-1 truncate">{command.label}</span>
                                            {index === active && <CornerDownLeft size={14} aria-hidden="true" />}
                                        </li>
                                    </React.Fragment>
                                );
                            })}
                        </ul>

                        <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-t border-gray-200 dark:border-white/10 text-xs text-muted-foreground">
                            <span role="status">{status}</span>
                            <span className="hidden sm:inline shrink-0">↑↓ to move · Enter to select</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CommandPalette;
