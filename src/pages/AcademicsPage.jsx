import React from 'react';

const AcademicsPage = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Academics</h1>
            <p className="mb-4">
                Our school offers a comprehensive academic program for students from class six to class ten. 
                We focus on providing a well-rounded education that prepares students for their future endeavors.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Curriculum Overview</h2>
            <ul className="list-disc list-inside mb-4">
                <li>Class 6: Introduction to core subjects and foundational skills.</li>
                <li>Class 7: Enhanced focus on critical thinking and problem-solving.</li>
                <li>Class 8: Preparation for higher-level concepts and examinations.</li>
                <li>Class 9: Advanced curriculum with a focus on subject specialization.</li>
                <li>Class 10: Comprehensive review and preparation for board examinations.</li>
            </ul>
            <h2 className="text-2xl font-semibold mb-2">Extracurricular Activities</h2>
            <p>
                In addition to academics, we encourage participation in various extracurricular activities 
                that promote personal growth and teamwork.
            </p>
        </div>
    );
};

export default AcademicsPage;