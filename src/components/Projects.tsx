import React, { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Projects.module.css';
import { portfolioData, type ProjectItem } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Github, X } from 'lucide-react';

type FilterCategory = 'All' | ProjectItem['category'];
const CATEGORIES: FilterCategory[] = ['All', 'AI / ML', 'Security', 'Full-Stack'];
const CARD_TAG_LIMIT = 4;

const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.4, ease: 'easeOut' as const },
    },
};

const hasRepo = (project: ProjectItem) => project.link.startsWith('http');

const Projects: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const isOpen = selectedProject !== null;

    const filteredProjects =
        activeCategory === 'All'
            ? portfolioData.projects
            : portfolioData.projects.filter((project) => project.category === activeCategory);
    const selectedIndex = selectedProject ? filteredProjects.indexOf(selectedProject) : -1;
    const projectCount = filteredProjects.length;

    const step = useCallback(
        (offset: number) => {
            if (projectCount < 2) return;
            setSelectedProject(filteredProjects[(selectedIndex + offset + projectCount) % projectCount]);
            dialogRef.current?.scrollTo({ top: 0 });
        },
        [filteredProjects, projectCount, selectedIndex]
    );

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelectedProject(null);
            if (event.key === 'ArrowLeft') step(-1);
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'Tab' && dialogRef.current) {
                // Keep keyboard focus inside the open dialog
                const items = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
                const first = items[0];
                const last = items[items.length - 1];
                const active = document.activeElement;
                if (event.shiftKey && (active === first || active === dialogRef.current)) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && active === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, step]);

    // Move focus in on open, hand it back on close, and hold the page still meanwhile
    useEffect(() => {
        if (!isOpen) return;
        const opener = document.activeElement as HTMLElement | null;
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = 'hidden';
        dialogRef.current?.focus({ preventScroll: true });
        return () => {
            root.style.overflow = previousOverflow;
            opener?.focus({ preventScroll: true });
        };
    }, [isOpen]);

    return (
        <section className={styles.projectsContainer} id="work">
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className={styles.title}>Selected Work</h2>
                <div className={styles.filterGroup} role="group" aria-label="Filter projects by category">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={activeCategory === category}
                            className={`${styles.filterPill} ${activeCategory === category ? styles.filterPillActive : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </motion.div>

            <motion.div className={styles.grid} layout>
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => {
                        const hiddenTags = project.tech.length - CARD_TAG_LIMIT;
                        return (
                            <motion.article
                                key={project.title}
                                className={`${styles.projectCard} ${project.featured ? styles.featured : ''}`}
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                                layout
                            >
                                <div className={styles.cardMeta}>
                                    <span className={styles.categoryLabel}>{project.category}</span>
                                    {project.featured && <span className={styles.featuredBadge}>✦ Featured</span>}
                                </div>
                                <h3 className={styles.projectTitle}>
                                    {/* Stretched over the card, so clicking anywhere opens the details */}
                                    <button
                                        type="button"
                                        className={styles.titleButton}
                                        aria-haspopup="dialog"
                                        onClick={() => setSelectedProject(project)}
                                    >
                                        {project.title}
                                    </button>
                                </h3>
                                <p className={styles.description}>{project.description}</p>
                                <div className={styles.techStack}>
                                    {project.tech.slice(0, CARD_TAG_LIMIT).map((tech) => (
                                        <span key={tech} className={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                    {hiddenTags > 0 && <span className={styles.techTag}>+{hiddenTags}</span>}
                                </div>
                                <div className={styles.cardFooter}>
                                    <span className={styles.detailsCue} aria-hidden="true">
                                        View details
                                        <ArrowRight size={14} />
                                    </span>
                                    <div className={styles.cardLinks}>
                                        {hasRepo(project) && (
                                            <a
                                                href={project.link}
                                                className={styles.cardLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${project.title} on GitHub`}
                                            >
                                                <Github size={15} aria-hidden="true" />
                                                GitHub
                                            </a>
                                        )}
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                className={styles.cardLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`${project.title} live site`}
                                            >
                                                Live Site
                                                <ArrowUpRight size={14} aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        className={styles.modalBackdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        data-lenis-prevent
                    >
                        <motion.div
                            className={styles.modalDialog}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                            ref={dialogRef}
                            tabIndex={-1}
                            initial={{ opacity: 0, y: 18, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.97 }}
                            transition={{ duration: 0.22 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className={styles.modalHeader}>
                                <div>
                                    <span className={styles.modalCategory}>{selectedProject.category}</span>
                                    <h3 id="project-modal-title" className={styles.modalTitle}>
                                        {selectedProject.title}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    className={styles.modalClose}
                                    onClick={() => setSelectedProject(null)}
                                    aria-label="Close project details"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <p className={styles.modalDescription}>{selectedProject.description}</p>

                            {selectedProject.highlights.length > 0 && (
                                <div className={styles.modalSection}>
                                    <h4 className={styles.modalSubheading}>Architecture &amp; Highlights</h4>
                                    <ul className={styles.highlightsList}>
                                        {selectedProject.highlights.map((item) => (
                                            <li key={item} className={styles.highlightItem}>
                                                <CheckCircle2 size={15} className={styles.highlightIcon} aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className={styles.modalSection}>
                                <h4 className={styles.modalSubheading}>Tech Stacks</h4>
                                <div className={styles.techStack}>
                                    {selectedProject.tech.map((tech) => (
                                        <span key={tech} className={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.modalFooter}>
                                <div className={styles.modalActions}>
                                    {selectedProject.liveUrl && (
                                        <a
                                            href={selectedProject.liveUrl}
                                            className={`${styles.actionButton} ${styles.actionPrimary}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Live Site
                                            <ArrowUpRight size={15} aria-hidden="true" />
                                        </a>
                                    )}
                                    {hasRepo(selectedProject) && (
                                        <a
                                            href={selectedProject.link}
                                            className={styles.actionButton}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Github size={15} aria-hidden="true" />
                                            GitHub
                                        </a>
                                    )}
                                </div>
                                {projectCount > 1 && (
                                    <div className={styles.modalNav}>
                                        <button
                                            type="button"
                                            className={styles.navButton}
                                            onClick={() => step(-1)}
                                            aria-label="Previous project"
                                        >
                                            <ChevronLeft size={18} />
                                        </button>
                                        <span className={styles.navCount}>
                                            {selectedIndex + 1} / {projectCount}
                                        </span>
                                        <button
                                            type="button"
                                            className={styles.navButton}
                                            onClick={() => step(1)}
                                            aria-label="Next project"
                                        >
                                            <ChevronRight size={18} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
