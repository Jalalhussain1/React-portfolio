import { useState, useEffect } from 'react';
import { FaDownload, FaHandPointUp } from 'react-icons/fa';
import Button from './Button';
import ThemeSelector from './ThemeSelector';

const RESUME_FILE = '/Jalal_Hussain_Resume.pdf';
const RESUME_NAME = 'Jalal_Hussain_Resume.pdf';

const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
];

function Navbar() {
    const [nav, setNav] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 36);

            const scrollPos = window.scrollY + 140;
            for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
                const sectionEl = document.getElementById(NAV_ITEMS[i].id);
                if (sectionEl && sectionEl.offsetTop <= scrollPos) {
                    setActiveSection(NAV_ITEMS[i].id);
                    break;
                }
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = nav ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [nav]);

    const scrollToSection = (sectionId) => {
        setNav(false);
        setActiveSection(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth' });
            }, 60);
        }
    };

    const handleClick = () => setNav((prev) => !prev);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 w-full h-[76px] z-[9999] transition-all duration-300 ${
                    nav
                        ? 'bg-[#060913] border-b border-white/10'
                        : scrolled
                            ? 'bg-[#060913]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
                            : 'bg-transparent'
                }`}
            >
                <div className='max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex justify-between items-center'>
                    {/* Logo & Color Theme Picker */}
                    <div className='flex items-center gap-2.5 sm:gap-3.5'>
                        <button
                            type="button"
                            onClick={() => scrollToSection('home')}
                            className='flex items-center space-x-2.5 group cursor-pointer'
                        >
                            <div className='w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgb(var(--accent)/0.35)]'>
                                <span className='text-accentContrast font-display font-extrabold text-sm tracking-tight'>JH</span>
                            </div>
                            <span className='font-display font-bold text-lg sm:text-xl text-white group-hover:text-accent transition-colors duration-200 whitespace-nowrap'>
                                Jalal Hussain
                            </span>
                        </button>
                        <ThemeSelector />
                    </div>

                    {/* Desktop Menu */}
                    <ul className='hidden md:flex items-center space-x-1 lg:space-x-2'>
                        {NAV_ITEMS.map((item) => {
                            const isActive = activeSection === item.id;
                            return (
                                <li key={item.id}>
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection(item.id)}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                                            isActive
                                                ? 'text-accent bg-accent/10'
                                                : 'text-gray-300 hover:text-white hover:bg-white/[0.04]'
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                </li>
                            );
                        })}
                        <li className='relative pl-2'>
                            <Button
                                href={RESUME_FILE}
                                download={RESUME_NAME}
                                size='nav'
                                className='font-semibold'
                            >
                                <FaDownload className='text-xs' />
                                Resume
                            </Button>
                            <div className='pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 flex flex-col items-center'>
                                <FaHandPointUp className='text-accent text-lg animate-finger-point drop-shadow-[0_0_8px_rgb(var(--accent)/0.75)]' />
                                <span className='text-[10px] text-accent font-semibold tracking-wide mt-0.5 whitespace-nowrap animate-pulse'>
                                    Download
                                </span>
                            </div>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={handleClick}
                        aria-label={nav ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={nav}
                        className='md:hidden z-10 cursor-pointer w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 hover:border-accent/50 transition-colors'
                    >
                        <div className='w-5 h-4 relative flex flex-col justify-between'>
                            <span
                                className={`block w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${
                                    nav ? 'rotate-45 translate-y-[7px] bg-accent' : ''
                                }`}
                            ></span>
                            <span
                                className={`block w-full h-0.5 bg-white rounded-full transition-all duration-200 ${
                                    nav ? 'opacity-0 scale-x-0' : ''
                                }`}
                            ></span>
                            <span
                                className={`block w-full h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${
                                    nav ? '-rotate-45 -translate-y-[7px] bg-accent' : ''
                                }`}
                            ></span>
                        </div>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay (rendered outside nav so backdrop-blur never clips fixed positioning) */}
            <div
                aria-hidden={!nav}
                className={`md:hidden fixed inset-x-0 top-[76px] bottom-0 h-[calc(100dvh-76px)] bg-[#060913]/98 backdrop-blur-2xl z-[9998] overflow-y-auto transition-all duration-300 ${
                    nav
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-4 pointer-events-none'
                }`}
            >
                <div className='min-h-full flex flex-col justify-center items-center px-6 py-8 space-y-3'>
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => scrollToSection(item.id)}
                                className={`w-full max-w-xs py-3 rounded-xl text-xl font-display font-semibold transition-all duration-200 border ${
                                    isActive
                                        ? 'text-accent bg-accent/10 border-accent/40'
                                        : 'text-gray-200 bg-white/[0.03] border-white/10 hover:text-white hover:border-accent/40'
                                }`}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                    <div className='relative flex flex-col items-center pt-4 w-full max-w-xs'>
                        <Button
                            href={RESUME_FILE}
                            download={RESUME_NAME}
                            fullWidth
                            className='font-semibold'
                        >
                            <FaDownload />
                            Download Resume
                        </Button>
                        <FaHandPointUp className='text-accent text-2xl mt-3 animate-finger-point drop-shadow-[0_0_8px_rgb(var(--accent)/0.75)]' />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Navbar;
