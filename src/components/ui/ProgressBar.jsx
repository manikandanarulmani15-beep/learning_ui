import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ value, max = 100, size = 'medium', showLabel = false, className = '' }) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={`progress-container ${size} ${className}`}>
            <div className="progress-track">
                <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
            {showLabel && <span className="progress-label">{Math.round(percentage)}% Complete</span>}
        </div>
    );
};

export default ProgressBar;
