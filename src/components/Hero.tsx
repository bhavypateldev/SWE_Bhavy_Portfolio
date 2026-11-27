import React from 'react';
import { User, FileText, Cpu, Github, Mail, ArrowUpRight } from 'lucide-react';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import { portfolioData, type PortfolioLink } from '../data';

const renderLinkIcon = (type: PortfolioLink['type']) => {
    switch (type) {
        case 'person':
            return <User size={20} strokeWidth={1.6} />;
        case 'skills':
            return <Cpu size={20} strokeWidth={1.6} />;
        case 'github':
            return <Github size={20} strokeWidth={1.6} />;
        case 'contact':
            return <Mail size={20} strokeWidth={1.6} />;
        case 'work':
        default:
            return <FileText size={20} strokeWidth={1.6} />;
    }
};

const Hero: React.FC = () => {
    return (
        <main className={styles.heroContainer} id="about">
            <motion.div
                className={styles.titleSection}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
                <div className={styles.statusPill}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    <span>{portfolioData.personal.status}</span>
                </div>
                <h1 className={styles.name} style={{ whiteSpace: 'pre-line' }}>
                    {portfolioData.personal.name}
                </h1>
            </motion.div>

            <motion.div
                className={styles.contentSection}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
                <p className={styles.highlightText}>
                    {portfolioData.personal.bio.map((line, index) => (
                        <React.Fragment key={index}>
                            <span className={styles.highlight}>{line}</span>
                            {index < portfolioData.personal.bio.length - 1 && <br />}
                        </React.Fragment>
                    ))}
                </p>
            </motion.div>

            <motion.div
                className={styles.linksSection}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
                <div className={styles.sectionLabel}>Where you can start</div>

                <div className={styles.linksList}>
                    {portfolioData.links.map((link, index) => {
                        const isExternal = link.url.startsWith('http');
                        return (
                            <a
                                key={index}
                                href={link.url}
                                className={styles.linkItem}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                            >
                                <div className={styles.iconBox}>
                                    {renderLinkIcon(link.type)}
                                </div>
                                <span className={styles.linkText}>{link.text}</span>
                                <ArrowUpRight size={16} className={styles.linkArrow} aria-hidden="true" />
                            </a>
                        );
                    })}
                </div>
            </motion.div>
        </main>
    );
};

export default Hero;
