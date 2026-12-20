import HTML from '../assets/HTML.png';
import CSS from '../assets/CSS.png';
import JavaScript from '../assets/Javascript.png';
import GitHub from '../assets/GitHub.png';
import Node from '../assets/Node.png';
import Tailwind from '../assets/TailWind.png';
import Postgres from '../assets/Postgres.png';
import ReactIcon from '../assets/React.png';
import { FaCode, FaDatabase, FaTools } from 'react-icons/fa';

function Skills() {
    const skillCategories = [
        {
            title: 'Frontend & Mobile Development',
            icon: <FaCode className='text-2xl sm:text-3xl text-accent' />,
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
            icon: <FaDatabase className='text-2xl sm:text-3xl text-accent' />,
            skills: [
                { name: 'Node.js', icon: Node, tier: 'Production' },
                { name: 'PostgreSQL', icon: Postgres, tier: 'Production' },
            ],
        },
        {
            title: 'Tools & Version Control',
            icon: <FaTools className='text-2xl sm:text-3xl text-accent' />,
            skills: [
                { name: 'Git & GitHub', icon: GitHub, tier: 'Daily Use' },
            ],
        },
    ];

    return (
        <div id="skills" className='w-full min-h-screen pt-[80px] flex justify-center items-center p-4 text-gray-300 relative overflow-hidden'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            {/* Main Container */}
            <div className='max-w-[1200px] w-full mx-auto relative z-10'>
                {/* Heading */}
                <div className='text-center mb-12 sm:mb-16 animate-fade-in-up'>
                    <h2 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4'>
                        Technical <span className='text-accent'>Skills</span>
                    </h2>
                    <div className='w-20 sm:w-24 h-1 bg-accent mx-auto rounded-full mb-4 sm:mb-6'></div>
                    <p className='text-base sm:text-xl text-gray-200 max-w-2xl mx-auto px-4'>
                        Production technologies and frameworks I use to design, build, and ship web &amp; mobile products
                    </p>
                </div>

                {/* Skills Categories */}
                <div className='space-y-10 sm:space-y-12'>
                    {skillCategories.map((category, categoryIndex) => (
                        <div key={category.title} className='animate-fade-in-up' style={{ animationDelay: `${categoryIndex * 0.15}s` }}>
                            <div className='flex items-center space-x-3 sm:space-x-4 mb-6'>
                                {category.icon}
                                <h3 className='text-xl sm:text-3xl font-bold text-white'>{category.title}</h3>
                            </div>

                            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5'>
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        className='group bg-black/40 rounded-xl p-4 sm:p-5 border border-accent/30 hover:border-accent hover-lift transition-all duration-300 shadow-[0_0_20px_rgb(var(--accent)/0.2)] hover:shadow-[0_0_30px_rgb(var(--accent)/0.45)] flex flex-col items-center justify-between space-y-3'
                                    >
                                        <img
                                            src={skill.icon}
                                            alt={`${skill.name} icon`}
                                            className='w-12 h-12 sm:w-14 sm:h-14 object-contain group-hover:scale-110 transition-transform duration-300'
                                        />
                                        <div className='text-center space-y-1.5'>
                                            <h4 className='text-sm sm:text-base font-semibold text-white'>{skill.name}</h4>
                                            <span className='inline-block px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-accent/15 text-accent border border-accent/30'>
                                                {skill.tier}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Skills Section */}
                <div className='mt-12 sm:mt-16 animate-fade-in-up'>
                    <div className='bg-black/40 rounded-xl p-6 sm:p-8 border border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.2)]'>
                        <h3 className='text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center'>
                            Additional Technologies &amp; Engineering Practices
                        </h3>
                        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4'>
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
                                    className='flex items-center space-x-2.5 p-2.5 sm:p-3 bg-white/5 rounded-lg hover:bg-accent/10 transition-colors duration-300 border border-accent/20 hover:border-accent/50'
                                >
                                    <div className='w-2 h-2 bg-accent rounded-full flex-shrink-0'></div>
                                    <span className='text-gray-200 text-xs sm:text-sm font-medium'>{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Learning Section */}
                <div className='mt-10 sm:mt-12 text-center animate-fade-in-up'>
                    <div className='bg-black/40 rounded-xl p-6 sm:p-8 border border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.2)]'>
                        <h3 className='text-xl sm:text-2xl font-bold text-white mb-3'>Currently Exploring</h3>
                        <p className='text-gray-300 mb-5 text-sm sm:text-base max-w-xl mx-auto'>
                            Continuously expanding my toolkit across cloud infrastructure, modern React meta-frameworks, and API design.
                        </p>
                        <div className='flex flex-wrap justify-center gap-3 sm:gap-4'>
                            {['Next.js', 'AWS', 'Docker', 'GraphQL'].map((tech) => (
                                <span
                                    key={tech}
                                    className='px-4 py-1.5 bg-transparent rounded-full text-white border border-accent/30 hover:border-accent hover:bg-accent/10 transition-colors duration-300 text-sm shadow-[0_0_10px_rgb(var(--accent)/0.15)]'
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Skills;
