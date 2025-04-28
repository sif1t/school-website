import React from 'react';

const AboutPage = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">About Our School</h1>
            <p className="mb-4">
                Our school was established in [Year] with the mission to provide quality education to students from class six to class ten. 
                We believe in nurturing young minds and preparing them for a bright future.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Mission</h2>
            <p className="mb-4">
                Our mission is to foster a love for learning and to empower students with the knowledge and skills they need to succeed in life.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Vision</h2>
            <p>
                We envision a school where every student is encouraged to reach their full potential and become responsible citizens of the world.
            </p>
        </div>
    );
};

export default AboutPage;