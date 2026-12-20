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
            setScrolled(window.scrollY > 50);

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

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setActiveSection(sectionId);
        setNav(false);
    };

    const handleClick = () => setNav((prev) => !prev);

    return (
        <nav
            className={`fixed w-full h-[80px] flex justify-between items-center px-4 sm:px-8 z-[9999] transition-all backdrop-blur-md duration-300 ${
                scrolled
                    ? 'bg-black/75 shadow-2xl border-b border-accent/20'
                    : 'bg-transparent'
            }`}
        >
            {/* Logo & Color Theme Picker */}
            <div className='flex items-center gap-2.5 sm:gap-4'>
                <button
                    type="button"
                    onClick={() => scrollToSection('home')}
                    className='flex items-center space-x-2.5 group cursor-pointer'
                >
                    <div className='w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-[0_0_15px_rgb(var(--accent)/0.4)]'>
                        <span className='text-accentContrast font-bold text-lg'>JH</span>
                    </div>
                    <span className='font-bold text-lg sm:text-2xl text-white group-hover:text-accent transition-colors duration-300 whitespace-nowrap'>
                        Jalal Hussain
                    </span>
                </button>
                <ThemeSelector />
            </div>

            {/* Desktop Menu */}
            <ul className='hidden md:flex items-center space-x-7 lg:space-x-8'>
                {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <li key={item.id} className='relative group'>
                            <button
                                type="button"
                                onClick={() => scrollToSection(item.id)}
                                className={`transition-colors duration-300 font-medium ${
                                    isActive ? 'text-accent' : 'text-gray-300 hover:text-accent'
                                }`}
                            >
                                {item.label}
                                <span
                                    className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                    }`}
                                ></span>
                            </button>
                        </li>
                    );
                })}
                <li className='relative'>
                    <Button
                        href={RESUME_FILE}
                        download={RESUME_NAME}
                        size='nav'
                        className='font-medium'
                    >
                        <FaDownload className='text-sm' />
                        Resume
                    </Button>
                    <div className='pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 flex flex-col items-center'>
                        <FaHandPointUp className='text-accent text-xl animate-finger-point drop-shadow-[0_0_8px_rgb(var(--accent)/0.8)]' />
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
                className='md:hidden z-10 cursor-pointer p-2'
            >
                <div className={`w-6 h-5 flex flex-col justify-between transition-all duration-300 ${nav ? 'rotate-90' : ''}`}>
                    <span className={`w-full h-0.5 bg-white transition-all duration-300 ${nav ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-full h-0.5 bg-white transition-all duration-300 ${nav ? 'opacity-0' : ''}`}></span>
                    <span className={`w-full h-0.5 bg-white transition-all duration-300 ${nav ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
            </button>

            {/* Mobile Menu */}
            <div
                className={`md:hidden fixed top-[80px] left-0 w-full h-[calc(100vh-80px)] bg-black/90 backdrop-blur-lg transition-transform duration-300 z-[9998] ${
                    nav ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className='flex flex-col justify-center items-center h-full space-y-7'>
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToSection(item.id)}
                            className={`text-3xl transition-colors duration-300 font-medium ${
                                activeSection === item.id ? 'text-accent' : 'text-gray-300 hover:text-accent'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <div className='relative flex flex-col items-center mt-2'>
                        <Button
                            href={RESUME_FILE}
                            download={RESUME_NAME}
                            className='font-medium'
                        >
                            <FaDownload />
                            Download Resume
                        </Button>
                        <FaHandPointUp className='text-accent text-3xl mt-3 animate-finger-point drop-shadow-[0_0_8px_rgb(var(--accent)/0.8)]' />
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
