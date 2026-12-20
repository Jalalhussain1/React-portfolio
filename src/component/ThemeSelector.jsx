import { useEffect, useRef, useState } from 'react';
import { FaCheck, FaChevronDown } from 'react-icons/fa';
import { GEM_THEMES, applyTheme, getThemeById, loadSavedThemeId } from '../data/themes';

function renderThemeDot(theme, sizeClass = 'w-3.5 h-3.5') {
    if (theme.splitDot) {
        return (
            <span
                className={`${sizeClass} rounded-full inline-block flex-shrink-0 border border-gray-300 shadow-sm`}
                style={{
                    background: `linear-gradient(90deg, ${theme.splitDot[0]} 50%, ${theme.splitDot[1]} 50%)`,
                }}
            />
        );
    }

    return (
        <span
            className={`${sizeClass} rounded-full inline-block flex-shrink-0 shadow-sm`}
            style={{ backgroundColor: theme.dot }}
        />
    );
}

function ThemeSelector() {
    const [selectedId, setSelectedId] = useState(() => loadSavedThemeId());
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    const activeTheme = getThemeById(selectedId);

    useEffect(() => {
        applyTheme(selectedId);
    }, [selectedId]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const handleSelectTheme = (themeId) => {
        setSelectedId(themeId);
        applyTheme(themeId);
        setIsOpen(false);
    };

    return (
        <div ref={containerRef} className='relative'>
            {/* Trigger Button next to Jalal Hussain */}
            <button
                type='button'
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-label='Select portfolio color theme'
                className='flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-accent/30 hover:border-accent text-xs sm:text-sm font-medium text-white transition-all duration-200 shadow-[0_0_12px_rgb(var(--accent)/0.15)]'
            >
                {renderThemeDot(activeTheme, 'w-3 h-3')}
                <span className='hidden sm:inline text-gray-200'>{activeTheme.name}</span>
                <FaChevronDown
                    className={`text-[10px] text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                />
            </button>

            {/* Gemstone Color Modal Dropdown */}
            {isOpen && (
                <div
                    role='menu'
                    aria-label='Color themes'
                    className='absolute left-0 top-full mt-2.5 w-64 sm:w-72 rounded-2xl bg-white/95 backdrop-blur-xl text-gray-800 shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-gray-200/80 p-2 z-[10000] animate-fade-in-up'
                >
                    <div className='px-3 py-1.5 mb-1 flex items-center justify-between border-b border-gray-200/80'>
                        <span className='text-[11px] font-semibold uppercase tracking-wider text-gray-500'>
                            Color Palette
                        </span>
                        <span className='text-[11px] font-medium text-gray-400'>
                            {activeTheme.name}
                        </span>
                    </div>

                    <div className='space-y-0.5 max-h-[65vh] overflow-y-auto'>
                        {GEM_THEMES.map((theme) => {
                            const isSelected = theme.id === selectedId;
                            return (
                                <button
                                    key={theme.id}
                                    type='button'
                                    role='menuitemradio'
                                    aria-checked={isSelected}
                                    onClick={() => handleSelectTheme(theme.id)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all duration-150 ${
                                        isSelected
                                            ? 'bg-gray-100 text-gray-950 font-semibold shadow-sm'
                                            : 'text-gray-700 hover:bg-gray-100/70 hover:text-gray-950'
                                    }`}
                                >
                                    <span className='flex items-center gap-2.5 min-w-0'>
                                        {renderThemeDot(theme)}
                                        <span className='text-xs sm:text-sm truncate'>
                                            <span className='font-medium'>{theme.name}</span>
                                            <span className='text-gray-400 mx-1'>·</span>
                                            <span className='text-gray-500 font-normal'>{theme.subtitle}</span>
                                        </span>
                                    </span>

                                    {isSelected && (
                                        <FaCheck className='text-[11px] text-gray-700 flex-shrink-0 ml-2' />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ThemeSelector;
