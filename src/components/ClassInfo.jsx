import React, { useState } from 'react';

const ClassInfo = () => {
    const [activeClass, setActiveClass] = useState(null);

    const classes = [
        {
            grade: 'Class 6',
            subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies', 'Religious Studies', 'Physical Education'],
            schedule: 'Sunday - Thursday, 8:00 AM - 2:00 PM',
            teachers: ['Ms. Rahman (Bengali)', 'Mr. Karim (Mathematics)', 'Ms. Akhter (Science)'],
            description: 'Foundation level focusing on building core academic skills and knowledge base. Students are introduced to fundamental concepts across all subjects.',
            iconClass: 'bg-blue-100 text-blue-500'
        },
        {
            grade: 'Class 7',
            subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies', 'Religious Studies', 'Physical Education'],
            schedule: 'Sunday - Thursday, 8:30 AM - 2:30 PM',
            teachers: ['Ms. Islam (Bengali)', 'Mr. Sarkar (Mathematics)', 'Ms. Parvin (Science)'],
            description: 'Building on the foundation year, Class 7 introduces more complex concepts and critical thinking skills.',
            iconClass: 'bg-green-100 text-green-500'
        },
        {
            grade: 'Class 8',
            subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies', 'Religious Studies', 'Information & Communication Technology', 'Physical Education'],
            schedule: 'Sunday - Thursday, 8:30 AM - 3:00 PM',
            teachers: ['Mr. Ahmed (Bengali)', 'Ms. Zaman (Mathematics)', 'Mr. Hossain (Science)'],
            description: 'This class prepares students for the Junior School Certificate (JSC) examination with focused curriculum and exam preparation.',
            iconClass: 'bg-yellow-100 text-yellow-600'
        },
        {
            grade: 'Class 9',
            subjects: ['Bengali', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Studies', 'Computer Science'],
            schedule: 'Sunday - Thursday, 8:00 AM - 3:30 PM',
            teachers: ['Dr. Khan (Science)', 'Ms. Begum (Mathematics)', 'Mr. Siddique (Computer Science)'],
            description: 'First year of the two-year Secondary School Certificate (SSC) program. Students choose their academic groups (Science, Humanities, or Business Studies).',
            iconClass: 'bg-purple-100 text-purple-500'
        },
        {
            grade: 'Class 10',
            subjects: ['Bengali', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Social Studies', 'Computer Science'],
            schedule: 'Sunday - Thursday, 8:00 AM - 4:00 PM',
            teachers: ['Dr. Rahman (Physics)', 'Ms. Khatun (Chemistry)', 'Mr. Islam (Mathematics)'],
            description: 'Final year of Secondary School Certificate (SSC) preparation. Intensive focus on board exam preparation with regular mock tests.',
            iconClass: 'bg-red-100 text-red-500'
        },
    ];

    const toggleClass = (index) => {
        setActiveClass(activeClass === index ? null : index);
    };

    return (
        <div className="py-8 bg-gray-50 rounded-lg shadow-inner">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Our Academic Classes</h2>

                <div className="grid grid-cols-1 gap-6">
                    {classes.map((classInfo, index) => (
                        <div
                            key={index}
                            className="border rounded-lg shadow-md bg-white overflow-hidden transition-all duration-300"
                        >
                            <div
                                className="flex justify-between items-center p-4 cursor-pointer"
                                onClick={() => toggleClass(index)}
                            >
                                <div className="flex items-center">
                                    <div className={`w-12 h-12 rounded-full ${classInfo.iconClass} flex items-center justify-center mr-4`}>
                                        <span className="font-bold">{classInfo.grade.split(' ')[1]}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-800">{classInfo.grade}</h3>
                                        <p className="text-gray-600 text-sm">{classInfo.subjects.length} subjects • {classInfo.schedule}</p>
                                    </div>
                                </div>
                                <div>
                                    <svg
                                        className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${activeClass === index ? 'transform rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </div>
                            </div>

                            {activeClass === index && (
                                <div className="p-4 border-t bg-gray-50">
                                    <p className="text-gray-700 mb-4">{classInfo.description}</p>

                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <h4 className="font-semibold text-gray-800 mb-2">Subjects</h4>
                                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                                {classInfo.subjects.map((subject, idx) => (
                                                    <li key={idx}>{subject}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-gray-800 mb-2">Schedule</h4>
                                            <p className="text-gray-600">{classInfo.schedule}</p>
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-gray-800 mb-2">Key Teachers</h4>
                                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                                {classInfo.teachers.map((teacher, idx) => (
                                                    <li key={idx}>{teacher}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClassInfo;