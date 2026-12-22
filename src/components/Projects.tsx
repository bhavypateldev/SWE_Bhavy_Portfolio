import React, { useEffect, useState } from 'react';
import styles from './Projects.module.css';
import { portfolioData, type ProjectItem } from '../data';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Layers, X, CheckCircle2 } from 'lucide-react';

type FilterCategory = 'All' | ProjectItem['category'];
const CATEGORIES: FilterCategory[] = ['All', 'AI / ML', 'Security', 'Full-Stack'];

const cardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.4, ease: 'easeOut' as const },
    },
};

const Projects: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

    const filteredProjects =
        activeCategory === 'All'
            ? portfolioData.projects
            : portfolioData.projects.filter((project) => project.category === activeCategory);

    useEffect(() => {
        if (!selectedProject) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setSelectedProject(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProject]);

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
                <div className={styles.filterGroup} role="tablist" aria-label="Filter projects by category">
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === category}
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
                        const isExternal = project.link.startsWith('http');
                        const cardClass = `${styles.projectCard} ${project.featured ? styles.featured : ''}`;

                        const cardInner = (
                            <>
                                {project.featured && (
                                    <span className={styles.featuredBadge}>✦ Featured</span>
                                )}
                                <div className={styles.categoryLabel}>{project.category}</div>
                                <div className={styles.cardTop}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    {isExternal ? (
                                        <Github size={18} className={styles.linkIcon} aria-hidden="true" />
                                    ) : (
                                        <Layers size={18} className={styles.linkIcon} aria-hidden="true" />
                                    )}
                                </div>
                                <p className={styles.description}>{project.description}</p>
                                <div className={styles.techStack}>
                                    {project.tech.map((tech) => (
                                        <span key={tech} className={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                {project.liveUrl ? (
                                    <div className={styles.cardLinks}>
                                        <a
                                            href={project.link}
                                            className={`${styles.viewRepo} ${styles.stretchedLink}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`View ${project.title} on GitHub`}
                                        >
                                            View on GitHub
                                            <ArrowUpRight size={14} aria-hidden="true" />
                                        </a>
                                        <a
                                            href={project.liveUrl}
                                            className={`${styles.viewRepo} ${styles.liveLink}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Open the ${project.title} live site`}
                                        >
                                            Live Site
                                            <ArrowUpRight size={14} aria-hidden="true" />
                                        </a>
                                    </div>
                                ) : (
                                    <span className={styles.viewRepo}>
                                        {isExternal ? 'View on GitHub' : 'View Architecture'}
                                        <ArrowUpRight size={14} aria-hidden="true" />
                                    </span>
                                )}
                            </>
                        );

                        // Two destinations: links can't nest, so the card itself is a plain container.
                        if (project.liveUrl) {
                            return (
                                <motion.div
                                    key={project.title}
                                    className={cardClass}
                                    variants={cardVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                    layout
                                >
                                    {cardInner}
                                </motion.div>
                            );
                        }

                        if (isExternal) {
                            return (
                                <motion.a
                                    href={project.link}
                                    key={project.title}
                                    className={cardClass}
                                    variants={cardVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                    layout
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {cardInner}
                                </motion.a>
                            );
                        }

                        return (
                            <motion.button
                                type="button"
                                key={project.title}
                                className={`${cardClass} ${styles.cardButton}`}
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                                layout
                                onClick={() => setSelectedProject(project)}
                            >
                                {cardInner}
                            </motion.button>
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
                    >
                        <motion.div
                            className={styles.modalDialog}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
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

                            <div className={styles.modalSection}>
                                <h4 className={styles.modalSubheading}>Tech Stack</h4>
                                <div className={styles.techStack}>
                                    {selectedProject.tech.map((tech) => (
                                        <span key={tech} className={styles.techTag}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
