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
                        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Curriculum</h2>
                        <p className="mb-8 text-gray-600">
                            Our curriculum follows the National Curriculum and Textbook Board (NCTB) guidelines while incorporating additional resources and activities to enrich the learning experience. We focus on developing both academic knowledge and practical skills that prepare students for further education and future careers.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                            {curriculumDetails.map((item, index) => (
                                <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-sm">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xl font-semibold text-blue-600">{item.subject}</h3>
                                        <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">{item.classes}</span>
                                    </div>
                                    <p className="text-gray-600">{item.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 bg-blue-50 rounded-lg">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800">Assessment System</h3>
                            <p className="text-gray-600 mb-4">
                                Our assessment system includes a combination of continuous evaluation and traditional examinations:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-gray-600">
                                <li>Regular class tests and quizzes (20%)</li>
                                <li>Homework and assignments (15%)</li>
                                <li>Project work and presentations (15%)</li>
                                <li>Mid-term examinations (20%)</li>
                                <li>Final examinations (30%)</li>
                            </ul>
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
                        <h2 className="text-3xl font-bold mb-6 text-gray-800">Academic Facilities</h2>
                        <p className="mb-8 text-gray-600">
                            We provide state-of-the-art facilities to support academic excellence and create an optimal learning environment. Our campus is equipped with modern amenities that enhance the educational experience of our students.
                        </p>

                        <div className="space-y-8">
                            {facilities.map((facility, index) => (
                                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <div className="md:flex">
                                        <div className="md:w-1/3">
                                            <img src={facility.image} alt={facility.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="p-6 md:w-2/3">
                                            <h3 className="text-xl font-semibold mb-3 text-gray-800">{facility.name}</h3>
                                            <p className="text-gray-600">{facility.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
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