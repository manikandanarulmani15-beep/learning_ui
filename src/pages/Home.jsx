import React from 'react';
import CourseGrid from '../components/courses/CourseGrid';
import { courses } from '../data/courses';

const Home = () => {
    return (
        <div className="container fade-in">
            <section className="hero-section" style={{ padding: '3rem 0 2rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: 800 }}>
                    Expand Your Knowledge
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: '600px' }}>
                    Access world-class courses from industry experts. Start learning today.
                </p>
            </section>

            <section className="courses-section">
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Featured Courses</h2>
                <CourseGrid courses={courses} />
            </section>
        </div>
    );
};

export default Home;
