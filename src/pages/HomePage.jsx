import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClassInfo from '../components/ClassInfo';

const HomePage = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow p-4">
                <h1 className="text-3xl font-bold mb-4">Welcome to Our School</h1>
                <p className="mb-4">We are dedicated to providing quality education for students from class six to class ten.</p>
                <h2 className="text-2xl font-semibold mb-2">School Highlights</h2>
                <ul className="list-disc list-inside mb-4">
                    <li>Experienced and dedicated faculty</li>
                    <li>Comprehensive curriculum</li>
                    <li>Extracurricular activities and sports</li>
                    <li>Focus on holistic development</li>
                </ul>
                <h2 className="text-2xl font-semibold mb-2">Announcements</h2>
                <p>Stay tuned for upcoming events and important dates!</p>
                <ClassInfo />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;