import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaGithub, FaLinkedin } from 'react-icons/fa';
import Button from './Button';

function Contact() {
    const form = useRef();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');
        setSuccess(false);

        if (!form.current.to_name.value || !form.current.from_name.value || !form.current.message.value) {
            setError('Please fill in all fields before submitting.');
            setIsSubmitting(false);
            return;
        }

        emailjs
            .sendForm('service_oo22pcc', 'template_9p4nph4', form.current, 'VmxA3imQIGZswT7-u')
            .then(
                () => {
                    setSuccess(true);
                    form.current.reset();
                    setIsSubmitting(false);
                },
                () => {
                    setError('Failed to send message. Please try again.');
                    setIsSubmitting(false);
                }
            );
    };

    const contactCards = [
        {
            icon: <FaEnvelope className='text-accentContrast text-base' />,
            label: 'Email',
            value: 'hussainjalalcs@gmail.com',
        },
        {
            icon: <FaMapMarkerAlt className='text-accentContrast text-base' />,
            label: 'Location',
            value: 'Available for remote work worldwide',
        },
        {
            icon: <FaPhone className='text-accentContrast text-base' />,
            label: 'Response Time',
            value: 'Usually within 24 hours',
        },
    ];

    return (
        <section id="contact" className='w-full py-20 sm:py-24 relative'>
            <div className='max-w-[1200px] mx-auto px-4 sm:px-6 w-full relative z-10'>
                <div className='grid lg:grid-cols-12 gap-10 lg:gap-12 items-start'>
                    {/* Left Side - Contact Info */}
                    <div className='lg:col-span-5 space-y-6 animate-fade-in-left'>
                        <div className='space-y-3'>
                            <span className='inline-block text-xs font-mono uppercase tracking-widest text-accent'>
                                Contact
                            </span>
                            <h2 className='font-display text-3xl sm:text-5xl font-bold text-white'>
                                Let&apos;s <span className='text-accent'>Connect</span>
                            </h2>
                            <p className='text-sm sm:text-base text-gray-400 leading-relaxed'>
                                I&apos;m always interested in hearing about new opportunities and exciting projects. Whether you have a question or want to collaborate, I&apos;ll get back to you promptly.
                            </p>
                        </div>

                        {/* Contact Information */}
                        <div className='space-y-3.5'>
                            {contactCards.map((item) => (
                                <div
                                    key={item.label}
                                    className='flex items-center space-x-4 p-4 bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/10 hover:border-accent/40 transition-colors duration-200'
                                >
                                    <div className='w-10 h-10 bg-accent rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_6px_18px_-6px_rgb(var(--accent)/0.5)]'>
                                        {item.icon}
                                    </div>
                                    <div className='min-w-0'>
                                        <h3 className='text-xs font-mono uppercase tracking-wider text-gray-400'>{item.label}</h3>
                                        <p className='text-white text-sm sm:text-base font-medium break-all'>{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className='pt-2'>
                            <h3 className='text-xs font-mono uppercase tracking-wider text-gray-400 mb-3'>Profiles</h3>
                            <div className='flex space-x-3'>
                                <a
                                    href="https://github.com/Jalalhussain1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub Profile"
                                    className='w-11 h-11 bg-white/[0.04] rounded-xl flex items-center justify-center border border-white/10 text-gray-300 hover:text-accent hover:border-accent/60 transition-all duration-200'
                                >
                                    <FaGithub className='text-lg' />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/jalal-hussain-9b13262b1/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn Profile"
                                    className='w-11 h-11 bg-white/[0.04] rounded-xl flex items-center justify-center border border-white/10 text-gray-300 hover:text-accent hover:border-accent/60 transition-all duration-200'
                                >
                                    <FaLinkedin className='text-lg' />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form */}
                    <div className='lg:col-span-7 animate-fade-in-right'>
                        <form
                            ref={form}
                            onSubmit={sendEmail}
                            className='space-y-5 bg-white/[0.03] backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl'
                        >
                            <div>
                                <h3 className='font-display text-xl sm:text-2xl font-bold text-white mb-1'>
                                    Send Me a Message
                                </h3>
                                <p className='text-gray-400 text-sm'>I&apos;d love to hear from you.</p>
                            </div>

                            {error && (
                                <div className='bg-red-500/10 border border-red-500/30 rounded-xl p-3.5'>
                                    <p className="text-red-300 text-sm">{error}</p>
                                </div>
                            )}

                            {success && (
                                <div className='bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3.5'>
                                    <div className='flex items-center space-x-2'>
                                        <FaCheckCircle className='text-emerald-400' />
                                        <p className="text-emerald-300 text-sm">
                                            Message sent successfully! I&apos;ll get back to you soon.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className='space-y-4'>
                                <div>
                                    <label className='block text-gray-300 text-xs font-mono uppercase tracking-wider mb-2'>
                                        Name
                                    </label>
                                    <input
                                        className='w-full bg-[#060913]/60 border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-sm sm:text-base'
                                        type="text"
                                        placeholder='Your name'
                                        name='to_name'
                                    />
                                </div>

                                <div>
                                    <label className='block text-gray-300 text-xs font-mono uppercase tracking-wider mb-2'>
                                        Email
                                    </label>
                                    <input
                                        className='w-full bg-[#060913]/60 border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 text-sm sm:text-base'
                                        type="email"
                                        placeholder='your.email@example.com'
                                        name='from_name'
                                    />
                                </div>

                                <div>
                                    <label className='block text-gray-300 text-xs font-mono uppercase tracking-wider mb-2'>
                                        Message
                                    </label>
                                    <textarea
                                        className='w-full bg-[#060913]/60 border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 resize-none text-sm sm:text-base'
                                        name="message"
                                        placeholder='Tell me about your project or opportunity...'
                                        rows="5"
                                    />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                fullWidth
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className='spinner'></div>
                                        <span>Sending...</span>
                                    </>
                                ) : (
                                    <>
                                        <FaPaperPlane className='text-sm' />
                                        <span>Send Message</span>
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
