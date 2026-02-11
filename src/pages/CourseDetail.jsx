import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, BarChart, Award } from 'lucide-react';
import VideoPlayer from '../components/courses/VideoPlayer';
import CurriculumList from '../components/courses/CurriculumList';
import ProgressBar from '../components/ui/ProgressBar';
import { courses } from '../data/courses';
import './CourseDetail.css';

const CourseDetail = () => {
    const { id } = useParams();
    const course = courses.find(c => c.id === parseInt(id) || c.id === id);

    if (!course) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h2>Course not found</h2>
                <Link to="/" style={{ color: 'var(--primary)', marginTop: '1rem', display: 'inline-block' }}>
                    Back to Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="course-detail-page fade-in">
            <div className="container" style={{ padding: '2rem 1.5rem' }}>
                <Link to="/" className="back-link">
                    <ArrowLeft size={20} /> Back to Courses
                </Link>

                <div className="grid-layout">
                    <div className="main-column">
                        <VideoPlayer
                            title={course.title}
                            poster={course.thumbnail}
                            youtubeId={course.youtubeId}
                        />

                        <div className="course-header-info">
                            <h1 className="detail-title">{course.title}</h1>
                            <p className="detail-description">{course.description}</p>

                            <div className="detail-meta">
                                <div className="meta-item">
                                    <Clock size={16} /> {course.duration}
                                </div>
                                <div className="meta-item">
                                    <BarChart size={16} /> {course.level}
                                </div>
                                <div className="meta-item">
                                    <Award size={16} /> Certificate
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="sidebar-column">
                        <div className="progress-card">
                            <h3>Your Progress</h3>
                            <ProgressBar value={course.progress} size="medium" showLabel={true} />
                        </div>

                        <CurriculumList modules={course.modules} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
