import React, { useState } from 'react';

const ClassInfo = () => {
    const [openClass, setOpenClass] = useState(null);
    const [activeFilter, setActiveFilter] = useState('all');

    const toggleClass = (id) => {
        setOpenClass(openClass === id ? null : id);
    };

    const classes = [
        {
            id: 1,
            name: "Class One",
            description: "The foundation year that introduces young students to formal education with a focus on developing basic literacy, numeracy, and social skills.",
            classTeacher: "Mrs. Fatema",
            subjects: ["Bengali", "English", "Mathematics", "Environmental Studies", "Arts and Crafts", "Physical Play and Movement"],
            schedule: "Sunday to Thursday, 9:00 AM - 1:30 PM",
            highlights: [
                "Introduction to alphabet and basic reading",
                "Number recognition and counting",
                "Hands-on learning activities",
                "Development of fine motor skills through art and crafts"
            ],
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1322"
        },
        {
            id: 2,
            name: "Class Two",
            description: "Builds on the foundation of Class One with a focus on developing reading fluency, writing skills, and basic mathematical operations.",
            classTeacher: "Mr. Karim",
            subjects: ["Bengali", "English", "Mathematics", "Environmental Studies", "Arts and Crafts", "Physical Education"],
            schedule: "Sunday to Thursday, 9:00 AM - 2:00 PM",
            highlights: [
                "Reading and comprehension skills",
                "Basic addition and subtraction",
                "Introduction to science concepts",
                "Cooperative learning activities"
            ],
            image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
        },
        {
            id: 3,
            name: "Class Three",
            description: "Extends learning with more complex language and mathematical concepts while introducing students to a broader range of subjects.",
            classTeacher: "Mrs. Sultana",
            subjects: ["Bengali", "English", "Mathematics", "Science", "Social Studies", "Religious Studies", "Arts and Crafts", "Physical Education"],
            schedule: "Sunday to Thursday, 8:30 AM - 2:00 PM",
            highlights: [
                "Multiplication and division concepts",
                "Creative writing and storytelling",
                "Basic scientific experiments",
                "Cultural awareness and social studies"
            ],
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1322"
        },
        {
            id: 4,
            name: "Class Four",
            description: "Develops higher-order thinking skills with more advanced academic content and increased focus on independent learning.",
            classTeacher: "Mr. Islam",
            subjects: ["Bengali", "English", "Mathematics", "Science", "Bangladesh & Global Studies", "Religious Studies", "Arts and Crafts", "Physical Education"],
            schedule: "Sunday to Thursday, 8:30 AM - 2:30 PM",
            highlights: [
                "Advanced mathematics with fractions and decimals",
                "Geography and environmental science",
                "Research and project-based learning",
                "Introduction to digital literacy"
            ],
            image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
        },
        {
            id: 5,
            name: "Class Five",
            description: "Final year of primary education that prepares students for the Primary Education Completion Examination (PECE) and transition to secondary education.",
            classTeacher: "Ms. Akter",
            subjects: ["Bengali", "English", "Mathematics", "Science", "Bangladesh & Global Studies", "Religious Studies", "Arts and Crafts", "Physical Education"],
            schedule: "Sunday to Thursday, 8:00 AM - 2:30 PM",
            highlights: [
                "Intensive PECE examination preparation",
                "Advanced language skills and comprehensive mathematics",
                "Critical thinking and problem-solving focus",
                "Development of study skills for secondary education"
            ],
            image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1332"
        },
        {
            id: 6,
            name: "Class Six",
            description: "Foundation year that introduces students to secondary education concepts and prepares them for the academic challenges ahead.",
            classTeacher: "Mrs. Rahman",
            subjects: ["Bengali", "English", "Mathematics", "Science", "Social Science", "Islam & Moral Education", "Arts and Crafts", "Physical Education"],
            schedule: "Sunday to Thursday, 8:00 AM - 2:30 PM",
            highlights: [
                "Introduction to basic algebra and geometry",
                "Focus on developing strong language skills in both Bengali and English",
                "Project-based learning approach for Science subjects",
                "Field trips to historical sites for Social Science"
            ],
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1322"
        },
        {
            id: 7,
            name: "Class Seven",
            description: "Builds on the foundation laid in Class Six with more advanced concepts and introduction to critical thinking skills.",
            classTeacher: "Mr. Ahmed",
            subjects: ["Bengali", "English", "Mathematics", "General Science", "Social Science", "Islam & Moral Education", "Information & Communication Technology", "Physical Education"],
            schedule: "Sunday to Thursday, 8:00 AM - 3:00 PM",
            highlights: [
                "Advanced algebraic concepts and introduction to statistics",
                "Focus on scientific inquiry and experimental design",
                "Introduction to basic programming and computer applications",
                "Public speaking and presentation skills development"
            ],
            image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
        },
        {
            id: 8,
            name: "Class Eight",
            description: "Prepares students for the Junior School Certificate (JSC) examination with comprehensive academic preparation.",
            classTeacher: "Ms. Begum",
            subjects: ["Bengali", "English", "Mathematics", "Physical Science", "Life Science", "Bangladesh & Global Studies", "Islam & Moral Education", "Information & Communication Technology", "Physical Education"],
            schedule: "Sunday to Thursday, 7:45 AM - 3:30 PM",
            highlights: [
                "Intensive JSC exam preparation and practice tests",
                "Advanced laboratory work in Physical and Life Sciences",
                "Research projects for Bangladesh & Global Studies",
                "Career guidance and counseling sessions"
            ],
            image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
        },
        {
            id: 9,
            name: "Class Nine",
            description: "First year of the Secondary School Certificate (SSC) program with specialized subject groups and board-specific curriculum.",
            classTeacher: "Dr. Hasan",
            subjects: ["Bengali", "English", "Mathematics", "Physics", "Chemistry", "Biology", "Bangladesh & Global Studies", "Religion & Moral Education", "ICT"],
            schedule: "Sunday to Thursday, 7:30 AM - 4:00 PM",
            highlights: [
                "Division into Science, Humanities, and Business Studies groups",
                "Advanced laboratory experiments in Physics, Chemistry, and Biology",
                "Introduction to specialized mathematics for Science students",
                "Regular assessment and evaluation for SSC preparation"
            ],
            image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1332"
        },
        {
            id: 10,
            name: "Class Ten",
            description: "Final year of SSC preparation with comprehensive review and preparation for board examinations.",
            classTeacher: "Mr. Khan",
            subjects: ["Bengali", "English", "Mathematics", "Physics", "Chemistry", "Biology", "Bangladesh & Global Studies", "Religion & Moral Education", "ICT"],
            schedule: "Sunday to Thursday, 7:30 AM - 4:30 PM",
            highlights: [
                "Extensive SSC preparation with mock examinations",
                "Special coaching for board examination techniques",
                "Career counseling and higher education guidance",
                "Comprehensive review of all subjects before final examinations"
            ],
            image: "https://images.unsplash.com/photo-1581726707445-75cbe4efc586?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1476"
        }
    ];

    const filteredClasses = activeFilter === 'all'
        ? classes
        : classes.filter(c => c.name.toLowerCase().includes(activeFilter));

    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-blue-600 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-40 -left-40 w-80 h-80 bg-white rounded-full"></div>
                    <div className="absolute top-40 right-0 w-60 h-60 bg-white rounded-full"></div>
                    <div className="absolute bottom-0 left-1/4 w-40 h-40 bg-white rounded-full"></div>
                    <svg className="absolute bottom-0 right-0 text-white opacity-20" width="400" height="400" viewBox="0 0 56 56" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M28 0C12.536 0 0 12.536 0 28C0 43.464 12.536 56 28 56C43.464 56 56 43.464 56 28C56 12.536 43.464 0 28 0ZM28 50.4C15.68 50.4 5.6 40.32 5.6 28C5.6 15.68 15.68 5.6 28 5.6C40.32 5.6 50.4 15.68 50.4 28C50.4 40.32 40.32 50.4 28 50.4Z" />
                    </svg>
                </div>

                <div className="container mx-auto px-4 py-24 relative z-10">
                    <div className="flex flex-col md:flex-row items-center">
                        <div className="md:w-1/2 md:pr-12 mb-10 md:mb-0">
                            <div className="text-white mb-6">
                                <h6 className="text-blue-200 font-bold text-sm uppercase tracking-wider mb-3">Discover Our</h6>
                                <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Academic <span className="text-yellow-300">Excellence</span> in Every Class</h1>
                                <div className="w-20 h-1 bg-yellow-300 mb-6"></div>
                                <p className="text-blue-100 text-lg mb-8">
                                    Our comprehensive curriculum follows the National Education Board guidelines while incorporating innovative teaching methods to ensure every student receives a world-class education.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                <a href="#class-details" className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-3 px-8 rounded-lg shadow-lg transition-colors flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                    Explore Classes
                                </a>
                                <a href="#" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-medium py-3 px-8 rounded-lg transition-colors flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    Academic Calendar
                                </a>
                            </div>
                        </div>
                        <div className="md:w-1/2 relative">
                            <div className="relative z-10">
                                <div className="bg-white p-2 rounded-lg shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                                    <img
                                        src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=1470"
                                        alt="Students in classroom"
                                        className="rounded-md h-80 w-full object-cover"
                                    />
                                </div>
                                <div className="absolute -top-6 -right-6 bg-yellow-400 text-blue-800 font-bold px-6 py-3 rounded-lg shadow-lg transform -rotate-3 text-center">
                                    <div className="text-2xl">10</div>
                                    <div className="text-sm">Class Levels</div>
                                </div>
                            </div>
                            <div className="absolute bottom-6 -left-10 bg-blue-800 text-white p-4 rounded-lg shadow-lg w-56 hidden md:block">
                                <div className="flex items-center mb-2">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                    <span className="font-semibold">Qualified Teachers</span>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                    </div>
                                    <span className="font-semibold">Modern Facilities</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Wave Separator */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="text-white">
                        <path fill="currentColor" fillOpacity="1" d="M0,224L48,218.7C96,213,192,203,288,202.7C384,203,480,213,576,229.3C672,245,768,267,864,266.7C960,267,1056,245,1152,240C1248,235,1344,245,1392,250.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    </svg>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Expert Teachers</h3>
                            <p className="text-gray-600 text-sm">Dedicated educators with specialized subject expertise</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Balanced Curriculum</h3>
                            <p className="text-gray-600 text-sm">Comprehensive academic programs with extracurricular activities</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Exam Excellence</h3>
                            <p className="text-gray-600 text-sm">Focused preparation for national board examinations</p>
                        </div>
                        <div className="text-center">
                            <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Individual Attention</h3>
                            <p className="text-gray-600 text-sm">Personalized learning experience with proper guidance</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Class Information Section - Original Content */}
            <section id="class-details" className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h6 className="text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">Education Excellence</h6>
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Classes</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
                        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                            We offer comprehensive education from Class One to Class Ten following the National Curriculum and Textbook Board (NCTB) guidelines, preparing students for PECE, JSC and SSC examinations.
                        </p>
                    </div>

                    <div className="mb-10 flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => setActiveFilter('all')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'all'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            All Classes
                        </button>
                        <button
                            onClick={() => setActiveFilter('one')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'one'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class One
                        </button>
                        <button
                            onClick={() => setActiveFilter('two')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'two'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Two
                        </button>
                        <button
                            onClick={() => setActiveFilter('three')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'three'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Three
                        </button>
                        <button
                            onClick={() => setActiveFilter('four')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'four'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Four
                        </button>
                        <button
                            onClick={() => setActiveFilter('five')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'five'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Five
                        </button>
                        <button
                            onClick={() => setActiveFilter('six')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'six'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Six
                        </button>
                        <button
                            onClick={() => setActiveFilter('seven')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'seven'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Seven
                        </button>
                        <button
                            onClick={() => setActiveFilter('eight')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'eight'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Eight
                        </button>
                        <button
                            onClick={() => setActiveFilter('nine')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'nine'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Nine
                        </button>
                        <button
                            onClick={() => setActiveFilter('ten')}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${activeFilter === 'ten'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                        >
                            Class Ten
                        </button>
                    </div>

                    <div className="space-y-8">
                        {filteredClasses.map((classItem) => (
                            <div
                                key={classItem.id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition duration-300"
                            >
                                <div
                                    className={`flex justify-between items-center p-6 cursor-pointer ${openClass === classItem.id ? 'bg-blue-50 border-b border-blue-100' : ''}`}
                                    onClick={() => toggleClass(classItem.id)}
                                >
                                    <div className="flex items-center">
                                        <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-700 text-white rounded-lg flex items-center justify-center mr-5 font-bold text-2xl shadow-md">
                                            {classItem.id}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800">{classItem.name}</h3>
                                            <p className="text-gray-600 flex items-center mt-1">
                                                <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                </svg>
                                                <span>{classItem.classTeacher}</span>

                                                <svg className="w-4 h-4 ml-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                </svg>
                                                <span>{classItem.schedule}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="bg-gray-100 rounded-full p-2 hover:bg-blue-100 transition-colors">
                                        <svg
                                            className={`w-6 h-6 text-blue-600 transform transition-transform ${openClass === classItem.id ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
                                </div>

                                {openClass === classItem.id && (
                                    <div className="p-8 bg-gradient-to-br from-white to-blue-50 animate-fadeIn">
                                        <div className="grid md:grid-cols-3 gap-10">
                                            <div className="md:col-span-2 space-y-8">
                                                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                                                    <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                                        <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                        </svg>
                                                        About This Class
                                                    </h4>
                                                    <p className="text-gray-700 leading-relaxed">{classItem.description}</p>
                                                </div>

                                                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                                                    <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                                        <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                                        </svg>
                                                        Subjects Offered
                                                    </h4>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        {classItem.subjects.map((subject, index) => (
                                                            <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg hover:bg-blue-50 transition-colors">
                                                                <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                                    </svg>
                                                                </div>
                                                                <span className="text-gray-700 font-medium">{subject}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                                                    <h4 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                                        <svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                                                        </svg>
                                                        Class Highlights
                                                    </h4>
                                                    <ul className="space-y-3">
                                                        {classItem.highlights.map((highlight, index) => (
                                                            <li key={index} className="flex items-start">
                                                                <svg className="w-5 h-5 mr-3 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                                </svg>
                                                                <span className="text-gray-700">{highlight}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                                                    <img
                                                        src={classItem.image}
                                                        alt={`${classItem.name} classroom`}
                                                        className="w-full h-56 object-cover"
                                                    />
                                                    <div className="p-6 bg-white">
                                                        <h4 className="text-xl font-semibold text-gray-800 mb-3">Classroom Environment</h4>
                                                        <p className="text-gray-600 text-sm">Our classrooms are designed to provide an optimal learning environment with modern facilities and technology integration.</p>
                                                    </div>
                                                </div>

                                                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
                                                    <h4 className="text-xl font-semibold mb-4 flex items-center">
                                                        <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                        </svg>
                                                        Class Teacher
                                                    </h4>
                                                    <div className="flex items-center mb-4">
                                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4">
                                                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                            </svg>
                                                        </div>
                                                        <div>
                                                            <h5 className="font-bold">{classItem.classTeacher}</h5>
                                                            <p className="text-blue-100 text-sm">Head of Class {classItem.id}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-blue-100 text-sm mb-5">Experienced educator specialized in guiding students through their academic journey with personalized attention.</p>
                                                    <a href="#" className="inline-block bg-white text-blue-600 hover:bg-blue-50 transition-colors px-4 py-2 rounded-lg text-sm font-medium">
                                                        View Profile
                                                    </a>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-8 flex flex-wrap gap-4 justify-end">
                                            <a href="#" className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors px-6 py-3 rounded-lg text-sm font-medium flex items-center">
                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                                </svg>
                                                View Curriculum
                                            </a>
                                            <a href="#" className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:from-blue-700 hover:to-indigo-800 transition-colors px-6 py-3 rounded-lg text-sm font-medium flex items-center shadow-md">
                                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                                Class Schedule Details
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {filteredClasses.length === 0 && (
                        <div className="text-center py-16">
                            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <h4 className="text-xl font-medium text-gray-500">No classes found</h4>
                            <p className="text-gray-400 mt-2">Try another filter option</p>
                            <button
                                onClick={() => setActiveFilter('all')}
                                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                            >
                                View All Classes
                            </button>
                        </div>
                    )}

                    <div className="mt-16 text-center">
                        <a href="#" className="inline-block bg-blue-600 text-white hover:bg-blue-700 transition-colors px-8 py-3 rounded-lg text-base font-medium shadow-lg">
                            Apply for Admission
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ClassInfo;