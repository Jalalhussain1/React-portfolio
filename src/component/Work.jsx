import { useState } from 'react';
import Work1 from '../assets/work1.png';
import Work2 from '../assets/work2.png';
import Work3 from '../assets/work3.png';
import Work4 from '../assets/work4.png';
import Workonnect from '../assets/work6.png';
import { FaGithub, FaExternalLinkAlt, FaCode, FaLaptop, FaMobileAlt, FaChartLine } from 'react-icons/fa';
import Button from './Button';

const CATEGORIES = ['All', 'Web', 'Mobile', 'Full-Stack', 'Frontend'];

function Work() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const projects = [
        {
            image: Workonnect,
            title: 'HRMS Web Platform',
            description:
                'Enterprise Human Resource Management web portal built with React and TypeScript. Implemented responsive dashboards and REST API workflows for Employee Management, Departments, Designations, Leave Approvals, and Attendance tracking.',
            technologies: ['React', 'TypeScript', 'MUI', 'Axios', 'Vite'],
            github: null,
            live: null,
            category: 'Web',
            platforms: ['Web'],
            brandedImage: true,
        },
        {
            image: Workonnect,
            title: 'HRMS Mobile App',
            description:
                'Cross-platform Android and iOS HRMS application built with React Native and TypeScript. Delivered smooth mobile navigation, offline-ready AsyncStorage handling, leave requests, profile management, and daily Check-in/Check-out attendance.',
            technologies: ['React Native', 'TypeScript', 'React Navigation', 'AsyncStorage'],
            github: null,
            live: null,
            category: 'Mobile',
            platforms: ['Android', 'iOS'],
            brandedImage: true,
        },
        {
            image: null,
            title: 'SmartCashFlow',
            description:
                'Receivables management automation platform engineered to optimize collection rates and streamline financial operations — achieving 90%+ early receivables settlement and a 30% reduction in management overhead.',
            technologies: ['React.js', 'Material UI', 'Node.js', 'Express.js', 'PostgreSQL'],
            github: null,
            live: null,
            category: 'Full-Stack',
            platforms: ['Web', 'FinTech'],
            customBanner: {
                label: 'SmartCashFlow',
                subtitle: 'Automated Receivables & Cashflow Platform',
                metrics: ['90%+ Early Pay', '-30% Overhead'],
            },
        },
        {
            image: Work1,
            title: 'GitHub Repository Search',
            description:
                'A dynamic web application that allows users to search and explore GitHub repositories in real time using the GitHub REST API with a clean, responsive layout.',
            technologies: ['JavaScript', 'HTML', 'CSS', 'GitHub API'],
            github: 'https://github.com/Jalalhussain1/github-repo-Search',
            live: 'https://jalalhussain1.github.io/github-repo-Search/',
            category: 'Frontend',
        },
        {
            image: Work3,
            title: 'Authentication & Stack App',
            description:
                'Full-stack JavaScript application demonstrating user sign-in/sign-up workflows, backend data persistence, and responsive form validation.',
            technologies: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
            github: null,
            live: null,
            category: 'Full-Stack',
        },
        {
            image: Work4,
            title: 'API Integration Explorer',
            description:
                'Interactive frontend project showcasing asynchronous RESTful API consumption, error handling, and dynamic content rendering.',
            technologies: ['JavaScript', 'REST APIs', 'HTML', 'CSS'],
            github: 'https://github.com/Jalalhussain1/Api-Calling.git',
            live: 'https://jalalhussain1.github.io/Api-Calling/',
            category: 'Frontend',
        },
        {
            image: Work2,
            title: 'Bootstrap Responsive Portfolio',
            description:
                'A mobile-first portfolio website built with Bootstrap, featuring clean grid architecture, smooth transitions, and responsive breakpoints.',
            technologies: ['Bootstrap', 'HTML', 'CSS', 'JavaScript'],
            github: 'https://github.com/Jalalhussain1/bootstrap',
            live: 'https://jalalhussain1.github.io/bootstrap/',
            category: 'Frontend',
        },
    ];

    const filteredProjects =
        selectedCategory === 'All'
            ? projects
            : projects.filter((project) => project.category === selectedCategory);

    return (
        <section id="work" className='w-full py-20 sm:py-24 text-white relative'>
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-10 sm:mb-12 animate-fade-in-up'>
                    <span className='inline-block text-xs font-mono uppercase tracking-widest text-accent mb-2'>
                        Selected Work
                    </span>
                    <h2 className='font-display text-3xl sm:text-5xl font-bold text-white mb-4'>
                        Featured <span className='text-accent'>Projects</span>
                    </h2>
                    <p className='text-base sm:text-lg text-gray-400 max-w-2xl mx-auto'>
                        Production platforms, mobile apps, and frontend projects built with modern web technologies
                    </p>
                </div>

                {/* Category Filter */}
                <div className='flex flex-wrap justify-center gap-2 mb-10'>
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                                selectedCategory === category
                                    ? 'bg-accent text-accentContrast border-accent shadow-[0_6px_20px_-6px_rgb(var(--accent)/0.5)]'
                                    : 'bg-white/[0.03] text-gray-300 border-white/10 hover:border-accent/50 hover:text-white'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className='grid md:grid-cols-2 gap-6'>
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.title}
                            className='group bg-white/[0.03] backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-accent/50 hover-lift transition-all duration-300 animate-fade-in-up hover:shadow-[0_14px_40px_-14px_rgb(var(--accent)/0.28)] flex flex-col'
                            style={{ animationDelay: `${index * 0.06}s` }}
                        >
                            {/* Project Visual */}
                            <div
                                className={`relative overflow-hidden h-48 sm:h-52 border-b border-white/10 ${
                                    project.brandedImage || project.customBanner
                                        ? 'bg-gradient-to-br from-[#0b1324] via-[#0f172a] to-[#080d1a] flex items-center justify-center pt-10'
                                        : 'bg-[#0b1120]'
                                }`}
                            >
                                {project.brandedImage ? (
                                    <div className='relative z-10 mx-6 w-[82%] max-w-[320px] bg-white rounded-2xl px-6 py-5 shadow-2xl border border-white/20 group-hover:scale-105 transition-transform duration-500'>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className='w-full h-11 sm:h-12 object-contain'
                                        />
                                    </div>
                                ) : project.customBanner ? (
                                    <div className='relative z-10 mx-6 w-[86%] max-w-[350px] rounded-2xl bg-[#060913]/75 backdrop-blur-md border border-white/15 px-5 py-4 text-center shadow-2xl group-hover:scale-105 transition-transform duration-500'>
                                        <div className='flex items-center justify-center gap-2 text-accent text-lg sm:text-xl font-display font-bold'>
                                            <FaChartLine />
                                            <span>{project.customBanner.label}</span>
                                        </div>
                                        <p className='text-xs text-gray-400 mt-1'>
                                            {project.customBanner.subtitle}
                                        </p>
                                        <div className='flex justify-center gap-2 mt-3'>
                                            {project.customBanner.metrics.map((metric) => (
                                                <span
                                                    key={metric}
                                                    className='px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-accent/10 text-accent border border-accent/25'
                                                >
                                                    {metric}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                    />
                                )}
                                <div className='absolute inset-0 bg-gradient-to-t from-[#060913]/70 via-transparent to-transparent opacity-60'></div>

                                {/* Category Badge */}
                                <div className='absolute top-3.5 left-3.5 flex flex-wrap gap-2'>
                                    <span className='px-3 py-1 bg-accent text-accentContrast text-xs font-semibold rounded-full shadow-md'>
                                        {project.category}
                                    </span>
                                    {project.platforms?.map((platform) => (
                                        <span
                                            key={platform}
                                            className='px-2.5 py-1 bg-[#060913]/80 backdrop-blur-md text-gray-200 text-xs font-medium rounded-full border border-white/15'
                                        >
                                            {platform}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className='p-6 flex-1 flex flex-col justify-between'>
                                <div>
                                    <h3 className='font-display text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-accent transition-colors duration-200'>
                                        {project.title}
                                    </h3>

                                    <p className='text-gray-300 mb-5 leading-relaxed text-sm sm:text-base'>
                                        {project.description}
                                    </p>
                                </div>

                                <div>
                                    {/* Technologies Used */}
                                    <div className='mb-5'>
                                        <h4 className='text-xs font-mono uppercase tracking-wider text-accent mb-2.5 flex items-center'>
                                            <FaCode className='mr-2' />
                                            Stack
                                        </h4>
                                        <div className='flex flex-wrap gap-1.5'>
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className='px-2.5 py-1 bg-white/[0.04] text-gray-300 text-xs font-mono rounded-lg border border-white/10'
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    {project.github || project.live ? (
                                        <div className='flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/10'>
                                            {project.github && (
                                                <Button
                                                    href={project.github}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    variant='dark'
                                                    size='sm'
                                                    className='flex-1 group/btn'
                                                >
                                                    <FaGithub className='group-hover/btn:scale-110 transition-transform duration-200' />
                                                    <span>View Code</span>
                                                </Button>
                                            )}
                                            {project.live && (
                                                <Button
                                                    href={project.live}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    size='sm'
                                                    className='flex-1 group/btn'
                                                >
                                                    {project.category === 'Mobile' ? (
                                                        <FaMobileAlt className='group-hover/btn:scale-110 transition-transform duration-200' />
                                                    ) : (
                                                        <FaLaptop className='group-hover/btn:scale-110 transition-transform duration-200' />
                                                    )}
                                                    <span>Live Demo</span>
                                                </Button>
                                            )}
                                        </div>
                                    ) : (
                                        <div className='pt-3 border-t border-white/10 text-xs font-mono text-gray-400'>
                                            Private / Proprietary Product Showcase
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className='text-center mt-14 animate-fade-in-up'>
                    <div className='bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10'>
                        <h3 className='font-display text-xl sm:text-2xl font-bold text-white mb-3'>
                            Interested in Working Together?
                        </h3>
                        <p className='text-gray-400 mb-6 max-w-2xl mx-auto text-sm sm:text-base'>
                            I&apos;m always open to discussing new opportunities and impactful software projects.
                        </p>
                        <Button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <span>Get In Touch</span>
                            <FaExternalLinkAlt className='text-xs' />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Work;
