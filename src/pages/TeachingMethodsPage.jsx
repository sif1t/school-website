import React from 'react';

const TeachingMethodsPage = () => {
    // Teaching methods with enhanced details
    const teachingMethods = [
        {
            id: 1,
            name: 'Interactive Learning',
            icon: 'M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z',
            description: 'We encourage two-way communication between teachers and students through discussions, Q&A sessions, and collaborative activities.',
            benefits: [
                'Improves student engagement',
                'Develops communication skills',
                'Allows for immediate feedback',
                'Adapts to different learning styles'
            ],
            color: 'blue',
            image: 'https://images.unsplash.com/photo-1577896851231-70ef132bafbf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80'
        },
        {
            id: 2,
            name: 'Project-Based Learning',
            icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
            description: 'Students work on real-world projects that require research, collaboration, and problem-solving, helping them apply theoretical knowledge practically.',
            benefits: [
                'Develops critical thinking skills',
                'Encourages creativity and innovation',
                'Teaches teamwork and collaboration',
                'Makes learning more relevant to real life'
            ],
            color: 'green',
            image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1651&q=80'
        },
        {
            id: 3,
            name: 'Digital Learning',
            icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
            description: 'We integrate digital tools and resources into our teaching to enhance learning experiences and prepare students for the digital age.',
            benefits: [
                'Provides access to global resources',
                'Develops digital literacy skills',
                'Enables personalized learning paths',
                'Makes learning more engaging through multimedia'
            ],
            color: 'purple',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80'
        },
        {
            id: 4,
            name: 'Group Activities',
            icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
            description: 'Students collaborate in groups to solve problems, complete projects, and learn teamwork, leadership, and communication skills.',
            benefits: [
                'Builds social and emotional skills',
                'Teaches collaboration and compromise',
                'Allows students to learn from peers',
                'Prepares for workplace teamwork'
            ],
            color: 'amber',
            image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80'
        },
        {
            id: 5,
            name: 'Visual Learning',
            icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
            description: 'We use diagrams, charts, videos, and other visual aids to help students understand complex concepts more easily.',
            benefits: [
                'Makes abstract concepts more concrete',
                'Accommodates visual learning styles',
                'Improves retention of information',
                'Enhances understanding of complex topics'
            ],
            color: 'pink',
            image: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?ixlib=rb-1.2.1&auto=format&fit=crop&w=1728&q=80'
        },
        {
            id: 6,
            name: 'Formative Assessment',
            icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
            description: 'Regular quizzes, class participation, and informal assessments help teachers track students\' progress and adjust teaching methods accordingly.',
            benefits: [
                'Provides immediate feedback for improvement',
                'Allows teachers to adjust instruction based on needs',
                'Reduces test anxiety through frequent, low-stakes assessment',
                'Engages students in monitoring their own progress'
            ],
            color: 'teal',
            image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80'
        }
    ];

    // Teaching approach types with explanations
    const teachingApproaches = [
        {
            name: "Differentiated Instruction",
            description: "We recognize that students have different learning needs, abilities, and interests. Our teachers customize instruction to meet individual student needs while ensuring that all students master essential content.",
            icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        },
        {
            name: "Inquiry-Based Learning",
            description: "Students are encouraged to explore, investigate, and research topics that interest them. They learn to ask meaningful questions, conduct research, and develop their own understanding of subjects.",
            icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        },
        {
            name: "Concept-Based Instruction",
            description: "Rather than focusing solely on facts and skills, we emphasize understanding of key concepts and principles. This approach helps students develop a deeper understanding that can be transferred to new situations.",
            icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        },
        {
            name: "Cross-Curricular Connections",
            description: "We help students see how different subjects are connected to each other and to real-world issues. This approach makes learning more meaningful and helps students develop a more holistic understanding of knowledge.",
            icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
        }
    ];

    // Testimonials from teachers
    const testimonials = [
        {
            quote: "The focus on interactive and project-based learning has transformed my classroom. Students are more engaged and take ownership of their learning journey.",
            teacher: "Mrs. Rahman",
            position: "Science Teacher",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80"
        },
        {
            quote: "Incorporating digital learning tools has allowed me to personalize education for each student. The results have been remarkable in terms of both engagement and academic progress.",
            teacher: "Mr. Ahmed",
            position: "Mathematics Teacher",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80"
        },
        {
            quote: "The blend of traditional teaching with modern methodologies allows us to honor our cultural heritage while preparing students for the future. It's truly the best of both worlds.",
            teacher: "Mrs. Begum",
            position: "Language Arts Teacher",
            image: "https://images.unsplash.com/photo-1580894732930-0babd100d356?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80"
        }
    ];

    // Classroom environment factors
    const classroomFactors = [
        {
            name: "Positive Atmosphere",
            description: "We create a supportive, respectful environment where students feel safe to express themselves and take intellectual risks.",
            icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        },
        {
            name: "Student Voice & Choice",
            description: "Students have opportunities to make decisions about their learning, from choosing project topics to setting personal learning goals.",
            icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        },
        {
            name: "Growth Mindset",
            description: "We foster a belief that abilities can be developed through dedication and hard work, creating a love of learning and resilience.",
            icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
        },
        {
            name: "Reflection",
            description: "Students regularly reflect on their learning, identifying strengths, areas for improvement, and strategies for growth.",
            icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        }
    ];

    return (
        <div>
            {/* Hero Section with Animated Background */}
            <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden">
                {/* Animated shapes in background */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-white opacity-10 animate-float-slow"></div>
                    <div className="absolute top-40 -right-20 w-80 h-80 rounded-full bg-blue-400 opacity-10 animate-float-medium"></div>
                    <div className="absolute bottom-10 left-1/4 w-40 h-40 rounded-full bg-indigo-300 opacity-10 animate-float-fast"></div>
                </div>

                <div className="container mx-auto px-4 py-20 relative z-10">
                    <div className="max-w-5xl mx-auto text-center">
                        <h1 className="text-5xl font-bold mb-6 leading-tight">Teaching Methods</h1>
                        <p className="text-xl mb-10 text-blue-100 max-w-3xl mx-auto">
                            Our innovative teaching approaches are designed to inspire curiosity, foster critical thinking,
                            and develop well-rounded students prepared for future success.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <a href="#core-methods" className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition duration-300">
                                Explore Our Methods
                            </a>
                            <a href="#testimonials" className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg border border-blue-200 hover:bg-blue-800 transition duration-300">
                                Teacher Testimonials
                            </a>
                        </div>
                    </div>
                </div>

                {/* Wave SVG at bottom of hero */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
                        <path fill="#ffffff" fillOpacity="1" d="M0,128L48,138.7C96,149,192,171,288,170.7C384,171,480,149,576,149.3C672,149,768,171,864,181.3C960,192,1056,192,1152,176C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    </svg>
                </div>
            </div>

            {/* Our Educational Philosophy Section */}
            <div className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-gray-800">Our Educational Philosophy</h2>

                        <div className="flex flex-col md:flex-row items-center bg-blue-50 rounded-2xl overflow-hidden shadow-lg">
                            <div className="md:w-2/5 h-64 md:h-auto relative">
                                <img
                                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80"
                                    alt="Students in classroom"
                                    className="absolute w-full h-full object-cover"
                                />
                            </div>
                            <div className="md:w-3/5 p-8 md:p-10">
                                <p className="text-gray-700 mb-6 leading-relaxed">
                                    We believe that learning should be <span className="font-semibold text-blue-600">engaging, relevant, and personalized</span>.
                                    Our teaching methods are founded on the understanding that each student has unique strengths,
                                    interests, and learning needs. We combine traditional educational values with innovative
                                    approaches to create learning experiences that develop the whole child—intellectually,
                                    socially, emotionally, and ethically.
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    Through a balance of <span className="font-semibold text-blue-600">teacher guidance and student exploration</span>,
                                    we foster independent thinking, creativity, collaboration, and a lifelong love of learning.
                                    Our goal is to prepare students not just to succeed academically, but to thrive in a
                                    rapidly changing world where adaptability and critical thinking are essential.
                                </p>
                            </div>
                        </div>

                        <div className="mt-12 flex justify-center flex-wrap gap-4">
                            <div className="flex items-center bg-blue-50 px-5 py-3 rounded-full">
                                <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                <span className="text-gray-700 font-medium">Student-Centered Learning</span>
                            </div>
                            <div className="flex items-center bg-green-50 px-5 py-3 rounded-full">
                                <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                <span className="text-gray-700 font-medium">Critical Thinking Focus</span>
                            </div>
                            <div className="flex items-center bg-purple-50 px-5 py-3 rounded-full">
                                <svg className="w-5 h-5 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                <span className="text-gray-700 font-medium">Holistic Development</span>
                            </div>
                            <div className="flex items-center bg-amber-50 px-5 py-3 rounded-full">
                                <svg className="w-5 h-5 text-amber-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                                <span className="text-gray-700 font-medium">Future-Ready Skills</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Teaching Methods Section */}
            <div id="core-methods" className="bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Core Teaching Methods</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            Our educators employ a variety of research-backed teaching methods to create dynamic and
                            effective learning experiences for students of all ages and abilities.
                        </p>
                    </div>

                    {/* Teaching Methods Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teachingMethods.map((method) => (
                            <div
                                key={method.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <div className={`absolute inset-0 bg-gradient-to-r from-${method.color}-600/80 to-${method.color}-700/70 z-10`}></div>
                                    <img
                                        src={method.image}
                                        alt={method.name}
                                        className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 z-20">
                                        <div className={`bg-white/90 w-12 h-12 rounded-full flex items-center justify-center`}>
                                            <svg className={`w-6 h-6 text-${method.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={method.icon}></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className={`text-xl font-bold mb-3 text-${method.color}-600`}>{method.name}</h3>
                                    <p className="text-gray-600 mb-5">{method.description}</p>

                                    <h4 className="font-semibold text-gray-800 mb-2 text-sm uppercase tracking-wider">Key Benefits</h4>
                                    <ul className="space-y-2">
                                        {method.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <svg className={`w-5 h-5 text-${method.color}-500 mr-2 mt-0.5 flex-shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                                <span className="text-gray-600 text-sm">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Teaching Approaches Section */}
            <div className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Teaching Approaches</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            Beyond specific methods, our teaching is guided by broader pedagogical approaches that shape
                            how teachers design learning experiences and interact with students.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {teachingApproaches.map((approach, idx) => (
                            <div key={idx} className="flex bg-blue-50 rounded-xl overflow-hidden shadow-md p-1">
                                <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-l-lg flex items-center justify-center">
                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={approach.icon}></path>
                                    </svg>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold mb-2 text-gray-800">{approach.name}</h3>
                                    <p className="text-gray-600 text-sm">{approach.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Video Showcase - Example/Placeholder */}
            <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">See Our Teaching Methods in Action</h2>
                        <p className="text-lg text-blue-100 mb-8">
                            Watch how our innovative teaching approaches create engaging and effective learning experiences for our students.
                        </p>

                        {/* Video placeholder - in a real implementation this would be an actual video */}
                        <div className="aspect-w-16 aspect-h-9 bg-black/30 rounded-xl overflow-hidden shadow-2xl mb-8 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer transform transition-transform hover:scale-110">
                                    <svg className="w-10 h-10 text-blue-600 ml-1" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8 5v14l11-7z"></path>
                                    </svg>
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <img
                                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-1.2.1&auto=format&fit=crop&w=1650&q=80"
                                alt="Classroom video thumbnail"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition duration-300">
                                More Classroom Videos
                            </button>
                            <button className="px-6 py-3 bg-transparent text-white font-semibold rounded-lg border border-white/30 hover:bg-white/10 transition duration-300">
                                Schedule a Class Visit
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ideal Classroom Environment */}
            <div className="bg-gray-50 py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Creating the Ideal Learning Environment</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            Our teaching methods are supported by carefully crafted classroom environments that
                            promote engagement, safety, and optimal conditions for learning.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            {classroomFactors.map((factor, idx) => (
                                <div key={idx} className="bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-lg">
                                    <div className="flex items-start">
                                        <div className="mr-4 bg-blue-100 rounded-full p-3">
                                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={factor.icon}></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold mb-2 text-gray-800">{factor.name}</h3>
                                            <p className="text-gray-600">{factor.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                            <div className="md:flex">
                                <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 md:p-10">
                                    <h3 className="text-2xl font-bold mb-4">Research-Based Practices</h3>
                                    <p className="mb-6 text-blue-100">
                                        Our teaching methods and classroom environments are informed by the latest educational
                                        research on how students learn most effectively. We continuously evaluate and refine
                                        our approaches based on evidence of what works.
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center">
                                            <svg className="w-5 h-5 text-blue-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Evidence-based instructional design</span>
                                        </li>
                                        <li className="flex items-center">
                                            <svg className="w-5 h-5 text-blue-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Focus on cognitive science principles</span>
                                        </li>
                                        <li className="flex items-center">
                                            <svg className="w-5 h-5 text-blue-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Continuous improvement model</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="md:w-1/2 p-8 md:p-10">
                                    <h3 className="text-2xl font-bold mb-4 text-gray-800">Teacher Development</h3>
                                    <p className="mb-6 text-gray-600">
                                        Our teachers receive ongoing professional development to continually enhance their
                                        teaching skills and stay current with best practices in education.
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center text-gray-600">
                                            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Regular professional development workshops</span>
                                        </li>
                                        <li className="flex items-center text-gray-600">
                                            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Peer observation and collaboration</span>
                                        </li>
                                        <li className="flex items-center text-gray-600">
                                            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            <span>Advanced certification opportunities</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Teacher Testimonials Section */}
            <div id="testimonials" className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Teacher Testimonials</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            Hear from our dedicated teachers about how our teaching methods transform the learning experience.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="bg-blue-50 rounded-xl overflow-hidden shadow-md">
                                <div className="h-52 relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.teacher}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                        <h4 className="font-bold text-xl">{testimonial.teacher}</h4>
                                        <p className="text-blue-100">{testimonial.position}</p>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <svg className="w-10 h-10 text-blue-200 mb-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"></path>
                                    </svg>
                                    <p className="text-gray-600 italic mb-4">{testimonial.quote}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience Our Teaching Methods Firsthand</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                        Visit our school to see how our innovative teaching methods create engaging,
                        effective learning experiences that prepare students for future success.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="/contact" className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg shadow-md hover:bg-blue-50 transition duration-300">
                            Schedule a Visit
                        </a>
                        <a href="/admission" className="px-8 py-4 bg-blue-700 text-white font-semibold rounded-lg border border-blue-200 hover:bg-blue-800 transition duration-300">
                            Apply for Admission
                        </a>
                    </div>
                </div>
            </div>

            {/* Custom styles for animations */}
            <style jsx>{`
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-20px) translateX(15px); }
                }
                @keyframes float-medium {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-15px) translateX(-15px); }
                }
                @keyframes float-fast {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    50% { transform: translateY(-25px) translateX(10px); }
                }
                .animate-float-slow {
                    animation: float-slow 8s ease-in-out infinite;
                }
                .animate-float-medium {
                    animation: float-medium 7s ease-in-out infinite;
                }
                .animate-float-fast {
                    animation: float-fast 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default TeachingMethodsPage;