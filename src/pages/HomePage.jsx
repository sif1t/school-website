import React from 'react';
import ClassInfo from '../components/ClassInfo';

const HomePage = () => {
    const announcements = [
        {
            id: 1,
            title: "Annual Sports Day",
            date: "May 15, 2025",
            content: "Our annual sports day will be held on May 15. All students are required to participate in at least one event."
        },
        {
            id: 2,
            title: "Summer Vacation",
            date: "June 1-30, 2025",
            content: "Summer vacation will start from June 1 and classes will resume on July 1, 2025."
        },
        {
            id: 3,
            title: "Science Fair Registration",
            date: "April 30, 2025",
            content: "Last date for Science Fair project registration is April 30. Contact your science teacher for details."
        }
    ];

    const testimonials = [
        {
            id: 1,
            name: "Mr. Rahman",
            role: "Parent",
            quote: "The teachers are very supportive and the curriculum is well-structured. My child has shown remarkable improvement since joining this school.",
            image: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            id: 2,
            name: "Aisha Ahmed",
            role: "Former Student",
            quote: "The education and values I received at Bengali School helped me secure admission in one of the top colleges in the country.",
            image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            id: 3,
            name: "Dr. Khan",
            role: "Education Expert",
            quote: "The balanced approach towards academics and extracurricular activities makes this school stand out from others in the region.",
            image: "https://randomuser.me/api/portraits/men/62.jpg"
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
                <div className="container mx-auto px-4 py-16 md:py-24">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Bengali School</h1>
                            <p className="text-xl mb-6">Empowering minds, building futures. Excellence in education since 1995.</p>
                            <p className="mb-8">We provide quality education for students from class six to class ten in a nurturing and stimulating environment.</p>
                            <div className="flex flex-wrap gap-4">
                                <a href="#" className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-6 rounded-full transition-colors">
                                    Admission Info
                                </a>
                                <a href="#" className="bg-transparent hover:bg-blue-700 border border-white text-white font-medium py-2 px-6 rounded-full transition-colors">
                                    Contact Us
                                </a>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <img
                                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
                                alt="Students in classroom"
                                className="rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">Why Choose Us</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-blue-50 p-6 rounded-lg text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Quality Education</h3>
                            <p className="text-gray-600">Our curriculum is designed to meet national standards while fostering critical thinking and creativity.</p>
                        </div>

                        <div className="bg-green-50 p-6 rounded-lg text-center">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Safe Environment</h3>
                            <p className="text-gray-600">We prioritize student safety with secure facilities and a supportive atmosphere for learning.</p>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-lg text-center">
                            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Skilled Faculty</h3>
                            <p className="text-gray-600">Our teachers are experienced professionals committed to bringing out the best in every student.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Announcements Section */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Latest Announcements</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {announcements.map(announcement => (
                            <div key={announcement.id} className="bg-white p-6 rounded-lg shadow-md">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-semibold text-blue-600">{announcement.title}</h3>
                                    <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">{announcement.date}</span>
                                </div>
                                <p className="text-gray-600">{announcement.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <a href="#" className="inline-block text-blue-600 hover:underline">View All Announcements →</a>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">What People Say About Us</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map(testimonial => (
                            <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg shadow-md">
                                <div className="flex items-center mb-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                                    <div>
                                        <h3 className="font-semibold">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                                <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Class Information Section */}
            <ClassInfo />
        </div>
    );
};

export default HomePage;