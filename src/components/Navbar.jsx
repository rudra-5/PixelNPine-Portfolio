import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            
            // Update active section based on scroll position
            const sections = ['hero', 'team', 'experience', 'projects', 'contact'];
            for (const section of sections.reverse()) {
                const element = document.getElementById(section);
                if (element && window.scrollY >= element.offsetTop - 100) {
                    setActiveSection(section);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <button onClick={() => scrollToSection('hero')} className={styles.logo}>
                    <span className={styles.logoText}>PixelNPine</span>
                </button>

                <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.open : ''}`}>
                    <button 
                        onClick={() => scrollToSection('team')}
                        className={activeSection === 'team' ? styles.active : ''}
                    >
                        Team
                    </button>
                    <button 
                        onClick={() => scrollToSection('experience')}
                        className={activeSection === 'experience' ? styles.active : ''}
                    >
                        Experience
                    </button>
                    <button 
                        onClick={() => scrollToSection('projects')}
                        className={activeSection === 'projects' ? styles.active : ''}
                    >
                        Projects
                    </button>
                    <button 
                        onClick={() => scrollToSection('contact')}
                        className={activeSection === 'contact' ? styles.active : ''}
                    >
                        Contact
                    </button>
                </div>

                <button
                    className={styles.menuToggle}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;

