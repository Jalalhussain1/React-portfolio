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
        <div id="work" className='w-full min-h-screen text-white pt-[80px] relative overflow-hidden'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 right-20 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            <div className='max-w-[1200px] mx-auto p-4 sm:p-8 relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-10 sm:mb-12 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        Featured <span className='text-accent'>Projects</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-accent mx-auto rounded-full mb-4 sm:mb-6'></div>
                    <p className='text-base sm:text-xl text-gray-200 max-w-2xl mx-auto px-4'>
                        Production platforms, mobile apps, and frontend projects built with modern web technologies
                    </p>
                </div>

                {/* Category Filter */}
                <div className='flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10'>
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 border ${
                                selectedCategory === category
                                    ? 'bg-accent text-accentContrast border-accent shadow-[0_0_15px_rgb(var(--accent)/0.4)]'
                                    : 'bg-black/40 text-gray-300 border-accent/30 hover:border-accent hover:text-accent'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className='grid md:grid-cols-2 gap-6 sm:gap-8'>
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.title}
                            className='group bg-black/40 rounded-xl overflow-hidden border border-accent/30 hover:border-accent hover-lift transition-all duration-300 animate-fade-in-up shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.45)] flex flex-col'
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >
                            {/* Project Visual */}
                            <div
                                className={`relative overflow-hidden h-44 sm:h-52 ${
                                    project.brandedImage || project.customBanner
                                        ? 'bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#082033] flex items-center justify-center pt-10'
                                        : ''
                                }`}
                            >
                                {project.brandedImage ? (
                                    <div className='relative z-10 mx-6 sm:mx-8 mb-2 w-[85%] max-w-[340px] bg-white rounded-2xl px-6 py-5 sm:px-8 sm:py-6 shadow-[0_0_30px_rgb(var(--accent)/0.25)] border border-white/20 group-hover:scale-105 transition-transform duration-500'>
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className='w-full h-12 sm:h-14 object-contain'
                                        />
                                    </div>
                                ) : project.customBanner ? (
                                    <div className='relative z-10 mx-6 w-[88%] max-w-[360px] rounded-2xl bg-black/50 border border-accent/40 px-5 py-4 text-center shadow-[0_0_25px_rgb(var(--accent)/0.2)] group-hover:scale-105 transition-transform duration-500'>
                                        <div className='flex items-center justify-center gap-2 text-accent text-lg sm:text-xl font-bold'>
                                            <FaChartLine />
                                            <span>{project.customBanner.label}</span>
                                        </div>
                                        <p className='text-xs sm:text-sm text-gray-300 mt-1'>
                                            {project.customBanner.subtitle}
                                        </p>
                                    </div>
                                ) : (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                                    />
                                )}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${
                                        project.brandedImage || project.customBanner
                                            ? 'opacity-20 group-hover:opacity-40'
                                            : 'opacity-0 group-hover:opacity-100'
                                    }`}
                                ></div>

                                {/* Category Badge */}
                                <div className='absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-wrap gap-2'>
                                    <span className='px-2.5 sm:px-3 py-1 bg-accent text-accentContrast text-xs sm:text-sm font-semibold rounded-full shadow-lg'>
                                        {project.category}
                                    </span>
                                    {project.platforms?.map((platform) => (
                                        <span
                                            key={platform}
                                            className='px-2.5 sm:px-3 py-1 bg-black/70 text-white text-xs sm:text-sm font-semibold rounded-full border border-accent/40'
                                        >
                                            {platform}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className='p-5 sm:p-6 flex-1 flex flex-col justify-between'>
                                <div>
                                    <h3 className='text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-accent transition-colors duration-300'>
                                        {project.title}
                                    </h3>

                                    <p className='text-gray-200 mb-4 leading-relaxed text-sm sm:text-base'>
                                        {project.description}
                                    </p>
                                </div>

                                <div>
                                    {/* Technologies Used */}
                                    <div className='mb-4 sm:mb-5'>
                                        <h4 className='text-xs sm:text-sm font-semibold text-accent mb-2 flex items-center'>
                                            <FaCode className='mr-2' />
                                            Technologies Used
                                        </h4>
                                        <div className='flex flex-wrap gap-1.5 sm:gap-2'>
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className='px-2.5 py-1 bg-white/5 text-gray-200 text-xs sm:text-sm rounded-full border border-accent/30 hover:border-accent hover:bg-accent/10 transition-colors duration-300'
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    {project.github || project.live ? (
                                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
                                            {project.github && (
                                                <Button
                                                    href={project.github}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    variant='dark'
                                                    size='sm'
                                                    className='flex-1 group/btn'
                                                >
                                                    <FaGithub className='group-hover/btn:scale-110 transition-transform duration-300' />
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
                                                        <FaMobileAlt className='group-hover/btn:scale-110 transition-transform duration-300' />
                                                    ) : (
                                                        <FaLaptop className='group-hover/btn:scale-110 transition-transform duration-300' />
                                                    )}
                                                    <span>Live Demo</span>
                                                </Button>
                                            )}
                                        </div>
                                    ) : (
                                        <div className='pt-2 border-t border-accent/15 text-xs text-gray-400'>
                                            Private / Proprietary Product Showcase
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className='text-center mt-12 sm:mt-16 animate-fade-in-up'>
                    <div className='bg-black/40 rounded-xl p-6 sm:p-8 border border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.2)]'>
                        <h3 className='text-xl sm:text-2xl font-bold text-white mb-4'>Interested in Working Together?</h3>
                        <p className='text-gray-200 mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base'>
                            I&apos;m always open to discussing new opportunities and exciting projects. Let&apos;s build something impactful together!
                        </p>
                        <Button
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            <span>Get In Touch</span>
                            <FaExternalLinkAlt />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Work;
