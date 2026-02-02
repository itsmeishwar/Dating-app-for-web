import { useState } from 'react';
import './DiscoveryScreen.css';
import type { Screen } from '../App';

interface DiscoveryScreenProps {
    onNavigate: (screen: Screen, data?: any) => void;
    onProfileClick: (profile: any) => void;
    darkMode: boolean;
    toggleDarkMode: () => void;
}

// Mock user data
const mockProfiles = [
    {
        id: 1,
        name: 'Emma',
        age: 26,
        location: 'New York',
        bio: 'Adventure seeker | Coffee enthusiast | Love hiking and photography',
        interests: ['Travel', 'Photography', 'Coffee', 'Hiking'],
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop'
    },
    {
        id: 2,
        name: 'Sophia',
        age: 24,
        location: 'Los Angeles',
        bio: 'Artist at heart | Yoga lover | Looking for genuine connections',
        interests: ['Art', 'Yoga', 'Music', 'Cooking'],
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop'
    },
    {
        id: 3,
        name: 'Olivia',
        age: 28,
        location: 'Chicago',
        bio: 'Foodie | Book lover | Weekend explorer',
        interests: ['Food', 'Books', 'Travel', 'Wine'],
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop'
    },
    {
        id: 4,
        name: 'Ava',
        age: 25,
        location: 'Miami',
        bio: 'Beach lover | Fitness enthusiast | Positive vibes only',
        interests: ['Fitness', 'Beach', 'Dancing', 'Health'],
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&h=1000&fit=crop'
    }
];

const DiscoveryScreen = ({ onNavigate, onProfileClick, darkMode, toggleDarkMode }: DiscoveryScreenProps) => {
    const [profiles] = useState(mockProfiles);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

    const currentProfile = profiles[currentIndex];

    const handleSwipe = (direction: 'left' | 'right') => {
        setSwipeDirection(direction);

        setTimeout(() => {
            if (currentIndex < profiles.length - 1) {
                setCurrentIndex(currentIndex + 1);
            } else {
                setCurrentIndex(0); // Loop back to start
            }
            setSwipeDirection(null);
        }, 300);
    };

    const handleLike = () => handleSwipe('right');
    const handlePass = () => handleSwipe('left');

    if (!currentProfile) {
        return (
            <div className="discovery-screen">
                <div className="no-profiles">
                    <h2>No more profiles</h2>
                    <p>Check back later for new matches!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="discovery-screen">
            {/* Header */}
            <header className="discovery-header">
                <button className="icon-btn" onClick={toggleDarkMode}>
                    {darkMode ? '☀️' : '🌙'}
                </button>
                <h1 className="app-logo">TrueBond</h1>
                <button className="icon-btn" onClick={() => onNavigate('filters')}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="4" y1="21" x2="4" y2="14"></line>
                        <line x1="4" y1="10" x2="4" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12" y2="3"></line>
                        <line x1="20" y1="21" x2="20" y2="16"></line>
                        <line x1="20" y1="12" x2="20" y2="3"></line>
                        <line x1="1" y1="14" x2="7" y2="14"></line>
                        <line x1="9" y1="8" x2="15" y2="8"></line>
                        <line x1="17" y1="16" x2="23" y2="16"></line>
                    </svg>
                </button>
            </header>

            {/* Profile Card Stack */}
            <div className="card-stack">
                {profiles.slice(currentIndex, currentIndex + 3).map((profile, index) => (
                    <div
                        key={profile.id}
                        className={`profile-card ${index === 0 ? 'active' : ''} ${index === 0 && swipeDirection ? `swipe-${swipeDirection}` : ''
                            }`}
                        style={{
                            zIndex: 10 - index,
                            transform: `scale(${1 - index * 0.05}) translateY(${index * -10}px)`,
                            opacity: 1 - index * 0.3
                        }}
                        onClick={() => index === 0 && onProfileClick(profile)}
                    >
                        <div className="card-image-container">
                            <img src={profile.image} alt={profile.name} className="card-image" />
                            <div className="card-gradient-overlay"></div>
                        </div>

                        <div className="card-info">
                            <div className="card-header">
                                <div>
                                    <h2 className="card-name">
                                        {profile.name}, {profile.age}
                                    </h2>
                                    <p className="card-location">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                        </svg>
                                        {profile.location}
                                    </p>
                                </div>
                                <button className="info-btn" onClick={(e) => {
                                    e.stopPropagation();
                                    onProfileClick(profile);
                                }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                </button>
                            </div>

                            <p className="card-bio">{profile.bio}</p>

                            <div className="card-interests">
                                {profile.interests.slice(0, 3).map((interest, i) => (
                                    <span key={i} className="interest-tag">{interest}</span>
                                ))}
                                {profile.interests.length > 3 && (
                                    <span className="interest-tag">+{profile.interests.length - 3}</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
                <button className="action-btn pass-btn" onClick={handlePass}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <button className="action-btn super-like-btn">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                </button>

                <button className="action-btn like-btn" onClick={handleLike}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>
            </div>

            {/* Bottom Navigation */}
            <nav className="bottom-nav">
                <button className="nav-btn active">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <span>Discover</span>
                </button>

                <button className="nav-btn" onClick={() => onNavigate('messages')}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <span>Messages</span>
                    <span className="notification-badge">3</span>
                </button>

                <button className="nav-btn" onClick={() => onNavigate('edit-profile')}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <span>Profile</span>
                </button>
            </nav>
        </div>
    );
};

export default DiscoveryScreen;
