import React, { useState } from 'react';
import styles from './Contact.module.css';
import { portfolioData } from '../data';
import { Mail, Linkedin, Github, Copy, Check, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        const email = portfolioData.personal.contact.email;
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Fallback for browsers blocking clipboard API
            window.location.href = `mailto:${email}`;
        }
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className={styles.contactContainer} id="contact">
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Get In Touch
            </motion.h2>

            <motion.p
                className={styles.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                I’m open to discussing opportunities, projects, and collaborations.
                <br /><br />
                If my work resonates with you, feel free to reach out — I’d be happy to connect.
            </motion.p>

            <motion.div
                className={styles.links}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <div className={styles.emailGroup}>
                    <a href={`mailto:${portfolioData.personal.contact.email}`} className={styles.contactLink}>
                        <Mail size={18} />
                        <span>{portfolioData.personal.contact.email}</span>
                    </a>
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={styles.copyButton}
                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                        title="Copy email address"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                </div>

                <a
                    href={portfolioData.personal.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                >
                    <Linkedin size={18} />
                    <span>LinkedIn Profile</span>
                </a>

                <a
                    href={portfolioData.personal.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                >
                    <Github size={18} />
                    <span>GitHub Profile</span>
                </a>
            </motion.div>

            <footer className={styles.footer}>
                <span className={styles.footerCopy}>
                    © {new Date().getFullYear()} Bhavy Patel · Built with React &amp; TypeScript
                </span>
                <button type="button" onClick={scrollToTop} className={styles.backToTop}>
                    <span>Back to top</span>
                    <ArrowUp size={14} aria-hidden="true" />
                </button>
            </footer>
        </section>
    );
};

export default Contact;
