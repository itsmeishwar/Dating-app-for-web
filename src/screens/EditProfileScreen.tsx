import { useState } from 'react';
import './EditProfileScreen.css';

interface EditProfileScreenProps {
    onBack: () => void;
    onSave: () => void;
    darkMode: boolean;
}

const EditProfileScreen = ({ onBack, onSave, darkMode }: EditProfileScreenProps) => {
    const [name, setName] = useState('John Doe');
    const [age, setAge] = useState('28');
    const [bio, setBio] = useState('Adventure seeker | Coffee enthusiast');
    const [location, setLocation] = useState('New York');

    const handleSave = () => {
        console.log('Profile updated:', { name, age, bio, location });
        onSave();
    };

    return (
        <div className="edit-profile-screen">
            {/* Header */}
            <header className="edit-profile-header">
                <button className="back-btn-simple" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="edit-profile-title">Edit Profile</h1>
                <button className="text-btn" onClick={handleSave}>
                    Save
                </button>
            </header>

            {/* Profile Content */}
            <div className="edit-profile-content">
                {/* Profile Photo */}
                <div className="photo-section">
                    <div className="profile-photo-grid">
                        <div className="photo-item main-photo">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" alt="Profile" />
                            <button className="edit-photo-btn">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 5v14M5 12h14" />
                                </svg>
                            </button>
                        </div>
                        <div className="photo-item add-photo">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            <span>Add Photo</span>
                        </div>
                        <div className="photo-item add-photo">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            <span>Add Photo</span>
                        </div>
                    </div>
                    <p className="photo-hint">Add at least 3 photos to increase your chances</p>
                </div>

                {/* Basic Info */}
                <div className="form-section">
                    <h2 className="section-heading">Basic Information</h2>

                    <div className="input-group">
                        <label className="input-label" htmlFor="name">Name</label>
                        <input
                            id="name"
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="age">Age</label>
                        <input
                            id="age"
                            type="number"
                            className="input"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="location">Location</label>
                        <input
                            id="location"
                            type="text"
                            className="input"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="bio">Bio</label>
                        <textarea
                            id="bio"
                            className="input textarea"
                            rows={4}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Tell us about yourself..."
                        />
                        <span className="char-count">{bio.length}/500</span>
                    </div>
                </div>

                {/* Interests */}
                <div className="form-section">
                    <h2 className="section-heading">Interests</h2>
                    <div className="interests-edit">
                        {['Travel', 'Music', 'Sports', 'Art', 'Food', 'Books', 'Fitness', 'Photography', 'Cooking', 'Dancing'].map((interest) => (
                            <button key={interest} className="interest-edit-btn">
                                {interest}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        ))}
                        <button className="interest-add-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add Interest
                        </button>
                    </div>
                </div>

                {/* Account Settings */}
                <div className="form-section">
                    <h2 className="section-heading">Account Settings</h2>

                    <div className="settings-list">
                        <button className="setting-item">
                            <div className="setting-info">
                                <span className="setting-icon">🔔</span>
                                <span className="setting-label">Notifications</span>
                            </div>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>

                        <button className="setting-item">
                            <div className="setting-info">
                                <span className="setting-icon">🔒</span>
                                <span className="setting-label">Privacy</span>
                            </div>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>

                        <button className="setting-item">
                            <div className="setting-info">
                                <span className="setting-icon">⭐</span>
                                <span className="setting-label">Premium</span>
                            </div>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditProfileScreen;
