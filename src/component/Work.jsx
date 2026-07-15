import React from 'react';
import Work1 from '../assets/work1.png';
import Work2 from '../assets/work2.png';
import Work3 from '../assets/work3.png';
import Work4 from '../assets/work4.png';
import Workonnect from '../assets/work6.png';
import { FaGithub, FaExternalLinkAlt, FaCode, FaLaptop, FaMobileAlt } from 'react-icons/fa';
import Button from './Button';

function Work() {
    const projects = [
        {
            image: Workonnect,
            title: "HRMS Web Platform",
            description: "Worked as a Frontend Developer on an HRMS (Human Resource Management System), where I developed responsive user interfaces and integrated REST APIs. I worked on key HRMS modules including Employee Management, Department, Designation, Leave Management, and Employee Check-in/Check-out (Attendance). I also collaborated with the backend team to ensure smooth functionality and a seamless user experience.",
            technologies: ["React", "TypeScript", "MUI", "Axios", "Vite"],
            github: null,
            live: null,
            category: "Web",
            platforms: ["Web"],
            brandedImage: true
        },
        {
            image: Workonnect,
            title: "HRMS Mobile App",
            description: "Worked as a Frontend Developer on an HRMS (Human Resource Management System), where I developed responsive user interfaces and integrated REST APIs. I worked on key HRMS modules including Employee Management, Department, Designation, Leave Management, and Employee Check-in/Check-out (Attendance). I also collaborated with the backend team to ensure smooth functionality and a seamless user experience.",
            technologies: ["React Native", "TypeScript", "React Navigation", "AsyncStorage"],
            github: null,
            live: null,
            category: "Mobile",
            platforms: ["Android", "iOS"],
            brandedImage: true
        },
        {
            image: Work1,
            title: "GitHub Repository Search",
            description: "A dynamic web application that allows users to search and explore GitHub repositories. Built with JavaScript, featuring real-time search functionality and responsive design.",
            technologies: ["JavaScript", "HTML", "CSS", "GitHub API"],
            github: "https://github.com/Jalalhussain1/github-repo-Search",
            live: "https://jalalhussain1.github.io/github-repo-Search/",
            category: "Frontend"
        },
        {
            image: Work2,
            title: "Bootstrap Portfolio",
            description: "A modern, responsive portfolio website built with Bootstrap framework. Features clean design, smooth animations, and mobile-first approach.",
            technologies: ["Bootstrap", "HTML", "CSS", "JavaScript"],
            github: "https://github.com/Jalalhussain1/bootstrap",
            live: "https://jalalhussain1.github.io/bootstrap/",
            category: "Frontend"
        },
        {
            image: Work3,
            title: "JavaScript Stack Application",
            description: "A full-stack JavaScript application demonstrating modern web development practices. Features user authentication, data management, and responsive UI.",
            technologies: ["JavaScript", "Node.js", "Express", "MongoDB"],
            github: "https://github.com/username/project3",
            live: "https://live-link3.com",
            category: "Full-Stack"
        },
        {
            image: Work4,
            title: "API Integration Project",
            description: "A comprehensive project showcasing API integration and data handling. Demonstrates RESTful API consumption and dynamic content rendering.",
            technologies: ["JavaScript", "REST APIs", "HTML", "CSS"],
            github: "https://github.com/Jalalhussain1/Api-Calling.git",
            live: "https://jalalhussain1.github.io/Api-Calling/",
            category: "Frontend"
        },
    ];

    return (
        <div id="work" className='w-full min-h-screen text-white pt-[80px] relative overflow-hidden'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 right-20 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            <div className='max-w-[1200px] mx-auto p-4 sm:p-8 relative z-10'>
                {/* Header Section */}
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        Featured <span className='text-[#0ef]'>Projects</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-[#0ef] mx-auto rounded-full mb-4 sm:mb-6'></div>
                    <p className='text-base sm:text-xl white max-w-2xl mx-auto px-4'>
                        A showcase of my recent work, demonstrating my skills in frontend development and problem-solving
                    </p>
                </div>

                {/* Projects Grid */}
                <div className='grid md:grid-cols-2 gap-6 sm:gap-8'>
                    {projects.map((project, index) => (
                        <div 
                            key={index} 
                            className='group bg-transparent rounded-xl overflow-hidden border border-[#0ef]/30 hover:border-[#0ef] hover-lift transition-all duration-300 animate-fade-in-up shadow-[0_0_20px_rgba(0,238,255,0.3)] hover:shadow-[0_0_30px_rgba(0,238,255,0.5)]'
                            style={{animationDelay: `${index * 0.1}s`}}
                        >
                            {/* Project Image */}
                            <div className={`relative overflow-hidden h-44 sm:h-52 ${
                                project.brandedImage
                                    ? 'bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#082033] flex items-center justify-center pt-12 sm:pt-14'
                                    : ''
                            }`}>
                                {project.brandedImage ? (
                                    <div className='relative z-10 mx-6 sm:mx-8 mb-4 w-[85%] max-w-[340px] bg-white rounded-2xl px-6 py-5 sm:px-8 sm:py-6 shadow-[0_0_30px_rgba(0,238,255,0.25)] border border-white/20 group-hover:scale-105 transition-transform duration-500'>
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className='w-full h-12 sm:h-14 object-contain' 
                                        />
                                    </div>
                                ) : (
                                    <img 
                                        src={project.image} 
                                        alt={project.title} 
                                        className='w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500' 
                                    />
                                )}
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${project.brandedImage ? 'opacity-20 group-hover:opacity-40' : 'opacity-0 group-hover:opacity-100'}`}></div>
                                
                                {/* Category Badge */}
                                <div className='absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-wrap gap-2'>
                                    <span className='px-2 sm:px-3 py-1 bg-[#0ef] text-black text-xs sm:text-sm font-semibold rounded-full shadow-lg'>
                                        {project.category}
                                    </span>
                                    {project.platforms?.map((platform) => (
                                        <span
                                            key={platform}
                                            className='px-2 sm:px-3 py-1 bg-black/70 text-white text-xs sm:text-sm font-semibold rounded-full border border-[#0ef]/40'
                                        >
                                            {platform}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className='p-4 sm:p-6'>
                                <h3 className='text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-[#0ef] transition-colors duration-300'>
                                    {project.title}
                                </h3>
                                
                                <p className='text-white mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base'>
                                    {project.description}
                                </p>

                                {/* Technologies Used */}
                                <div className='mb-4 sm:mb-6'>
                                    <h4 className='text-xs sm:text-sm font-semibold text-[#0ef] mb-2 flex items-center'>
                                        <FaCode className='mr-2' />
                                        Technologies Used
                                    </h4>
                                    <div className='flex flex-wrap gap-1 sm:gap-2'>
                                        {project.technologies.map((tech, techIndex) => (
                                            <span 
                                                key={techIndex} 
                                                className='px-2 sm:px-3 py-1 bg-transparent text-white text-xs sm:text-sm rounded-full border border-[#0ef]/30 hover:border-[#0ef] hover:bg-[#0ef]/10 transition-colors duration-300 shadow-[0_0_10px_rgba(0,238,255,0.2)]'
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                {(project.github || project.live) && (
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
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className='text-center mt-12 sm:mt-16 animate-fade-in-up'>
                    <div className='bg-transparent rounded-xl p-6 sm:p-8 border border-[#0ef]/30 shadow-[0_0_20px_rgba(0,238,255,0.3)]'>
                        <h3 className='text-xl sm:text-2xl font-bold text-white mb-4'>Interested in Working Together?</h3>
                        <p className='text-white mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base'>
                            I'm always open to discussing new opportunities and exciting projects. 
                            Let's create something amazing together!
                        </p>
                        <Button
                            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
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
