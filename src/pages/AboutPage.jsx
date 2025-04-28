import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutPage = () => {
    // Scroll to top when component mounts
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const staffMembers = [
        {
            name: "Dr. Farida Rahman",
            position: "Principal",
            image: "https://randomuser.me/api/portraits/women/65.jpg",
            bio: "Dr. Rahman has over 25 years of experience in education. She holds a PhD in Educational Leadership and has been leading our school since 2010."
        },
        {
            name: "Mr. Kamal Hossain",
            position: "Vice Principal",
            image: "https://randomuser.me/api/portraits/men/67.jpg",
            bio: "Mr. Hossain specializes in mathematics education and curriculum development. He has been with the school for 15 years."
        },
        {
            name: "Ms. Nasreen Ahmed",
            position: "Head of Science Department",
            image: "https://randomuser.me/api/portraits/women/54.jpg",
            bio: "Ms. Ahmed holds a Master's degree in Physics and has published several papers on science education in secondary schools."
        },
        {
            name: "Mr. Abdul Karim",
            position: "Head of Arts & Humanities",
            image: "https://randomuser.me/api/portraits/men/41.jpg",
            bio: "Mr. Karim is a published author and has been instrumental in developing our comprehensive language and literature curriculum."
        }
    ];

    const milestones = [
        { year: "1995", event: "School established with just three classrooms and 40 students" },
        { year: "1998", event: "Expanded to include classes 1 through 5 with primary education program" },
        { year: "2000", event: "Completed expansion to include classes 6 through 10 with full government recognition" },
        { year: "2005", event: "Built new science laboratories and computer center" },
        { year: "2010", event: "Achieved 100% pass rate in Primary Education Completion Examination (PECE) and Secondary School Certificate examinations" },
        { year: "2015", event: "Introduced digital classrooms and modern teaching methodologies" },
        { year: "2020", event: "Completed campus expansion with new library and sports facilities" },
        { year: "2025", event: "Celebrating 30 years of educational excellence" }
    ];

    // Animation variants
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
        >
            {/* Hero section - Enhanced with professional design */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-24 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full bg-repeat" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/grid-me.png')" }}></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        variants={fadeIn}
                        className="text-center"
                    >
                        <h1 className="text-5xl font-bold mb-6 text-gray-800">About Bengali School</h1>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-10"></div>
                        <p className="text-xl md:text-2xl leading-relaxed text-center max-w-4xl mx-auto text-gray-700 font-light">
                            Since 1995, we have been dedicated to providing quality education to students from class one to class ten, nurturing them to become responsible citizens and lifelong learners.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* History and mission section - Improved layout with subtle animations */}
            <div className="container mx-auto px-4 py-20">
                <motion.div
                    className="grid md:grid-cols-2 gap-16 items-center"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
                    }}
                >
                    <motion.div variants={fadeIn}>
                        <span className="text-blue-600 font-semibold uppercase tracking-wider">Our Legacy</span>
                        <h2 className="text-4xl font-bold mb-8 text-gray-800 mt-2">Our History</h2>
                        <p className="mb-6 text-gray-600 leading-relaxed">
                            Bengali School was established in 1995 with a vision to provide quality education to students in a nurturing environment. What started as a small institution with just three classrooms has now grown into a renowned educational establishment serving hundreds of students.
                        </p>
                        <p className="mb-6 text-gray-600 leading-relaxed">
                            Over the years, we have continuously evolved our teaching methodologies and infrastructure to meet the changing demands of education while staying true to our core values of excellence, integrity, and respect.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Today, we are proud to be recognized as one of the leading schools in the region, with our students consistently achieving excellent academic results and contributing positively to society.
                        </p>
                    </motion.div>
                    <motion.div variants={fadeIn} className="grid grid-cols-2 gap-5">
                        <div className="space-y-5">
                            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470" alt="School classroom" className="rounded-lg shadow-lg h-64 w-full object-cover transform hover:scale-105 transition-transform duration-300" />
                            <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1632&ixid=eyJhcHBfaWQiOjEyMDd9" alt="Science lab" className="rounded-lg shadow-lg h-48 w-full object-cover transform hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="space-y-5 mt-10">
                            <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1473&ixid=eyJhcHBfaWQiOjEyMDd9" alt="School library" className="rounded-lg shadow-lg h-48 w-full object-cover transform hover:scale-105 transition-transform duration-300" />
                            <img src="https://images.unsplash.com/photo-1564460576398-ef55d99548b2?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1374&ixid=eyJhcHBfaWQiOjEyMDd9" alt="Sports field" className="rounded-lg shadow-lg h-64 w-full object-cover transform hover:scale-105 transition-transform duration-300" />
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Mission and Vision - Modern card design with hover effects */}
            <div className="bg-gray-50 py-20 relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-30">
                    <div className="absolute top-0 left-0 w-full h-full bg-repeat" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/diagonal-striped-brick.png')" }}></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div variants={fadeIn} className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider">Why Choose Us</span>
                        <h2 className="text-4xl font-bold mt-2 text-gray-800">Our Mission & Vision</h2>
                    </motion.div>
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            className="bg-white p-10 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
                            variants={fadeIn}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        >
                            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
                            <h2 className="text-2xl font-bold mb-6 text-blue-600">Our Mission</h2>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                Our mission is to provide a balanced education that nurtures curiosity, creativity, and academic excellence. We aim to:
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-2">✓</span>
                                    <span className="text-gray-700">Foster a love for learning and critical thinking</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-2">✓</span>
                                    <span className="text-gray-700">Develop students' intellectual, physical, and social capabilities</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-2">✓</span>
                                    <span className="text-gray-700">Instill moral values and cultural awareness</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-2">✓</span>
                                    <span className="text-gray-700">Prepare students for higher education and future careers</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-blue-600 mr-2">✓</span>
                                    <span className="text-gray-700">Empower students to become responsible global citizens</span>
                                </li>
                            </ul>
                        </motion.div>
                        <motion.div
                            className="bg-white p-10 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
                            variants={fadeIn}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        >
                            <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
                            <h2 className="text-2xl font-bold mb-6 text-indigo-600">Our Vision</h2>
                            <p className="text-gray-700 mb-6 leading-relaxed">
                                We envision Bengali School as a center of educational excellence where:
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <span className="text-indigo-600 mr-2">✓</span>
                                    <span className="text-gray-700">Every student is encouraged to reach their full potential</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-indigo-600 mr-2">✓</span>
                                    <span className="text-gray-700">Teachers are passionate about education and continuous improvement</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-indigo-600 mr-2">✓</span>
                                    <span className="text-gray-700">Learning extends beyond textbooks to real-world applications</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-indigo-600 mr-2">✓</span>
                                    <span className="text-gray-700">Traditional values are balanced with modern educational approaches</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-indigo-600 mr-2">✓</span>
                                    <span className="text-gray-700">The school serves as a model for educational institutions across the country</span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Core Values - Modernized with better icons and hover effects */}
            <div className="container mx-auto px-4 py-20">
                <motion.div variants={fadeIn} className="text-center mb-16">
                    <span className="text-blue-600 font-semibold uppercase tracking-wider">What We Stand For</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-800">Our Core Values</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        These principles guide every decision we make and shape our school culture
                    </p>
                </motion.div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Excellence",
                            desc: "Striving for the highest standards in all our endeavors.",
                            color: "blue",
                            icon: (
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                                </svg>
                            )
                        },
                        {
                            title: "Respect",
                            desc: "Treating all individuals with dignity and fostering mutual respect.",
                            color: "green",
                            icon: (
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                            )
                        },
                        {
                            title: "Innovation",
                            desc: "Embracing creativity and continuous improvement in education.",
                            color: "purple",
                            icon: (
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path>
                                </svg>
                            )
                        },
                        {
                            title: "Responsibility",
                            desc: "Taking ownership of actions and contributing positively to society.",
                            color: "orange",
                            icon: (
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            )
                        }
                    ].map((value, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            className={`bg-white p-8 rounded-xl shadow-lg border-t-4 border-${value.color}-500 text-center hover:shadow-xl transition-shadow duration-300`}
                        >
                            <div className={`bg-${value.color}-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
                                <div className={`text-${value.color}-600`}>{value.icon}</div>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
                            <p className="text-gray-600">{value.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Timeline - Enhanced with better visuals */}
            <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-20">
                <div className="container mx-auto px-4">
                    <motion.div variants={fadeIn} className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider">Through The Years</span>
                        <h2 className="text-4xl font-bold mt-2 text-gray-800">Our Journey</h2>
                    </motion.div>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-indigo-600"></div>

                        {/* Timeline events */}
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                variants={fadeIn}
                                className={`flex flex-col md:flex-row items-center mb-12 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="md:w-1/2 flex md:justify-end">
                                    <div className={`bg-white p-6 rounded-xl shadow-lg md:mr-8 ${index % 2 === 0 ? 'md:mr-0 md:ml-8' : ''} w-full md:w-3/4 hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500`}>
                                        <h3 className="font-bold text-2xl text-blue-600 mb-3">{milestone.year}</h3>
                                        <p className="text-gray-700 text-lg">{milestone.event}</p>
                                    </div>
                                </div>
                                <div className="absolute left-0 md:left-1/2 transform -translate-y-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 border-4 border-white shadow-lg z-10 flex items-center justify-center text-white text-xs font-bold">
                                    {index + 1}
                                </div>
                                <div className="md:w-1/2"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Leadership Team - Professional cards with hover effects */}
            <div className="container mx-auto px-4 py-20">
                <motion.div variants={fadeIn} className="text-center mb-16">
                    <span className="text-blue-600 font-semibold uppercase tracking-wider">Meet The Team</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-800">Our Leadership Team</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Dedicated professionals guiding our educational mission
                    </p>
                </motion.div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {staffMembers.map((staff, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden group"
                        >
                            <div className="relative overflow-hidden h-72">
                                <img
                                    src={staff.image}
                                    alt={staff.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                    <div className="p-4">
                                        <p className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                            {staff.bio}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-1 text-gray-800">{staff.name}</h3>
                                <p className="text-blue-600 font-medium">{staff.position}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Call to action */}
            <motion.div
                variants={fadeIn}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16"
            >
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4 text-white">Ready to Join Our Educational Journey?</h2>
                    <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
                        Discover how our school can help your child grow academically and personally
                    </p>
                    <a href="/admission" className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:bg-gray-50 transform hover:scale-105 transition-transform">
                        Apply Now
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default AboutPage;