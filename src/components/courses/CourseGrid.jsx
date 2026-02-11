import React from 'react';
import CourseCard from './CourseCard';
import './CourseGrid.css';

const CourseGrid = ({ courses }) => {
    if (!courses || courses.length === 0) {
        return <div className="no-courses">No courses found.</div>;
    }

    return (
        <div className="course-grid">
            {courses.map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
    );
};

export default CourseGrid;
