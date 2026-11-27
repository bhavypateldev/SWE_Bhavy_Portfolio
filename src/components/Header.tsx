import React, { useEffect, useState } from 'react';
import { Home, Moon, Sun } from 'lucide-react';
import styles from './Header.module.css';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';

const NAV_ITEMS = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'contact', label: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState<string>('about');
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
            (el): el is HTMLElement => el !== null
        );
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length > 0) {
                    setActiveSection(visible[0].target.id);
                }
            },
            { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <motion.header
            className={styles.headerContainer}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <motion.div className={styles.scrollProgress} style={{ scaleX }} aria-hidden="true" />
            <nav className={styles.nav} aria-label="Primary navigation">
                <a href="#" className={styles.homeLink} aria-label="Home">
                    <Home size={16} strokeWidth={2} />
                </a>
                <ul className={styles.navLinks}>
                    {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                            <a
                                href={item.href}
                                className={activeSection === item.id ? styles.activeLink : undefined}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <button
                    type="button"
                    onClick={toggleTheme}
                    className={styles.themeToggle}
                    aria-label="Toggle theme"
                >
                    {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                </button>
            </nav>
        </motion.header>
    );
};

export default Header;
