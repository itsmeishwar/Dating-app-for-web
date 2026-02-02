import { useState } from 'react';
import './FiltersScreen.css';

interface FiltersScreenProps {
    onBack: () => void;
    onApply: () => void;
    darkMode: boolean;
}

const FiltersScreen = ({ onBack, onApply, darkMode }: FiltersScreenProps) => {
    const [ageRange, setAgeRange] = useState([22, 35]);
    const [distance, setDistance] = useState(50);
    const [gender, setGender] = useState('all');

    const handleApply = () => {
        console.log('Filters:', { ageRange, distance, gender });
        onApply();
    };

    return (
        <div className="filters-screen">
            {/* Header */}
            <header className="filters-header">
                <button className="back-btn-simple" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="filters-title">Filters</h1>
                <button className="text-btn" onClick={() => {
                    setAgeRange([18, 50]);
                    setDistance(100);
                    setGender('all');
                }}>
                    Reset
                </button>
            </header>

            {/* Filters Content */}
            <div className="filters-content">
                {/* Age Range */}
                <div className="filter-section">
                    <div className="filter-header">
                        <h3 className="filter-title">Age Range</h3>
                        <span className="filter-value">{ageRange[0]} - {ageRange[1]}</span>
                    </div>
                    <div className="range-slider-container">
                        <input
                            type="range"
                            min="18"
                            max="50"
                            value={ageRange[0]}
                            onChange={(e) => setAgeRange([parseInt(e.target.value), ageRange[1]])}
                            className="range-slider"
                        />
                        <input
                            type="range"
                            min="18"
                            max="50"
                            value={ageRange[1]}
                            onChange={(e) => setAgeRange([ageRange[0], parseInt(e.target.value)])}
                            className="range-slider"
                        />
                    </div>
                </div>

                {/* Distance */}
                <div className="filter-section">
                    <div className="filter-header">
                        <h3 className="filter-title">Maximum Distance</h3>
                        <span className="filter-value">{distance} km</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="100"
                        value={distance}
                        onChange={(e) => setDistance(parseInt(e.target.value))}
                        className="range-slider"
                    />
                </div>

                {/* Gender */}
                <div className="filter-section">
                    <h3 className="filter-title">Show me</h3>
                    <div className="gender-options">
                        <button
                            className={`gender-btn ${gender === 'women' ? 'active' : ''}`}
                            onClick={() => setGender('women')}
                        >
                            Women
                        </button>
                        <button
                            className={`gender-btn ${gender === 'men' ? 'active' : ''}`}
                            onClick={() => setGender('men')}
                        >
                            Men
                        </button>
                        <button
                            className={`gender-btn ${gender === 'all' ? 'active' : ''}`}
                            onClick={() => setGender('all')}
                        >
                            Everyone
                        </button>
                    </div>
                </div>

                {/* Interests */}
                <div className="filter-section">
                    <h3 className="filter-title">Interests</h3>
                    <div className="interests-filter">
                        {['Travel', 'Music', 'Sports', 'Art', 'Food', 'Books', 'Fitness', 'Photography'].map((interest) => (
                            <button key={interest} className="interest-filter-btn">
                                {interest}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Apply Button */}
            <div className="filters-footer">
                <button className="btn btn-primary apply-btn" onClick={handleApply}>
                    Apply Filters
                </button>
            </div>
        </div>
    );
};

export default FiltersScreen;
