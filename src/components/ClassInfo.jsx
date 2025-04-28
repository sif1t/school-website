import React from 'react';

const ClassInfo = () => {
    const classes = [
        { grade: 'Class 6', subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies'] },
        { grade: 'Class 7', subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies'] },
        { grade: 'Class 8', subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies'] },
        { grade: 'Class 9', subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies', 'Computer Science'] },
        { grade: 'Class 10', subjects: ['Bengali', 'English', 'Mathematics', 'Science', 'Social Studies', 'Computer Science'] },
    ];

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Class Information</h2>
            <ul className="space-y-4">
                {classes.map((classInfo, index) => (
                    <li key={index} className="border p-4 rounded-lg shadow">
                        <h3 className="text-xl font-semibold">{classInfo.grade}</h3>
                        <p className="mt-2">Subjects:</p>
                        <ul className="list-disc list-inside">
                            {classInfo.subjects.map((subject, idx) => (
                                <li key={idx}>{subject}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ClassInfo;