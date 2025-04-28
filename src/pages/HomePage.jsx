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
            <section className="relative bg-gradient-to-r from-blue-800 to-blue-600 text-white">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                        alt="School building background"
                        className="w-full h-full object-cover opacity-25"
                    />
                    <div className="absolute inset-0 bg-blue-900 opacity-60"></div>
                </div>

                <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Welcome to Bengali School</h1>
                            <p className="text-xl mb-6 text-blue-100">Empowering minds, building futures. Excellence in education since 1995.</p>
                            <p className="mb-8 text-blue-100">We provide quality education for students from class one to class ten in a nurturing and stimulating environment.</p>
                            <div className="flex flex-wrap gap-4">
                                <a href="#" className="bg-white text-blue-700 hover:bg-blue-50 font-medium py-2 px-6 rounded-full transition-colors shadow-md">
                                    Admission Info
                                </a>
                                <a href="#" className="bg-transparent hover:bg-blue-700 border border-white text-white font-medium py-2 px-6 rounded-full transition-colors">
                                    Contact Us
                                </a>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <div className="rounded-lg overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
                                    alt="Students in classroom"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white py-12 shadow-md">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="p-4">
                            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                            <div className="text-gray-600">Students</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                            <div className="text-gray-600">Qualified Teachers</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                            <div className="text-gray-600">SSC Pass Rate</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
                            <div className="text-gray-600">Years of Excellence</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Why Choose Us</h2>
                    <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">Our school provides a supportive environment that fosters academic excellence and personal growth.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-600">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">Quality Education</h3>
                            <p className="text-gray-600 text-center">Our curriculum is designed to meet national standards while fostering critical thinking and creativity.</p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-green-600">
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">Safe Environment</h3>
                            <p className="text-gray-600 text-center">We prioritize student safety with secure facilities and a supportive atmosphere for learning.</p>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-purple-600">
                            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">Skilled Faculty</h3>
                            <p className="text-gray-600 text-center">Our teachers are experienced professionals committed to bringing out the best in every student.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Announcements Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Latest Announcements</h2>
                    <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">Stay updated with the latest news and events at our school.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {announcements.map(announcement => (
                            <div key={announcement.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-semibold text-blue-600">{announcement.title}</h3>
                                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">{announcement.date}</span>
                                </div>
                                <p className="text-gray-600">{announcement.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <a href="#" className="inline-block text-blue-600 font-medium hover:text-blue-800 transition-colors">
                            View All Announcements
                            <svg className="w-5 h-5 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">What People Say</h2>
                    <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">Don't just take our word for it – hear from our community.</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map(testimonial => (
                            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md">
                                <div className="mb-6 text-gray-600">
                                    <svg className="w-8 h-8 text-blue-400 mb-2 opacity-50" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.51.884-3.995 2.345-3.995 5.666h2v10.183h-7.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.511.884-3.996 2.345-3.996 5.666h2v10.183h-8z" />
                                    </svg>
                                    <p className="italic">{testimonial.quote}</p>
                                </div>
                                <div className="flex items-center">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 object-cover border-2 border-blue-100" />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-16 relative text-white">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
                        alt="School library background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-blue-900 opacity-75"></div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl font-bold mb-4">Ready to Join Our School?</h2>
                    <p className="text-xl mb-8 max-w-3xl mx-auto">Applications for the 2025-2026 academic year are now open. Secure your child's future with us.</p>
                    <div className="flex justify-center gap-4 flex-wrap">
                        <a href="#" className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-8 rounded-full shadow-lg transition-colors text-lg">
                            Apply Now
                        </a>
                        <a href="#" className="bg-transparent hover:bg-blue-500 border-2 border-white text-white font-medium py-3 px-8 rounded-full transition-colors text-lg">
                            Schedule a Visit
                        </a>
                    </div>
                </div>
            </section>

            {/* Class Information Section */}
            <ClassInfo />
        </div>
    );
};

export default HomePage;