
import './ProfileScreen.css';   


interface ProfileScreenProps {
    profile: any;
    onBack: () => void;
    darkMode: boolean;
}

const ProfileScreen = ({ profile, onBack, darkMode }: ProfileScreenProps) => {
    if (!profile) {
        return null;
    }

    return (
        <div className="profile-screen">
            {/* Header Image */}
            <div className="profile-header-image">
                <img src={profile.image} alt={profile.name} />
                <div className="profile-header-overlay"></div>

                <button className="back-btn" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>

                <div className="profile-header-info">
                    <h1 className="profile-name">{profile.name}, {profile.age}</h1>
                    <p className="profile-location">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                        {profile.location}
                    </p>
                </div>
            </div>

            {/* Profile Content */}
            <div className="profile-content">
                {/* About Section */}
                <section className="profile-section">
                    <h2 className="section-title">About</h2>
                    <p className="profile-bio">{profile.bio}</p>
                </section>

                {/* Interests Section */}
                <section className="profile-section">
                    <h2 className="section-title">Interests</h2>
                    <div className="interests-grid">
                        {profile.interests.map((interest: string, index: number) => (
                            <div key={index} className="interest-card">
                                <span className="interest-emoji">
                                    {getInterestEmoji(interest)}
                                </span>
                                <span className="interest-name">{interest}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Stats Section */}
                <section className="profile-section">
                    <h2 className="section-title">Profile Stats</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-value">95%</div>
                            <div className="stat-label">Match</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">2.5 km</div>
                            <div className="stat-label">Distance</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">Active</div>
                            <div className="stat-label">Status</div>
                        </div>
                    </div>
                </section>

                {/* Action Buttons */}
                <div className="profile-actions">
                    <button className="btn btn-secondary profile-action-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                        Pass
                    </button>
                    <button className="btn btn-primary profile-action-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                        Like
                    </button>
                </div>
            </div>
        </div>
    );
};

// Helper function to get emoji for interests
const getInterestEmoji = (interest: string): string => {
    const emojiMap: { [key: string]: string } = {
        'Travel': '✈️',
        'Photography': '📷',
        'Coffee': '☕',
        'Hiking': '🥾',
        'Art': '🎨',
        'Yoga': '🧘',
        'Music': '🎵',
        'Cooking': '👨‍🍳',
        'Food': '🍕',
        'Books': '📚',
        'Wine': '🍷',
        'Fitness': '💪',
        'Beach': '🏖️',
        'Dancing': '💃',
        'Health': '🏃'
    };
    return emojiMap[interest] || '⭐';
};

export default ProfileScreen;
