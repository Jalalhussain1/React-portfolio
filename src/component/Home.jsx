import { FaGithub, FaLinkedin, FaArrowDown, FaRocket, FaDownload } from 'react-icons/fa';
import Button from './Button';

const CORE_STACK = ['React', 'React Native', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'];

function Home() {
    return (
        <div id="home" className='w-full min-h-screen relative overflow-hidden flex items-center justify-center'>
            {/* Background Pattern */}
            <div className='absolute inset-0 opacity-5'>
                <div className='absolute top-20 left-20 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-xl animate-pulse'></div>
                <div className='absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000'></div>
            </div>

            {/* Main Content */}
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10 mt-20 sm:mt-24 md:mt-28 mb-8 sm:mb-12 md:mb-16'>
                <div className='grid xl:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center w-full'>
                    {/* Left Content */}
                    <div className='space-y-6 sm:space-y-7 text-center xl:text-left order-1'>
                        {/* Availability Badge */}
                        <div className='flex justify-center xl:justify-start'>
                            <span className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-accent/10 text-accent border border-accent/40 shadow-[0_0_15px_rgb(var(--accent)/0.2)]'>
                                <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse'></span>
                                Available for Remote &amp; Full-Time Roles
                            </span>
                        </div>

                        <div className='space-y-3 sm:space-y-5'>
                            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight'>
                                Hi, I&apos;m <span className='text-accent'>Jalal Hussain</span>
                            </h1>
                            <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-300'>
                                Frontend &amp; React Native Developer
                            </h2>
                            <p className='text-base sm:text-lg text-gray-200 max-w-xl mx-auto xl:mx-0 leading-relaxed'>
                                Building fast, scalable web and mobile applications with clean UI architecture, REST API integrations, and production-ready code.
                            </p>
                        </div>

                        {/* Core Stack Pills */}
                        <div className='flex flex-wrap gap-2 justify-center xl:justify-start'>
                            {CORE_STACK.map((tech) => (
                                <span
                                    key={tech}
                                    className='px-3 py-1 text-xs sm:text-sm rounded-full bg-black/40 text-gray-200 border border-accent/30 hover:border-accent hover:text-accent transition-colors duration-300'
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Call to Action Buttons */}
                        <div className='flex flex-col sm:flex-row gap-4 sm:gap-5 pt-2 sm:pt-4 justify-center xl:justify-start'>
                            <Button
                                size="lg"
                                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <span>View My Work</span>
                                <FaArrowDown className='animate-bounce text-sm sm:text-base' />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                <span>Get In Touch</span>
                                <FaRocket className='text-sm sm:text-base' />
                            </Button>
                            <Button
                                variant="dark"
                                size="lg"
                                href="/Jalal_Hussain_Resume.pdf"
                                download="Jalal_Hussain_Resume.pdf"
                            >
                                <FaDownload className='text-sm sm:text-base' />
                                <span>Resume</span>
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className='grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-4 sm:pt-6 border-t border-accent/20'>
                            <div className='text-center xl:text-left'>
                                <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-accent'>2+</div>
                                <div className='text-xs sm:text-sm md:text-base text-gray-300'>Years Experience</div>
                            </div>
                            <div className='text-center xl:text-left'>
                                <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-accent'>10+</div>
                                <div className='text-xs sm:text-sm md:text-base text-gray-300'>Projects Built</div>
                            </div>
                            <div className='text-center xl:text-left'>
                                <div className='text-2xl sm:text-3xl md:text-4xl font-bold text-accent'>Web &amp; Mobile</div>
                                <div className='text-xs sm:text-sm md:text-base text-gray-300'>Production Focus</div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className='flex justify-center xl:justify-start space-x-4 sm:space-x-5 pt-2'>
                            <a
                                href="https://github.com/Jalalhussain1"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Profile"
                                className='w-12 h-12 sm:w-14 sm:h-14 bg-transparent rounded-lg flex items-center justify-center border-2 border-accent/30 hover:border-accent hover:bg-accent/10 transition-all duration-300 shadow-[0_0_10px_rgb(var(--accent)/0.2)] group'
                            >
                                <FaGithub className='text-gray-300 group-hover:text-accent transition-colors duration-300 text-xl sm:text-2xl' />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/jalal-hussain-9b13262b1/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn Profile"
                                className='w-12 h-12 sm:w-14 sm:h-14 bg-transparent rounded-lg flex items-center justify-center border-2 border-accent/30 hover:border-accent hover:bg-accent/10 transition-all duration-300 shadow-[0_0_10px_rgb(var(--accent)/0.2)] group'
                            >
                                <FaLinkedin className='text-gray-300 group-hover:text-accent transition-colors duration-300 text-xl sm:text-2xl' />
                            </a>
                        </div>
                    </div>

                    {/* Right Content - Animated Code Blocks */}
                    <div className='animate-fade-in-right order-2 mb-8 lg:mb-0'>
                        <div className='relative space-y-4 sm:space-y-6'>
                            {/* Code Block 1 */}
                            <div className='bg-black/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 md:p-6 border-2 border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.3)] animate-float'>
                                <div className='flex items-center space-x-2 mb-3 sm:mb-4'>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-red-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-yellow-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-green-500 rounded-full'></div>
                                </div>
                                <div className='space-y-2 text-sm sm:text-base'>
                                    <div className='text-accent font-mono'>const developer = {`{`}</div>
                                    <div className='text-gray-300 ml-4 sm:ml-6 font-mono'>name: <span className='text-accent'>&apos;Jalal Hussain&apos;</span>,</div>
                                    <div className='text-gray-300 ml-4 sm:ml-6 font-mono'>role: <span className='text-accent'>&apos;Frontend &amp; Mobile Developer&apos;</span>,</div>
                                    <div className='text-gray-300 ml-4 sm:ml-6 font-mono'>stack: <span className='text-accent'>[&apos;React&apos;, &apos;React Native&apos;, &apos;TypeScript&apos;]</span></div>
                                    <div className='text-accent font-mono'>{`}`};</div>
                                </div>
                            </div>

                            {/* Code Block 2 */}
                            <div className='bg-black/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 md:p-6 border-2 border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.3)] animate-float' style={{ animationDelay: '0.5s' }}>
                                <div className='flex items-center space-x-2 mb-3 sm:mb-4'>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-red-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-yellow-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-green-500 rounded-full'></div>
                                </div>
                                <div className='space-y-2 text-sm sm:text-base'>
                                    <div className='text-accent font-mono'>function buildProduct(idea) {`{`}</div>
                                    <div className='text-gray-300 ml-4 sm:ml-6 font-mono'>return cleanUI(idea) + fastAPIs();</div>
                                    <div className='text-accent font-mono'>{`}`}</div>
                                </div>
                            </div>

                            {/* Code Block 3 */}
                            <div className='bg-black/40 backdrop-blur-sm rounded-lg p-4 sm:p-5 md:p-6 border-2 border-accent/30 shadow-[0_0_20px_rgb(var(--accent)/0.3)] animate-float' style={{ animationDelay: '1s' }}>
                                <div className='flex items-center space-x-2 mb-3 sm:mb-4'>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-red-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-yellow-500 rounded-full'></div>
                                    <div className='w-3 h-3 sm:w-3.5 sm:h-3.5 bg-green-500 rounded-full'></div>
                                </div>
                                <div className='space-y-2 text-sm sm:text-base'>
                                    <div className='text-accent font-mono'>if (team.needsFrontendEngineer) {`{`}</div>
                                    <div className='text-gray-300 ml-4 sm:ml-6 font-mono'>connect(<span className='text-accent'>&apos;hussainjalalcs@gmail.com&apos;</span>);</div>
                                    <div className='text-accent font-mono'>{`}`}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className='absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce'>
                <FaArrowDown className='text-accent text-xl sm:text-2xl' />
            </div>
        </div>
    );
}

export default Home;
