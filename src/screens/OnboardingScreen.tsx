import { useState } from 'react';
import './OnboardingScreen.css';

interface OnboardingScreenProps {
    onComplete: () => void;
}

const onboardingSlides = [
    {
        id: 1,
        title: 'Find Love Your Way',
        description: 'Connect with like-minded people who share your interests and values',
        gradient: 'linear-gradient(135deg, #FF4B6E 0%, #E91E63 100%)',
        icon: '💕'
    },
    {
        id: 2,
        title: 'Smart Matching',
        description: 'Our advanced algorithm finds your perfect match based on compatibility',
        gradient: 'linear-gradient(135deg, #9C27B0 0%, #E91E63 100%)',
        icon: '✨'
    },
    {
        id: 3,
        title: 'Safe & Secure',
        description: 'Your privacy matters. Chat safely with verified profiles',
        gradient: 'linear-gradient(135deg, #FF6B35 0%, #FF4B6E 100%)',
        icon: '🛡️'
    }
];

const OnboardingScreen = ({ onComplete }: OnboardingScreenProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleNext = () => {
        if (currentSlide < onboardingSlides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onComplete();
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    const slide = onboardingSlides[currentSlide];

    return (
        <div className="onboarding-screen">
            {/* Skip Button */}
            <button className="skip-btn" onClick={handleSkip}>
                Skip
            </button>

            {/* Slide Content */}
            <div className="onboarding-content">
                <div
                    className="slide-icon-container animate-scale-in"
                    style={{ background: slide.gradient }}
                    key={slide.id}
                >
                    <span className="slide-icon">{slide.icon}</span>
                </div>

                <div className="slide-text animate-slide-up">
                    <h2 className="slide-title">{slide.title}</h2>
                    <p className="slide-description">{slide.description}</p>
                </div>
            </div>

            {/* Pagination Dots */}
            <div className="pagination-dots">
                {onboardingSlides.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Next Button */}
            <button className="btn btn-primary onboarding-btn" onClick={handleNext}>
                {currentSlide === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Background Decoration */}
            <div className="onboarding-bg">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
            </div>
        </div>
    );
};

export default OnboardingScreen;
