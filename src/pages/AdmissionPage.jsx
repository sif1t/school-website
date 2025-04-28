import React, { useState } from 'react';

const AdmissionPage = () => {
    // State for application form
    const [formData, setFormData] = useState({
        studentName: '',
        dateOfBirth: '',
        gender: '',
        appliedClass: '',
        parentName: '',
        contactNumber: '',
        email: '',
        address: '',
        previousSchool: '',
        message: ''
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Here you would typically send the data to your backend
        alert('Application submitted successfully! We will contact you soon.');
        // Reset form
        setFormData({
            studentName: '',
            dateOfBirth: '',
            gender: '',
            appliedClass: '',
            parentName: '',
            contactNumber: '',
            email: '',
            address: '',
            previousSchool: '',
            message: ''
        });
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-blue-600 text-white">
                <div className="container mx-auto px-4 py-16">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Admission Information</h1>
                        <p className="text-xl mb-6 text-blue-100 max-w-3xl mx-auto">Join our school community and embark on a journey of academic excellence and personal growth.</p>
                    </div>
                </div>
            </section>

            {/* Admission Process */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Admission Process</h2>

                    <div className="grid md:grid-cols-4 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600 flex flex-col items-center text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <span className="text-blue-600 font-bold text-2xl">1</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Submit Application</h3>
                            <p className="text-gray-600">Fill out the online application form with all required information.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600 flex flex-col items-center text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <span className="text-blue-600 font-bold text-2xl">2</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Entrance Test</h3>
                            <p className="text-gray-600">Qualified applicants will be invited for an entrance test.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600 flex flex-col items-center text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <span className="text-blue-600 font-bold text-2xl">3</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Interview</h3>
                            <p className="text-gray-600">Selected candidates and their parents will be called for an interview.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600 flex flex-col items-center text-center">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <span className="text-blue-600 font-bold text-2xl">4</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-800">Final Selection</h3>
                            <p className="text-gray-600">Admission offer will be given based on test and interview performance.</p>
                        </div>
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

            {/* Eligibility Criteria */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Eligibility Criteria</h2>

                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-4 text-blue-600">Age Requirements</h3>
                            <ul className="list-disc pl-5 mb-6 space-y-2 text-gray-600">
                                <li>Class 6: Minimum 10 years and maximum 12 years as of July 31, 2025</li>
                                <li>Class 7: Minimum 11 years and maximum 13 years as of July 31, 2025</li>
                                <li>Class 8: Minimum 12 years and maximum 14 years as of July 31, 2025</li>
                                <li>Class 9: Minimum 13 years and maximum 15 years as of July 31, 2025</li>
                                <li>Class 10: Minimum 14 years and maximum 16 years as of July 31, 2025</li>
                            </ul>

                            <h3 className="text-xl font-semibold mb-4 text-blue-600">Academic Requirements</h3>
                            <ul className="list-disc pl-5 mb-6 space-y-2 text-gray-600">
                                <li>Minimum 60% marks in the previous academic year</li>
                                <li>Good conduct certificate from the previous school</li>
                                <li>Passing the entrance exam with at least 50% marks</li>
                            </ul>

                            <h3 className="text-xl font-semibold mb-4 text-blue-600">Required Documents</h3>
                            <ul className="list-disc pl-5 space-y-2 text-gray-600">
                                <li>Birth certificate</li>
                                <li>Previous school's report cards (last 2 years)</li>
                                <li>Transfer certificate from previous school</li>
                                <li>Passport-sized photographs (4)</li>
                                <li>Address proof</li>
                                <li>Parent/Guardian ID proof</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fee Structure */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Fee Structure</h2>

                    <div className="max-w-3xl mx-auto">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount (Annual)</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Application Fee</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳500</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Admission Fee (One time)</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳15,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Tuition Fee (Class 6-8)</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳48,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Tuition Fee (Class 9-10)</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳60,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Laboratory Fee</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳5,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Library Fee</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳2,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Examination Fee</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳3,000</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Extracurricular Activities</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳4,000</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="p-6 bg-blue-50 border-t">
                                <p className="text-sm text-gray-600">* Fees can be paid in two installments (July and December)</p>
                                <p className="text-sm text-gray-600">* Sibling discount of 10% on tuition fee is available for the second child</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Form */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Apply for Admission</h2>

                    <div className="max-w-3xl mx-auto">
                        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">Student Full Name *</label>
                                    <input
                                        type="text"
                                        id="studentName"
                                        name="studentName"
                                        value={formData.studentName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                                    <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        value={formData.dateOfBirth}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                                    <select
                                        id="gender"
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="appliedClass" className="block text-sm font-medium text-gray-700 mb-1">Applying for Class *</label>
                                    <select
                                        id="appliedClass"
                                        name="appliedClass"
                                        value={formData.appliedClass}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    >
                                        <option value="">Select Class</option>
                                        <option value="6">Class 6</option>
                                        <option value="7">Class 7</option>
                                        <option value="8">Class 8</option>
                                        <option value="9">Class 9</option>
                                        <option value="10">Class 10</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="parentName" className="block text-sm font-medium text-gray-700 mb-1">Parent/Guardian Name *</label>
                                    <input
                                        type="text"
                                        id="parentName"
                                        name="parentName"
                                        value={formData.parentName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
                                    <input
                                        type="tel"
                                        id="contactNumber"
                                        name="contactNumber"
                                        value={formData.contactNumber}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="previousSchool" className="block text-sm font-medium text-gray-700 mb-1">Previous School</label>
                                    <input
                                        type="text"
                                        id="previousSchool"
                                        name="previousSchool"
                                        value={formData.previousSchool}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="mt-6">
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Complete Address *</label>
                                <textarea
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                ></textarea>
                            </div>

                            <div className="mt-6">
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Additional Information</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                ></textarea>
                            </div>

                            <div className="mt-8 text-center">
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white hover:bg-blue-700 font-medium py-2 px-6 rounded-md transition-colors shadow-md inline-flex items-center"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                    </svg>
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Frequently Asked Questions</h2>

                    <div className="max-w-3xl mx-auto space-y-6">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2 text-blue-600">What is the student-teacher ratio?</h3>
                            <p className="text-gray-600">We maintain a student-teacher ratio of 20:1 to ensure personalized attention to each student.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2 text-blue-600">Is there a school bus facility?</h3>
                            <p className="text-gray-600">Yes, we provide school bus services covering most areas of the city. The transportation fee varies based on the distance.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2 text-blue-600">What extracurricular activities are offered?</h3>
                            <p className="text-gray-600">We offer a wide range of activities including sports (cricket, football, basketball), arts, music, debate, robotics club, and science club.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2 text-blue-600">Is there any scholarship program?</h3>
                            <p className="text-gray-600">Yes, we offer merit-based scholarships to students who excel academically. Additionally, we provide financial aid to deserving students from economically weaker sections.</p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-semibold mb-2 text-blue-600">What is the medium of instruction?</h3>
                            <p className="text-gray-600">The medium of instruction is English, with Bengali taught as a second language. We follow the national curriculum prescribed by the education board.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact for Admission */}
            <section className="py-16 bg-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
                    <p className="text-xl mb-8 max-w-3xl mx-auto">Contact our admission office for more information or schedule a campus visit.</p>
                    <div className="flex justify-center gap-4 flex-wrap">
                        <a href="tel:+8801700000000" className="bg-white text-blue-600 hover:bg-blue-50 font-medium py-2 px-6 rounded-full shadow-md transition-colors inline-flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                            </svg>
                            +880 1700-000000
                        </a>
                        <a href="mailto:admissions@bengalischool.edu.bd" className="bg-transparent hover:bg-blue-500 border border-white text-white font-medium py-2 px-6 rounded-full transition-colors inline-flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                            admissions@bengalischool.edu.bd
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdmissionPage;