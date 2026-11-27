import React from 'react';
import styles from './Skills.module.css';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';
import { Code2, Shield, Layers, Cpu } from 'lucide-react';

const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'Languages':
            return <Code2 size={18} strokeWidth={1.75} />;
        case 'Security':
            return <Shield size={18} strokeWidth={1.75} />;
        case 'Development':
            return <Layers size={18} strokeWidth={1.75} />;
        case 'Core CS':
        default:
            return <Cpu size={18} strokeWidth={1.75} />;
    }
};

const Skills: React.FC = () => {
    return (
        <section className={styles.skillsContainer} id="skills">
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                Technical Skills
            </motion.h2>

            <div className={styles.grid}>
                {portfolioData.skills.map((category, index) => (
                    <motion.div
                        key={category.category}
                        className={styles.bentoCard}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.08 }}
                    >
                        <div className={styles.cardHeader}>
                            <span className={styles.categoryIcon} aria-hidden="true">
                                {getCategoryIcon(category.category)}
                            </span>
                            <h3 className={styles.categoryTitle}>{category.category}</h3>
                        </div>
                        <div className={styles.skillList}>
                            {category.items.map((skill) => (
                                <span key={skill} className={styles.skillItem}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
