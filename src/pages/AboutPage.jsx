import React from 'react';

const AboutPage = () => {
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
        { year: "2000", event: "Expanded to include classes 6 through 10 with full government recognition" },
        { year: "2005", event: "Built new science laboratories and computer center" },
        { year: "2010", event: "Achieved 100% pass rate in Secondary School Certificate examinations" },
        { year: "2015", event: "Introduced digital classrooms and modern teaching methodologies" },
        { year: "2020", event: "Completed campus expansion with new library and sports facilities" },
        { year: "2025", event: "Celebrating 30 years of educational excellence" }
    ];

    return (
        <div>
            {/* Hero section */}
            <div className="bg-blue-50 py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-bold mb-4 text-gray-800 text-center">About Bengali School</h1>
                    <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
                    <p className="text-xl text-center max-w-3xl mx-auto text-gray-600">
                        Since 1995, we have been dedicated to providing quality education to students from class six to class ten, nurturing them to become responsible citizens and lifelong learners.
                    </p>
                </div>
            </div>

            {/* History and mission section */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4 text-gray-800">Our History</h2>
                        <p className="mb-4 text-gray-600">
                            Bengali School was established in 1995 with a vision to provide quality education to students in a nurturing environment. What started as a small institution with just three classrooms has now grown into a renowned educational establishment serving hundreds of students.
                        </p>
                        <p className="mb-4 text-gray-600">
                            Over the years, we have continuously evolved our teaching methodologies and infrastructure to meet the changing demands of education while staying true to our core values of excellence, integrity, and respect.
                        </p>
                        <p className="text-gray-600">
                            Today, we are proud to be recognized as one of the leading schools in the region, with our students consistently achieving excellent academic results and contributing positively to society.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470" alt="School classroom" className="rounded-lg shadow-md" />
                        <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1473&ixid=eyJhcHBfaWQiOjEyMDd9" alt="School library" className="rounded-lg shadow-md" />
                        <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1632&ixid=eyJhcHBfaWQiOjEyMDd9" alt="Science lab" className="rounded-lg shadow-md" />
                        <img src="https://images.unsplash.com/photo-1564460576398-ef55d99548b2?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1374&ixid=eyJhcHBfaWQiOjEyMDd9" alt="Sports field" className="rounded-lg shadow-md" />
                    </div>
                </div>
            </div>

            {/* Mission and Vision */}
            <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h2 className="text-2xl font-bold mb-4 text-blue-600">Our Mission</h2>
                            <p className="text-gray-600 mb-4">
                                Our mission is to provide a balanced education that nurtures curiosity, creativity, and academic excellence. We aim to:
                            </p>
                            <ul className="list-disc pl-5 text-gray-600 space-y-2">
                                <li>Foster a love for learning and critical thinking</li>
                                <li>Develop students' intellectual, physical, and social capabilities</li>
                                <li>Instill moral values and cultural awareness</li>
                                <li>Prepare students for higher education and future careers</li>
                                <li>Empower students to become responsible global citizens</li>
                            </ul>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md">
                            <h2 className="text-2xl font-bold mb-4 text-blue-600">Our Vision</h2>
                            <p className="text-gray-600 mb-4">
                                We envision Bengali School as a center of educational excellence where:
                            </p>
                            <ul className="list-disc pl-5 text-gray-600 space-y-2">
                                <li>Every student is encouraged to reach their full potential</li>
                                <li>Teachers are passionate about education and continuous improvement</li>
                                <li>Learning extends beyond textbooks to real-world applications</li>
                                <li>Traditional values are balanced with modern educational approaches</li>
                                <li>The school serves as a model for educational institutions across the country</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Values */}
            <div className="container mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Our Core Values</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                        <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Excellence</h3>
                        <p className="text-gray-600">Striving for the highest standards in all our endeavors.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Respect</h3>
                        <p className="text-gray-600">Treating all individuals with dignity and fostering mutual respect.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Innovation</h3>
                        <p className="text-gray-600">Embracing creativity and continuous improvement in education.</p>
                    </div>
                    <div className="text-center">
                        <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Responsibility</h3>
                        <p className="text-gray-600">Taking ownership of actions and contributing positively to society.</p>
                    </div>
                </div>
            </div>

            {/* Timeline */}
            <div className="bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Our Journey</h2>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-blue-200"></div>

                        {/* Timeline events */}
                        {milestones.map((milestone, index) => (
                            <div key={index} className={`flex flex-col md:flex-row items-center mb-8 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="md:w-1/2 flex md:justify-end">
                                    <div className={`bg-white p-4 rounded-lg shadow-md md:mr-8 ${index % 2 === 0 ? 'md:mr-0 md:ml-8' : ''} w-full md:w-3/4`}>
                                        <h3 className="font-bold text-blue-600 mb-2">{milestone.year}</h3>
                                        <p className="text-gray-600">{milestone.event}</p>
                                    </div>
                                </div>
                                <div className="absolute left-0 md:left-1/2 transform -translate-y-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-blue-100 z-10"></div>
                                <div className="md:w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Leadership Team */}
            <div className="container mx-auto px-4 py-12">
                <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Our Leadership Team</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {staffMembers.map((staff, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img src={staff.image} alt={staff.name} className="w-full h-56 object-cover" />
                            <div className="p-4">
                                <h3 className="text-xl font-semibold mb-1 text-gray-800">{staff.name}</h3>
                                <p className="text-blue-600 mb-3">{staff.position}</p>
                                <p className="text-gray-600 text-sm">{staff.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutPage;