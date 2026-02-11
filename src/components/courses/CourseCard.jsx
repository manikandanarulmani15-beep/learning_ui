import React from 'react';
import { Clock, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    return (
        <Link to={`/course/${course.id}`} className="course-card">
            <div className="course-thumbnail">
                <img src={course.thumbnail} alt={course.title} loading="lazy" />
                <div className="course-overlay">
                    <span className="play-button">▶</span>
                </div>
            </div>
            <div className="course-content">
                <div className="course-meta">
                    <span className={`badge badge-${course.level.toLowerCase()}`}>{course.level}</span>
                    <span className="course-duration">
                        <Clock size={14} /> {course.duration}
                    </span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-instructor">by {course.instructor}</p>

                {typeof course.progress === 'number' && (
                    <div className="course-progress">
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${course.progress}%` }}
                            ></div>
                        </div>
                        <span className="progress-text">{course.progress}% Complete</span>
                    </div>
                )}
            </div>
        </Link>
    );
};

export default CourseCard;
