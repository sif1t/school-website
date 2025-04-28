import React, { useState } from 'react';

const ClassInfo = () => {
    const [openClass, setOpenClass] = useState(null);

    const toggleClass = (id) => {
        setOpenClass(openClass === id ? null : id);
    };

    const classes = [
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

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Classes</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        We offer comprehensive education from Class Six to Class Ten following the National Curriculum and Textbook Board (NCTB) guidelines, preparing students for JSC and SSC examinations.
                    </p>
                </div>

                <div className="space-y-6">
                    {classes.map((classItem) => (
                        <div
                            key={classItem.id}
                            className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            <div
                                className={`flex justify-between items-center p-6 cursor-pointer ${openClass === classItem.id ? 'bg-blue-50' : ''}`}
                                onClick={() => toggleClass(classItem.id)}
                            >
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                                        {classItem.id}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">{classItem.name}</h3>
                                        <p className="text-gray-600 text-sm">{classItem.classTeacher} | {classItem.schedule}</p>
                                    </div>
                                </div>
                                <div>
                                    <svg
                                        className={`w-5 h-5 text-blue-600 transform transition-transform ${openClass === classItem.id ? 'rotate-180' : ''}`}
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
                                <div className="p-6 pt-0 border-t border-gray-100">
                                    <div className="grid md:grid-cols-3 gap-8">
                                        <div className="md:col-span-2">
                                            <p className="text-gray-700 mb-6">{classItem.description}</p>

                                            <div className="mb-6">
                                                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                                                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                                    </svg>
                                                    Subjects Offered
                                                </h4>
                                                <div className="grid grid-cols-2 gap-2">
                                                    {classItem.subjects.map((subject, index) => (
                                                        <div key={index} className="flex items-center">
                                                            <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                                            </svg>
                                                            <span className="text-gray-700">{subject}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                                                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                                                    </svg>
                                                    Class Highlights
                                                </h4>
                                                <ul className="list-disc pl-8 space-y-2">
                                                    {classItem.highlights.map((highlight, index) => (
                                                        <li key={index} className="text-gray-700">{highlight}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="rounded-lg overflow-hidden shadow-sm">
                                                <img
                                                    src={classItem.image}
                                                    alt={`${classItem.name} classroom`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="mt-6 bg-blue-50 rounded-lg p-4">
                                                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                                                    <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                                    </svg>
                                                    Class Teacher
                                                </h4>
                                                <p className="text-gray-700 mb-1">{classItem.classTeacher}</p>
                                                <a href="#" className="text-blue-600 hover:text-blue-800 text-sm flex items-center">
                                                    View profile
                                                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                                    </svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex justify-end">
                                        <a href="#" className="bg-blue-600 text-white hover:bg-blue-700 transition-colors px-4 py-2 rounded-md text-sm font-medium flex items-center">
                                            Class Schedule Details
                                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ClassInfo;