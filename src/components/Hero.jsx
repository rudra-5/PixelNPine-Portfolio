import { ArrowDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
    const scrollToTeam = () => {
        const element = document.getElementById('team');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <p className={`${styles.intro} fade-in-up`}>
                        We are PixelNPine
                    </p>

                    <h1 className={`${styles.headline} fade-in-up`}>
                        A team of developers building 
                        <span className={styles.highlight}> digital experiences</span>
                    </h1>

                    <p className={`${styles.subheadline} fade-in-up`}>
                        We're three passionate developers who love creating clean, functional, 
                        and impactful digital solutions. From web applications to mobile apps, 
                        we bring ideas to life with code.
                    </p>

                    <div className={`${styles.ctaButtons} fade-in-up`}>
                        <button onClick={scrollToTeam} className="btn btn-primary">
                            Meet the Team
                        </button>
                    </div>
                </div>
            </div>

            <button className={styles.scrollIndicator} onClick={scrollToTeam} aria-label="Scroll down">
                <ArrowDown size={24} />
            </button>
        </section>
    );
};

export default Hero;

