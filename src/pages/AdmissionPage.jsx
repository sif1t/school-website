import React, { useState } from 'react';

const AdmissionPage = () => {
    // State for application form - enhanced with all fields in our database schema
    const [formData, setFormData] = useState({
        studentName: '',
        dateOfBirth: '',
        gender: '',
        appliedClass: '',
        previousSchool: '',
        previousGrade: '',
        parentName: '',
        relationship: 'Parent',
        contactNumber: '',
        alternateContactNumber: '',
        email: '',
        address: '',
        bloodGroup: '',
        healthIssues: '',
        additionalNotes: ''
    });

    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError(null);

        try {
            const response = await fetch('/api/students', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const data = await response.json();
            console.log('Form submitted successfully:', data);

            // Reset form and show success message
            setFormData({
                studentName: '',
                dateOfBirth: '',
                gender: '',
                appliedClass: '',
                previousSchool: '',
                previousGrade: '',
                parentName: '',
                relationship: 'Parent',
                contactNumber: '',
                alternateContactNumber: '',
                email: '',
                address: '',
                bloodGroup: '',
                healthIssues: '',
                additionalNotes: ''
            });

            setSubmitSuccess(true);
            setTimeout(() => {
                setSubmitSuccess(false);
            }, 5000);

        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitError(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            {/* Hero Section - Modernized with professional design */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
                {/* Background pattern overlay for depth */}
                <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/diagmonds-light.png')" }}></div>

                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full -mt-20 -mr-20 opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500 to-indigo-400 rounded-full -mb-32 -ml-32 opacity-20"></div>

                <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h5 className="uppercase tracking-wider text-blue-200 text-sm md:text-base font-semibold mb-4">Admission 2025-26</h5>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">Begin Your Journey <span className="block mt-2">With Bengali School</span></h1>

                        {/* Decorative line */}
                        <div className="w-24 h-1 bg-blue-300 mx-auto mb-8"></div>

                        <p className="text-lg md:text-xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed">
                            Join our dynamic learning community where excellence, creativity, and character development
                            come together to create a foundation for lifelong success.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <a href="#application-form" className="bg-white text-blue-700 hover:bg-blue-50 font-medium py-3 px-8 rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl inline-flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                </svg>
                                Apply Now
                            </a>
                            <a href="#admission-process" className="bg-transparent border border-white text-white hover:bg-white hover:text-blue-700 font-medium py-3 px-8 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg inline-flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>

                {/* Wave shape divider */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0">
                    <svg className="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
                    </svg>
                </div>
            </section>

            {/* Admission Process - Redesigned with professional cards and effects */}
            <section id="admission-process" className="py-16 md:py-20 bg-white relative">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/lined-paper-2.png')" }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Step by Step</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">Our Admission Process</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto my-6"></div>
                        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                            Follow these four simple steps to join Bengali School and become part of our vibrant learning community.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Submit Application",
                                desc: "Complete our online application form with all required information. Ensure all details are accurate for smoother processing.",
                                icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
                                color: "blue"
                            },
                            {
                                step: "02",
                                title: "Entrance Assessment",
                                desc: "Qualified applicants will be invited to take our entrance assessment to evaluate their academic readiness.",
                                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
                                color: "indigo"
                            },
                            {
                                step: "03",
                                title: "Interview",
                                desc: "Selected candidates and parents will be invited for a brief interview to discuss expectations and answer questions.",
                                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
                                color: "purple"
                            },
                            {
                                step: "04",
                                title: "Final Selection",
                                desc: "Admission offers will be extended based on assessment results, interview performance, and available seats.",
                                icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                                color: "green"
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2 relative overflow-hidden"
                            >
                                {/* Step number */}
                                <div className="absolute -right-4 -top-4 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity rounded-full bg-gradient-to-br from-gray-600 to-gray-900 flex items-center justify-center">
                                    <span className="text-5xl font-bold text-white">{item.step}</span>
                                </div>

                                {/* Icon */}
                                <div className={`bg-${item.color}-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-${item.color}-600 transition-colors duration-300`}>
                                    <svg className={`w-8 h-8 text-${item.color}-600 group-hover:text-white transition-colors duration-300`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
                                    </svg>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                <p className="text-gray-600 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <a href="#application-form" className="inline-block bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                            Apply Now
                        </a>
                    </div>
                </div>
            </section>

            {/* Important Dates */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Important Dates</h2>

                    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Application Opens</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">May 1, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Application Deadline</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">May 30, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Entrance Test</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">June 10, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Interview</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">June 15-20, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Results Announcement</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">June 25, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Fee Payment Deadline</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">July 5, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Orientation</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">July 15, 2025</td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Classes Begin</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">July 20, 2025</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Eligibility Criteria - Redesigned with modern cards */}
            <section className="py-16 md:py-20 bg-gray-50 relative">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')" }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Requirements</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">Eligibility Criteria</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto my-6"></div>
                        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                            Review our admission eligibility requirements to ensure your child meets the criteria for enrollment.
                        </p>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Age Requirements */}
                            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="bg-blue-100 text-blue-700 w-14 h-14 rounded-full mb-6 flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4 text-gray-800">Age Requirements</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 1: 5-7 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 2: 6-8 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 3: 7-9 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 4: 8-10 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 5: 9-11 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 6: 10-12 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 7: 11-13 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 8: 12-14 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 9: 13-15 years</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Class 10: 14-16 years</span>
                                    </li>
                                </ul>
                                <p className="mt-4 text-sm text-gray-500 italic">All ages as of July 31, 2025</p>
                            </div>

                            {/* Academic Requirements */}
                            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="bg-indigo-100 text-indigo-700 w-14 h-14 rounded-full mb-6 flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4 text-gray-800">Academic Requirements</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-indigo-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Minimum 60% marks in previous academic year</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-indigo-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Good conduct certificate from previous school</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-indigo-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Score at least 50% in our entrance assessment</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Required Documents */}
                            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                <div className="bg-green-100 text-green-700 w-14 h-14 rounded-full mb-6 flex items-center justify-center">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-4 text-gray-800">Required Documents</h3>
                                <ul className="space-y-3 text-gray-600">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Birth certificate (original)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Report cards (last 2 years)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Transfer certificate</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>4 passport-sized photographs</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                        </svg>
                                        <span>Address & ID proof</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fee Structure - Enhanced with professional design */}
            <section className="py-16 md:py-20 bg-white relative">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cream-paper.png')" }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Investment in Education</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">Fee Structure</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto my-6"></div>
                        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                            Our transparent fee structure is designed to provide quality education while ensuring value for your investment.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead>
                                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600">
                                        <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">Fee Type</th>
                                        <th className="px-6 py-4 text-right text-xs font-medium text-white uppercase tracking-wider">Amount (Annual)</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {[
                                        { type: "Application Fee", amount: "৳500", note: null },
                                        { type: "Admission Fee", amount: "৳15,000", note: "One-time payment" },
                                        { type: "Tuition Fee (Class 1-3)", amount: "৳36,000", note: null },
                                        { type: "Tuition Fee (Class 4-5)", amount: "৳42,000", note: null },
                                        { type: "Tuition Fee (Class 6-8)", amount: "৳48,000", note: null },
                                        { type: "Tuition Fee (Class 9-10)", amount: "৳60,000", note: null },
                                        { type: "Laboratory Fee", amount: "৳5,000", note: null },
                                        { type: "Library Fee", amount: "৳2,000", note: null },
                                        { type: "Examination Fee", amount: "৳3,000", note: null },
                                        { type: "Extracurricular Activities", amount: "৳4,000", note: null }
                                    ].map((item, index) => (
                                        <tr key={index} className={`${index % 2 === 0 ? 'bg-white' : 'bg-blue-50'} hover:bg-blue-50 transition-colors`}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <div className="font-medium text-gray-900">{item.type}</div>
                                                {item.note && <div className="text-xs text-gray-500 mt-1">{item.note}</div>}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-medium">{item.amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-gray-200">
                                <h4 className="text-lg font-semibold text-gray-800 mb-3">Payment Information</h4>
                                <ul className="space-y-2 text-sm text-gray-700">
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <span>Fees can be paid in two installments (July and December)</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <span>Sibling discount of 10% on tuition fee is available for second child onwards</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <span>Late payment fee of ৳500 applies after the due date</span>
                                    </li>
                                    <li className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                        </svg>
                                        <span>Transportation fees are separate and depend on the distance</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex justify-center mt-8">
                            <a href="#application-form" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                                <span>Apply for financial aid</span>
                                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Form - Enhanced with additional fields for our database */}
            <section id="application-form" className="py-16 md:py-20 bg-gray-50 relative">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/brushed-alum.png')" }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Get Started</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">Apply for Admission</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto my-6"></div>
                        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                            Fill out the application form below to start your child's educational journey with Bengali School.
                            All information will be securely stored in our database.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {submitSuccess && (
                            <div className="mb-8 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <svg className="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm">Application submitted successfully! We will contact you soon with further details.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {submitError && (
                            <div className="mb-8 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <svg className="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm">There was an error submitting your application. Please try again or contact the admission office.</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-xl shadow-xl border border-gray-200">
                            {/* Form Header */}
                            <div className="mb-10 pb-6 border-b border-gray-200">
                                <div className="flex items-center">
                                    <div className="bg-blue-600 rounded-full p-3 mr-4">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Student Information</h3>
                                        <p className="text-gray-600 text-sm mt-1">Fields marked with <span className="text-red-500">*</span> are required</p>
                                    </div>
                                </div>
                            </div>

                            {/* Form Grid - Student Information */}
                            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mb-12">
                                <div>
                                    <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">Student Full Name <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="text"
                                            id="studentName"
                                            name="studentName"
                                            value={formData.studentName}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                            placeholder="Enter full name as per records"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="date"
                                            id="dateOfBirth"
                                            name="dateOfBirth"
                                            value={formData.dateOfBirth}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <select
                                            id="gender"
                                            name="gender"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150 appearance-none"
                                            required
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="appliedClass" className="block text-sm font-medium text-gray-700 mb-1">Applying for Class <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <select
                                            id="appliedClass"
                                            name="appliedClass"
                                            value={formData.appliedClass}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150 appearance-none"
                                            required
                                        >
                                            <option value="">Select Class</option>
                                            <option value="1">Class 1</option>
                                            <option value="2">Class 2</option>
                                            <option value="3">Class 3</option>
                                            <option value="4">Class 4</option>
                                            <option value="5">Class 5</option>
                                            <option value="6">Class 6</option>
                                            <option value="7">Class 7</option>
                                            <option value="8">Class 8</option>
                                            <option value="9">Class 9</option>
                                            <option value="10">Class 10</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Parent/Guardian Information */}
                            <div className="mb-10 pb-6 border-b border-gray-200">
                                <div className="flex items-center">
                                    <div className="bg-indigo-600 rounded-full p-3 mr-4">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Parent/Guardian Information</h3>
                                        <p className="text-gray-600 text-sm mt-1">Primary contact details for communication</p>
                                    </div>
                                </div>
                            </div>

                            {/* Form Grid - Parent Information */}
                            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mb-12">
                                <div>
                                    <label htmlFor="parentName" className="block text-sm font-medium text-gray-700 mb-1">Parent/Guardian Name <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="text"
                                            id="parentName"
                                            name="parentName"
                                            value={formData.parentName}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                            placeholder="Full name of parent/guardian"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="relationship" className="block text-sm font-medium text-gray-700 mb-1">Relationship <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <select
                                            id="relationship"
                                            name="relationship"
                                            value={formData.relationship}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150 appearance-none"
                                            required
                                        >
                                            <option value="Parent">Parent</option>
                                            <option value="Guardian">Guardian</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-1">Contact Number <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="tel"
                                            id="contactNumber"
                                            name="contactNumber"
                                            value={formData.contactNumber}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                            placeholder="e.g. +880 1700-000000"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="alternateContactNumber" className="block text-sm font-medium text-gray-700 mb-1">Alternate Contact Number</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="tel"
                                            id="alternateContactNumber"
                                            name="alternateContactNumber"
                                            value={formData.alternateContactNumber}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            placeholder="e.g. +880 1700-000000"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                            placeholder="your@email.com"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Information */}
                            <div className="mb-10 pb-6 border-b border-gray-200">
                                <div className="flex items-center">
                                    <div className="bg-green-600 rounded-full p-3 mr-4">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Additional Details</h3>
                                        <p className="text-gray-600 text-sm mt-1">Complete your application with these additional details</p>
                                    </div>
                                </div>
                            </div>

                            {/* Final Form Fields */}
                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="previousSchool" className="block text-sm font-medium text-gray-700 mb-1">Previous School (if applicable)</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="text"
                                            id="previousSchool"
                                            name="previousSchool"
                                            value={formData.previousSchool}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            placeholder="Name of previous school"
                                        />
                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="previousGrade" className="block text-sm font-medium text-gray-700 mb-1">Previous Grade/Score</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <input
                                            type="text"
                                            id="previousGrade"
                                            name="previousGrade"
                                            value={formData.previousGrade}
                                            onChange={handleChange}
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            placeholder="Previous academic performance"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Complete Address <span className="text-red-500">*</span></label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <textarea
                                            id="address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            rows="3"
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            required
                                            placeholder="House/Flat no., Road, Area, City"
                                        ></textarea>
                                        <div className="absolute top-3 right-0 pr-3 flex items-start pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                                    <div>
                                        <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <select
                                                id="bloodGroup"
                                                name="bloodGroup"
                                                value={formData.bloodGroup}
                                                onChange={handleChange}
                                                className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            >
                                                <option value="">Select Blood Group</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="healthIssues" className="block text-sm font-medium text-gray-700 mb-1">Health Issues (if any)</label>
                                        <div className="mt-1 relative rounded-md shadow-sm">
                                            <input
                                                type="text"
                                                id="healthIssues"
                                                name="healthIssues"
                                                value={formData.healthIssues}
                                                onChange={handleChange}
                                                className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                                placeholder="Any health issues we should be aware of"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-700 mb-1">Additional Information / Special Requirements</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <textarea
                                            id="additionalNotes"
                                            name="additionalNotes"
                                            value={formData.additionalNotes}
                                            onChange={handleChange}
                                            rows="3"
                                            className="block w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-gray-700 transition duration-150"
                                            placeholder="Any additional information we should know about the student"
                                        ></textarea>
                                        <div className="absolute top-3 right-0 pr-3 flex items-start pointer-events-none">
                                            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center">
                                <div className="text-sm text-gray-600 mb-4 sm:mb-0">
                                    <p>By submitting this form, you agree to our <a href="#" className="text-blue-600 hover:underline">admission policies</a>.</p>
                                </div>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className={`bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {submitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                                            </svg>
                                            Submit Application
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* FAQ Section - Interactive Accordion Style */}
            <section className="py-16 md:py-20 bg-white relative">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')" }}></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">Have Questions?</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-800">Frequently Asked Questions</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto my-6"></div>
                        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
                            Find answers to common questions about our admission process, school policies, and programs.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {[
                            {
                                question: "What is the student-teacher ratio at Bengali School?",
                                answer: "We maintain an ideal student-teacher ratio of approximately 20:1 to ensure that each student receives personalized attention and guidance. This helps create an effective learning environment where teachers can address individual student needs."
                            },
                            {
                                question: "Is there a school bus facility available?",
                                answer: "Yes, we provide comprehensive school bus services covering most areas of the city. The transportation fee varies based on the distance from school. All our buses are equipped with GPS tracking and are supervised by trained attendants to ensure student safety."
                            },
                            {
                                question: "What extracurricular activities are offered?",
                                answer: "We offer a wide range of extracurricular activities including sports (cricket, football, basketball, badminton), performing arts (music, dance, drama), visual arts, debate and public speaking, robotics club, science club, literary club, and community service opportunities. Our goal is to nurture well-rounded individuals with diverse interests and talents."
                            },
                            {
                                question: "Is there any scholarship program for meritorious students?",
                                answer: "Yes, we offer merit-based scholarships to students who demonstrate exceptional academic performance. Additionally, we provide financial aid to deserving students from economically disadvantaged backgrounds. Scholarship decisions are based on entrance test performance, previous academic records, and financial need assessment."
                            },
                            {
                                question: "What is the medium of instruction at Bengali School?",
                                answer: "The primary medium of instruction is English, with Bengali taught as a compulsory subject. We follow the national curriculum prescribed by the education board while incorporating modern teaching methodologies to enhance learning outcomes."
                            },
                            {
                                question: "What are the school timings?",
                                answer: "School hours are from 8:00 AM to 2:30 PM, Sunday through Thursday. The school remains closed on Friday and Saturday. We also offer supervised after-school programs until 4:30 PM for students participating in extracurricular activities."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="mb-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform border border-gray-100 overflow-hidden">
                                <details className="group">
                                    <summary className="flex justify-between items-center font-medium cursor-pointer p-6 text-gray-900">
                                        <span className="text-lg font-semibold">{faq.question}</span>
                                        <span className="transition-transform duration-500 group-open:rotate-180">
                                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                            </svg>
                                        </span>
                                    </summary>
                                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                                    </div>
                                </details>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-gray-600 mb-4">Still have questions? Contact our admission office directly.</p>
                        <a href="#contact-section" className="inline-block text-blue-600 hover:text-blue-800 font-medium border-b-2 border-blue-600 hover:border-blue-800 transition-colors">
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>

            {/* Contact for Admission - Redesigned for more professional look */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white relative overflow-hidden">
                {/* Background pattern for depth */}
                <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Still Have Questions?</h2>
                    <div className="w-24 h-1 bg-blue-300 mx-auto mb-8"></div>
                    <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-blue-100">
                        Our admissions team is ready to assist you. Contact us or schedule a campus visit to learn more about our programs.
                    </p>

                    <div className="flex justify-center gap-6 flex-wrap">
                        <a href="tel:+8801700000000"
                            className="group bg-white text-blue-600 hover:text-white hover:bg-blue-800 font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 inline-flex items-center transform hover:-translate-y-1 hover:shadow-xl border border-transparent">
                            <div className="bg-blue-100 group-hover:bg-blue-700 w-10 h-10 rounded-full flex items-center justify-center mr-3 transition-colors">
                                <svg className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="block text-xs opacity-80 group-hover:opacity-100">Call Us Directly</span>
                                <span className="block">+880 1700-000000</span>
                            </div>
                        </a>

                        <a href="mailto:admissions@bengalischool.edu.bd"
                            className="group bg-blue-500 hover:bg-white text-white hover:text-blue-700 font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 inline-flex items-center transform hover:-translate-y-1 hover:shadow-xl border border-blue-400 hover:border-blue-200">
                            <div className="bg-blue-600 group-hover:bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mr-3 transition-colors">
                                <svg className="w-5 h-5 text-blue-100 group-hover:text-blue-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="block text-xs opacity-80 group-hover:opacity-100">Email Us</span>
                                <span className="block">admissions@bengalischool.edu.bd</span>
                            </div>
                        </a>

                        <a href="#"
                            className="group bg-indigo-500 hover:bg-white text-white hover:text-indigo-700 font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 inline-flex items-center transform hover:-translate-y-1 hover:shadow-xl border border-indigo-400 hover:border-indigo-200">
                            <div className="bg-indigo-600 group-hover:bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center mr-3 transition-colors">
                                <svg className="w-5 h-5 text-indigo-100 group-hover:text-indigo-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12m0 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                </svg>
                            </div>
                            <div className="text-left">
                                <span className="block text-xs opacity-80 group-hover:opacity-100">Schedule Visit</span>
                                <span className="block">Book Campus Tour</span>
                            </div>
                        </a>
                    </div>

                    <div className="mt-12 inline-flex items-center justify-center space-x-2 text-sm">
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Office Hours:
                        </span>
                        <span className="text-blue-100">Sunday - Thursday, 9:00 AM - 4:00 PM</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdmissionPage;