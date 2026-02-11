import React, { useState } from 'react';
import { Play } from 'lucide-react';
import './VideoPlayer.css';

const VideoPlayer = ({ title, poster, youtubeId }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    if (youtubeId && isPlaying) {
        return (
            <div className="video-player-wrapper">
                <div className="video-iframe-container">
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                        title={title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        );
    }

    return (
        <div className="video-player-wrapper">
            <div
                className="video-placeholder"
                style={{ backgroundImage: `url(${poster})` }}
            >
                <div className="video-overlay">
                    <button
                        className="big-play-btn"
                        onClick={() => setIsPlaying(true)}
                    >
                        <Play size={32} fill="white" />
                    </button>
                </div>
            </div>
            {!youtubeId && (
                <div className="video-controls-mock">
                    <div className="seek-bar">
                        <div className="seek-progress" style={{ width: '30%' }}></div>
                    </div>
                    <div className="controls-row">
                        <span className="time">05:20 / 14:20</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VideoPlayer;
