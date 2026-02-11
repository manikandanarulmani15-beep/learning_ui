import React from 'react';
import { CheckCircle, Circle, PlayCircle } from 'lucide-react';
import './CurriculumList.css';

const CurriculumList = ({ modules }) => {
    return (
        <div className="curriculum-list">
            <h3 className="curriculum-title">Course Content</h3>
            <div className="modules-container">
                {modules.map((module, mIndex) => (
                    <div key={module.id} className="module-item">
                        <h4 className="module-title">Module {mIndex + 1}: {module.title}</h4>
                        <div className="lessons-list">
                            {module.lessons.map((lesson, lIndex) => (
                                <div
                                    key={lesson.id}
                                    className={`lesson-item ${lesson.completed ? 'completed' : ''} ${!lesson.completed && mIndex === 0 && lIndex === 0 ? 'active' : ''}`}
                                >
                                    <div className="lesson-status">
                                        {lesson.completed ? (
                                            <CheckCircle size={18} className="icon-completed" />
                                        ) : (
                                            <Circle size={18} className="icon-pending" />
                                        )}
                                    </div>
                                    <div className="lesson-info">
                                        <span className="lesson-title">{lesson.title}</span>
                                        <span className="lesson-duration">{lesson.duration}</span>
                                    </div>
                                    <div className="lesson-action">
                                        {lesson.completed ? (
                                            <span className="text-completed">Review</span>
                                        ) : (
                                            <PlayCircle size={20} className="icon-play" />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CurriculumList;
