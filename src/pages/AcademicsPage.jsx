import React, { useState } from 'react';
import ClassInfo from '../components/ClassInfo';

const AcademicsPage = () => {
    const [activeTab, setActiveTab] = useState('curriculum');

    const facilities = [
        {
            name: "Science Laboratory",
            image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1486&q=80",
            description: "Our well-equipped science laboratories provide students with hands-on experience in physics, chemistry, and biology experiments. The labs are updated regularly to incorporate modern scientific equipment and technologies."
        },
        {
            name: "Computer Lab",
            image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efd?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
            description: "Our computer lab features modern computers with high-speed internet access. Students learn programming, web development, and various digital skills essential for the 21st century."
        },
        {
            name: "Library",
            image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80",
            description: "Our extensive library houses over 5,000 books covering academic subjects, literature, reference materials, and periodicals. It provides a quiet and conducive environment for reading and research."
        },
        {
            name: "Digital Classroom",
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1422&q=80",
            description: "All classrooms are equipped with smart boards and audiovisual systems to facilitate interactive learning and digital presentations. Teachers use technology to enhance the learning experience."
        }
    ];

    const curriculumDetails = [
        {
            subject: 'Languages',
            description: 'Our language curriculum focuses on developing strong communication skills in Bengali and English. Students learn grammar, literature, and composition while developing critical reading and writing skills.',
            classes: 'Classes 1-10'
        },
        {
            subject: 'Mathematics',
            description: 'Our mathematics curriculum develops logical thinking, problem-solving abilities, and quantitative reasoning. Students progress from basic arithmetic to advanced algebra, geometry, and statistics.',
            classes: 'Classes 1-10'
        },
        {
            subject: 'Science',
            description: 'Our science curriculum starts with environmental studies in primary classes, general science in junior classes, and branches into physics, chemistry, and biology in higher classes. Practical experiments complement theoretical learning.',
            classes: 'Classes 1-10'
        },
        {
            subject: 'Social Studies',
            description: 'Social studies cover history, geography, civics, and economics. Students learn about Bangladesh and global societies, developing an understanding of cultural, historical, and political contexts.',
            classes: 'Classes 1-10'
        },
        {
            subject: 'Computer Science',
            description: 'Students learn computer fundamentals, programming basics, and information technology applications. Higher classes focus on programming languages and practical software development.',
            classes: 'Classes 4-10'
        },
        {
            subject: 'Religious Studies',
            description: 'Students learn about religious principles, ethics, and moral values in accordance with their respective faiths while promoting respect for all religions.',
            classes: 'Classes 1-10'
        },
        {
            subject: 'Arts and Crafts',
            description: 'Our arts program develops creativity, fine motor skills, and aesthetic appreciation through various mediums including drawing, painting, and crafts.',
            classes: 'Classes 1-8'
        },
        {
            subject: 'Physical Education',
            description: 'Physical education promotes healthy lifestyles, teamwork, and physical fitness through organized games, sports, and exercises.',
            classes: 'Classes 1-10'
        }
    ];

    const teachingMethods = [
        {
            name: 'Interactive Learning',
            icon: 'M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z',
            description: 'We encourage two-way communication between teachers and students through discussions, Q&A sessions, and collaborative activities.'
        },
        {
            name: 'Project-Based Learning',
            icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
            description: 'Students work on real-world projects that require research, collaboration, and problem-solving, helping them apply theoretical knowledge practically.'
        },
        {
            name: 'Digital Learning',
            icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
            description: 'We integrate digital tools and resources into our teaching to enhance learning experiences and prepare students for the digital age.'
        },
        {
            name: 'Group Activities',
            icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
            description: 'Students collaborate in groups to solve problems, complete projects, and learn teamwork, leadership, and communication skills.'
        },
        {
            name: 'Visual Learning',
            icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
            description: 'We use diagrams, charts, videos, and other visual aids to help students understand complex concepts more easily.'
        },
        {
            name: 'Formative Assessment',
            icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
            description: 'Regular quizzes, class participation, and informal assessments help teachers track students\' progress and adjust teaching methods accordingly.'
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
                <div className="container mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold mb-4 text-center">Academic Excellence</h1>
                    <p className="text-xl max-w-3xl mx-auto text-center">
                        Our comprehensive academic program is designed to foster intellectual curiosity, critical thinking, and a love for learning in every student.
                    </p>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap">
                        <button
                            className={`py-4 px-6 focus:outline-none ${activeTab === 'curriculum' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'}`}
                            onClick={() => setActiveTab('curriculum')}
                        >
                            Curriculum
                        </button>
                        <button
                            className={`py-4 px-6 focus:outline-none ${activeTab === 'teaching' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'}`}
                            onClick={() => setActiveTab('teaching')}
                        >
                            Teaching Methods
                        </button>
                        <button
                            className={`py-4 px-6 focus:outline-none ${activeTab === 'facilities' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'}`}
                            onClick={() => setActiveTab('facilities')}
                        >
                            Academic Facilities
                        </button>
                        <button
                            className={`py-4 px-6 focus:outline-none ${activeTab === 'classes' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'}`}
                            onClick={() => setActiveTab('classes')}
                        >
                            Classes
                        </button>
                    </div>
                </div>
            </div>

            {/* Tab Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Curriculum */}
                {activeTab === 'curriculum' && (
                    <div>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 relative inline-block">
                                Our Curriculum
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-blue-600 mt-2"></div>
                            </h2>
                            <p className="mb-0 text-gray-600 text-lg max-w-4xl mx-auto">
                                Our curriculum follows the National Curriculum and Textbook Board (NCTB) guidelines while incorporating additional resources and activities to enrich the learning experience. We focus on developing both academic knowledge and practical skills that prepare students for further education and future careers.
                            </p>
                        </div>

                        {/* Curriculum Philosophy */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 md:p-12 rounded-xl mb-16 shadow-lg">
                            <div className="md:flex items-center">
                                <div className="md:w-1/4 mb-6 md:mb-0 md:pr-8">
                                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                        </svg>
                                    </div>
                                </div>
                                <div className="md:w-3/4">
                                    <h3 className="text-2xl font-bold mb-4">Our Educational Philosophy</h3>
                                    <p className="text-blue-100 mb-4">We believe that education should develop the whole child—intellectually, socially, physically, and ethically. Our curriculum is designed to be comprehensive, balanced, and relevant to modern needs while respecting cultural heritage.</p>
                                    <div className="flex flex-wrap gap-4">
                                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">Student-Centered Learning</span>
                                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">Critical Thinking</span>
                                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">Practical Application</span>
                                        <span className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium">Future-Ready Skills</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Subject Categories */}
                        <div className="mb-16">
                            <h3 className="text-2xl font-semibold mb-8 text-center text-gray-800">Core Subject Areas</h3>
                            <div className="grid md:grid-cols-4 gap-4 mb-8">
                                <div className="bg-blue-50 p-6 rounded-xl text-center">
                                    <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-bold text-gray-800">Languages</h4>
                                </div>
                                <div className="bg-amber-50 p-6 rounded-xl text-center">
                                    <div className="bg-amber-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-bold text-gray-800">Mathematics</h4>
                                </div>
                                <div className="bg-green-50 p-6 rounded-xl text-center">
                                    <div className="bg-green-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-bold text-gray-800">Science</h4>
                                </div>
                                <div className="bg-purple-50 p-6 rounded-xl text-center">
                                    <div className="bg-purple-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-bold text-gray-800">Social Studies</h4>
                                </div>
                            </div>
                        </div>

                        {/* Subject Details */}
                        <div className="space-y-12 mb-16">
                            {curriculumDetails.map((item, index) => (
                                <div key={index} className={`bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg ${index % 2 === 0 ? 'md:flex' : 'md:flex flex-row-reverse'}`}>
                                    <div className={`md:w-1/3 bg-gradient-to-br p-8 flex flex-col justify-center items-center text-center ${item.subject === 'Languages' ? 'from-blue-500 to-blue-700' :
                                            item.subject === 'Mathematics' ? 'from-amber-500 to-amber-700' :
                                                item.subject === 'Science' ? 'from-green-500 to-green-700' :
                                                    item.subject === 'Social Studies' ? 'from-purple-500 to-purple-700' :
                                                        item.subject === 'Computer Science' ? 'from-indigo-500 to-indigo-700' :
                                                            item.subject === 'Religious Studies' ? 'from-teal-500 to-teal-700' :
                                                                item.subject === 'Arts and Crafts' ? 'from-pink-500 to-pink-700' :
                                                                    'from-orange-500 to-orange-700'
                                        } text-white`}>
                                        <h3 className="text-2xl font-bold mb-2">{item.subject}</h3>
                                        <span className="bg-white/20 text-white px-4 py-1 rounded-full text-sm font-medium">{item.classes}</span>
                                    </div>
                                    <div className="md:w-2/3 p-8">
                                        <p className="text-gray-600 text-lg mb-4">{item.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {item.subject === 'Languages' && (
                                                <>
                                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Bengali</span>
                                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">English</span>
                                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Literature</span>
                                                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Grammar</span>
                                                </>
                                            )}
                                            {item.subject === 'Mathematics' && (
                                                <>
                                                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Algebra</span>
                                                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Geometry</span>
                                                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Statistics</span>
                                                    <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Arithmetic</span>
                                                </>
                                            )}
                                            {item.subject === 'Science' && (
                                                <>
                                                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Physics</span>
                                                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Chemistry</span>
                                                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Biology</span>
                                                    <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Environmental Science</span>
                                                </>
                                            )}
                                            {item.subject === 'Social Studies' && (
                                                <>
                                                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">History</span>
                                                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">Geography</span>
                                                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">Civics</span>
                                                    <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">Economics</span>
                                                </>
                                            )}
                                            {item.subject === 'Computer Science' && (
                                                <>
                                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">Programming</span>
                                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">Computer Applications</span>
                                                    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">Digital Literacy</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Assessment System */}
                        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
                            <div className="md:flex items-start">
                                <div className="md:w-1/3 mb-6 md:mb-0 md:pr-10">
                                    <h3 className="text-2xl font-bold mb-4 text-gray-800">Assessment System</h3>
                                    <p className="text-gray-600">
                                        Our comprehensive assessment system balances continuous evaluation with traditional examinations to provide a holistic view of student progress and achievement.
                                    </p>
                                    <div className="mt-6">
                                        <a href="#" className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800">
                                            View detailed grading policy
                                            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                                <div className="md:w-2/3">
                                    <div className="bg-gray-50 rounded-lg p-8">
                                        <div className="space-y-6">
                                            <div className="flex items-center">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: '20%' }}></div>
                                                </div>
                                                <span className="ml-4 w-16 text-right font-semibold text-gray-700">20%</span>
                                                <span className="ml-4 text-gray-600">Regular class tests and quizzes</span>
                                            </div>
                                            <div className="flex items-center">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: '15%' }}></div>
                                                </div>
                                                <span className="ml-4 w-16 text-right font-semibold text-gray-700">15%</span>
                                                <span className="ml-4 text-gray-600">Homework and assignments</span>
                                            </div>
                                            <div className="flex items-center">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: '15%' }}></div>
                                                </div>
                                                <span className="ml-4 w-16 text-right font-semibold text-gray-700">15%</span>
                                                <span className="ml-4 text-gray-600">Project work and presentations</span>
                                            </div>
                                            <div className="flex items-center">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: '20%' }}></div>
                                                </div>
                                                <span className="ml-4 w-16 text-right font-semibold text-gray-700">20%</span>
                                                <span className="ml-4 text-gray-600">Mid-term examinations</span>
                                            </div>
                                            <div className="flex items-center">
                                                <div className="w-full bg-gray-200 rounded-full h-3">
                                                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: '30%' }}></div>
                                                </div>
                                                <span className="ml-4 w-16 text-right font-semibold text-gray-700">30%</span>
                                                <span className="ml-4 text-gray-600">Final examinations</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Academic Calendar */}
                        <div className="text-center">
                            <h3 className="text-2xl font-semibold mb-4 text-gray-800">Academic Calendar</h3>
                            <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
                                Our structured academic calendar ensures systematic coverage of the curriculum with timely assessments and adequate breaks.
                            </p>
                            <div className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg shadow-md transition-colors">
                                Download Academic Calendar
                            </div>
                        </div>
                    </div>
                )}

                {/* Teaching Methods */}
                {activeTab === 'teaching' && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Teaching Methods</h2>
                        <p className="mb-8 text-gray-600">
                            At Bengali School, we employ diverse teaching methodologies to cater to different learning styles and ensure every student reaches their full potential. Our teachers are trained in modern pedagogical approaches that engage students actively in the learning process.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6">
                            {teachingMethods.map((method, index) => (
                                <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={method.icon}></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-semibold mb-2 text-gray-800">{method.name}</h3>
                                    <p className="text-gray-600">{method.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 bg-green-50 rounded-lg">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800">Teacher Development</h3>
                            <p className="text-gray-600 mb-4">
                                We invest in continuous professional development for our teachers to ensure they stay updated with the latest educational research and teaching techniques. Regular workshops, training sessions, and peer learning opportunities help our faculty enhance their teaching skills.
                            </p>
                        </div>
                    </div>
                )}

                {/* Academic Facilities */}
                {activeTab === 'facilities' && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Academic Facilities</h2>
                        <p className="mb-12 text-gray-600 text-lg max-w-4xl mx-auto text-center">
                            We provide state-of-the-art facilities to support academic excellence and create an optimal learning environment.
                            Our campus is equipped with modern amenities that enhance the educational experience of our students.
                        </p>

                        <div className="space-y-16">
                            {facilities.map((facility, index) => (
                                <div key={index} className={`bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                                    <div className="md:flex items-stretch">
                                        <div className="md:w-1/2 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-blue-900 opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                            <img
                                                src={facility.image}
                                                alt={facility.name}
                                                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                                            />
                                            <h3 className="text-2xl md:hidden font-bold text-white absolute bottom-4 left-4 drop-shadow-lg">{facility.name}</h3>
                                        </div>
                                        <div className="p-8 md:p-10 md:w-1/2 flex flex-col justify-center">
                                            <div className="mb-4">
                                                <div className="w-12 h-1 bg-blue-600"></div>
                                                <h3 className="text-2xl font-bold mt-2 text-gray-800 hidden md:block">{facility.name}</h3>
                                            </div>
                                            <p className="text-gray-600 text-lg leading-relaxed mb-6">{facility.description}</p>
                                            <div className="flex flex-wrap gap-4 mt-auto">
                                                {facility.name === "Science Laboratory" && (
                                                    <>
                                                        <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">Physics Lab</span>
                                                        <span className="px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">Chemistry Lab</span>
                                                        <span className="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-full text-sm font-medium">Biology Lab</span>
                                                    </>
                                                )}
                                                {facility.name === "Computer Lab" && (
                                                    <>
                                                        <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">30+ Workstations</span>
                                                        <span className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">High-speed Internet</span>
                                                        <span className="px-4 py-2 bg-pink-50 text-pink-700 rounded-full text-sm font-medium">Development Tools</span>
                                                    </>
                                                )}
                                                {facility.name === "Library" && (
                                                    <>
                                                        <span className="px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium">5000+ Books</span>
                                                        <span className="px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">Digital Catalog</span>
                                                        <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">Study Areas</span>
                                                    </>
                                                )}
                                                {facility.name === "Digital Classroom" && (
                                                    <>
                                                        <span className="px-4 py-2 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">Smart Boards</span>
                                                        <span className="px-4 py-2 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium">AV Systems</span>
                                                        <span className="px-4 py-2 bg-sky-50 text-sky-700 rounded-full text-sm font-medium">Interactive Learning</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Additional Facilities Showcase */}
                        <div className="mt-16 pt-16 border-t border-gray-100">
                            <h3 className="text-2xl font-bold mb-8 text-center text-gray-800">Additional Learning Spaces</h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                                    <div className="bg-blue-50 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Language Lab</h4>
                                    <p className="text-gray-500 text-sm">Audio-visual learning for language mastery</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                                    <div className="bg-green-50 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Math Resource Center</h4>
                                    <p className="text-gray-500 text-sm">Models and tools for mathematical concepts</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                                    <div className="bg-purple-50 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Art Studio</h4>
                                    <p className="text-gray-500 text-sm">Creative space with art supplies and equipment</p>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                                    <div className="bg-orange-50 w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                                        </svg>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 mb-1">Outdoor Learning Area</h4>
                                    <p className="text-gray-500 text-sm">Natural environment for hands-on exploration</p>
                                </div>
                            </div>
                        </div>

                        {/* Facilities Stats */}
                        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-10 text-white">
                            <h3 className="text-2xl font-bold mb-8 text-center">Our Facilities at a Glance</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                                <div className="text-center">
                                    <div className="text-4xl font-bold mb-2">4</div>
                                    <div className="text-blue-100">Science Labs</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold mb-2">5000+</div>
                                    <div className="text-blue-100">Library Books</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold mb-2">30+</div>
                                    <div className="text-blue-100">Computers</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-4xl font-bold mb-2">15</div>
                                    <div className="text-blue-100">Digital Classrooms</div>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-16 text-center">
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Want to see our facilities in person?</h3>
                            <p className="text-gray-600 mb-6">Schedule a campus tour and experience our learning environment firsthand.</p>
                            <a href="#" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg shadow-md transition-colors">
                                Book a Campus Tour
                            </a>
                        </div>
                    </div>
                )}

                {/* Classes */}
                {activeTab === 'classes' && (
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Classes</h2>
                        <p className="mb-8 text-gray-600">
                            We offer comprehensive education for students from class one to class ten. Each grade follows a structured curriculum with specialized teachers for different subjects. Class sizes are kept optimal to ensure personalized attention to each student.
                        </p>

                        <ClassInfo />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AcademicsPage;