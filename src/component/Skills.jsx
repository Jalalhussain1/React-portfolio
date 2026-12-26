import HTML from '../assets/HTML.png';
import CSS from '../assets/CSS.png';
import JavaScript from '../assets/Javascript.png';
import GitHub from '../assets/GitHub.png';
import Node from '../assets/Node.png';
import Tailwind from '../assets/TailWind.png';
import Postgres from '../assets/Postgres.png';
import ReactIcon from '../assets/React.png';
import { FaCode, FaDatabase, FaTools } from 'react-icons/fa';
import ThreeGemOrb from './ThreeGemOrb';

function Skills() {
    const skillCategories = [
        {
            title: 'Frontend & Mobile Development',
            icon: <FaCode className='text-xl text-accent' />,
            skills: [
                { name: 'React', icon: ReactIcon, tier: 'Core Stack' },
                { name: 'React Native', icon: ReactIcon, tier: 'Production' },
                { name: 'JavaScript', icon: JavaScript, tier: 'Core Stack' },
                { name: 'Tailwind CSS', icon: Tailwind, tier: 'Core Stack' },
                { name: 'HTML5', icon: HTML, tier: 'Core Stack' },
                { name: 'CSS3', icon: CSS, tier: 'Core Stack' },
            ],
        },
        {
            title: 'Backend & Databases',
            icon: <FaDatabase className='text-xl text-accent' />,
            skills: [
                { name: 'Node.js', icon: Node, tier: 'Production' },
                { name: 'PostgreSQL', icon: Postgres, tier: 'Production' },
            ],
        },
        {
            title: 'Tools & Version Control',
            icon: <FaTools className='text-xl text-accent' />,
            skills: [
                { name: 'Git & GitHub', icon: GitHub, tier: 'Daily Use' },
            ],
        },
    ];

    return (
        <section id="skills" className='w-full py-20 sm:py-24 text-gray-300 relative'>
            <div className='max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-10'>
                {/* Heading */}
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <span className='inline-block text-xs font-mono uppercase tracking-widest text-accent mb-2'>
                        Tech Stack
                    </span>
                    <h2 className='font-display text-3xl sm:text-5xl font-bold text-white mb-4'>
                        Technical <span className='text-accent'>Skills</span>
                    </h2>
                    <p className='text-base sm:text-lg text-gray-400 max-w-2xl mx-auto'>
                        Production technologies and frameworks I use to design, build, and ship web &amp; mobile products
                    </p>
                </div>

                {/* Skills Categories */}
                <div className='space-y-10'>
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={category.title} className='animate-fade-in-up' style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                            <div className='flex items-center space-x-3 mb-5'>
                                <div className='w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center'>
                                    {category.icon}
                                </div>
                                <h3 className='font-display text-xl sm:text-2xl font-bold text-white'>{category.title}</h3>
                            </div>

                            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4'>
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className='group bg-white/[0.03] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-accent/50 hover-lift hover:shadow-[0_12px_36px_-14px_rgb(var(--accent)/0.28)] flex flex-col items-center justify-between space-y-3'
                                    >
                                        <img
                                            src={skill.icon}
                                            alt={`${skill.name} icon`}
                                            className='w-11 h-11 sm:w-12 sm:h-12 object-contain group-hover:scale-110 transition-transform duration-300'
                                        />
                                        <div className='text-center space-y-1.5'>
                                            <h4 className='text-sm font-semibold text-white'>{skill.name}</h4>
                                            <span className='inline-block px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-accent/10 text-accent border border-accent/25'>
                                                {skill.tier}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Skills + Currently Exploring Bento */}
                <div className='grid lg:grid-cols-12 gap-6 mt-12 animate-fade-in-up'>
                    <div className='lg:col-span-8 bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 border border-white/10'>
                        <h3 className='font-display text-lg sm:text-xl font-bold text-white mb-4'>
                            Additional Technologies &amp; Engineering Practices
                        </h3>
                        <div className='grid grid-cols-2 sm:grid-cols-3 gap-2.5'>
                            {[
                                'TypeScript',
                                'Material UI (MUI)',
                                'Express.js',
                                'RESTful APIs',
                                'Bootstrap',
                                'SCSS',
                                'MySQL',
                                'MongoDB',
                                'Python',
                                'Figma',
                                'Agile / Scrum',
                                'Code Reviews & Debugging',
                            ].map((skill) => (
                                <div
                                    key={skill}
                                    className='flex items-center space-x-2.5 px-3 py-2 bg-white/[0.03] rounded-xl hover:bg-accent/10 transition-colors duration-200 border border-white/[0.06] hover:border-accent/40'
                                >
                                    <span className='w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0'></span>
                                    <span className='text-gray-200 text-xs sm:text-sm font-medium'>{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='lg:col-span-4 bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between gap-4'>
                        <div>
                            <div className='flex items-center justify-between mb-2'>
                                <h3 className='font-display text-lg sm:text-xl font-bold text-white'>
                                    Currently Exploring
                                </h3>
                                <span className='text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/25'>
                                    Interactive 3D
                                </span>
                            </div>
                            <p className='text-gray-400 text-xs sm:text-sm leading-relaxed'>
                                Expanding into WebGL / Three.js, modern React meta-frameworks, and cloud deployment. Drag the 3D gem below.
                            </p>
                        </div>
                        <ThreeGemOrb className='w-full h-36 rounded-xl bg-white/[0.02] border border-white/[0.06]' />
                        <div className='flex flex-wrap gap-2'>
                            {['Three.js', 'Next.js', 'AWS', 'Docker', 'GraphQL'].map((tech) => (
                                <span
                                    key={tech}
                                    className='px-3.5 py-1.5 rounded-xl bg-white/[0.04] text-gray-200 border border-white/10 hover:border-accent/50 hover:text-accent transition-colors duration-200 text-xs sm:text-sm font-mono'
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
