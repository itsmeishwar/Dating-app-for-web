import { useEffect, useState } from 'react';
import './SplashScreen.css';

interface SplashScreenProps {
    onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
    const [animationPhase, setAnimationPhase] = useState(0);

    useEffect(() => {
        // Phase 1: Heart animation
        const timer1 = setTimeout(() => setAnimationPhase(1), 500);

        // Phase 2: Text fade in
        const timer2 = setTimeout(() => setAnimationPhase(2), 1500);

        // Phase 3: Complete and navigate
        const timer3 = setTimeout(() => {
            onComplete();
        }, 3500);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onComplete]);

    return (
        <div className="splash-screen">
            <div className="splash-content">
                {/* Animated Heart */}
                <div className={`heart-container ${animationPhase >= 1 ? 'active' : ''}`}>
                    <svg className="heart-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#FF4B6E" />
                                <stop offset="100%" stopColor="#E91E63" />
                            </linearGradient>
                            <filter id="glow">
                                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* Pulsing rings */}
                        <g className="heart-rings">
                            <path className="heart-ring ring-1" d="M100,40 C60,10 20,30 20,70 C20,110 60,140 100,180 C140,140 180,110 180,70 C180,30 140,10 100,40 Z"
                                fill="none" stroke="url(#heartGradient)" strokeWidth="2" opacity="0.3" />
                            <path className="heart-ring ring-2" d="M100,40 C60,10 20,30 20,70 C20,110 60,140 100,180 C140,140 180,110 180,70 C180,30 140,10 100,40 Z"
                                fill="none" stroke="url(#heartGradient)" strokeWidth="2" opacity="0.2" />
                            <path className="heart-ring ring-3" d="M100,40 C60,10 20,30 20,70 C20,110 60,140 100,180 C140,140 180,110 180,70 C180,30 140,10 100,40 Z"
                                fill="none" stroke="url(#heartGradient)" strokeWidth="2" opacity="0.1" />
                        </g>

                        {/* Main heart */}
                        <path className="heart-main"
                            d="M100,40 C60,10 20,30 20,70 C20,110 60,140 100,180 C140,140 180,110 180,70 C180,30 140,10 100,40 Z"
                            fill="url(#heartGradient)"
                            filter="url(#glow)" />
                    </svg>
                </div>

                {/* App Name */}
                <h1 className={`app-name ${animationPhase >= 2 ? 'visible' : ''}`}>
                    TrueBond
                </h1>

                <p className={`tagline ${animationPhase >= 2 ? 'visible' : ''}`}>
                    Find Your Perfect Match
                </p>
            </div>

            {/* Background decoration */}
            <div className="splash-bg-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
            </div>
        </div>
    );
};

export default SplashScreen;
