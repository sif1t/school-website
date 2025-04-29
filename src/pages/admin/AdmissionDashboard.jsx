import React, { useState, useEffect } from 'react';

const AdmissionDashboard = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/students');

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const data = await response.json();
            setStudents(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch student data. Please try again.');
            console.error('Error fetching students:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            const response = await fetch(`/api/students/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ applicationStatus: newStatus }),
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            // Update student status in the local state
            setStudents(prevStudents =>
                prevStudents.map(student =>
                    student._id === id ? { ...student, applicationStatus: newStatus } : student
                )
            );

            // If the current selected student is the one being updated, update it
            if (selectedStudent && selectedStudent._id === id) {
                setSelectedStudent({ ...selectedStudent, applicationStatus: newStatus });
            }

        } catch (err) {
            setError('Failed to update student status. Please try again.');
            console.error('Error updating student status:', err);
        }
    };

    const handleDeleteStudent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this application?')) {
            return;
        }

        try {
            const response = await fetch(`/api/students/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            // Remove student from the local state
            setStudents(prevStudents => prevStudents.filter(student => student._id !== id));

            // If the current selected student is the one being deleted, clear it
            if (selectedStudent && selectedStudent._id === id) {
                setSelectedStudent(null);
            }

        } catch (err) {
            setError('Failed to delete student application. Please try again.');
            console.error('Error deleting student:', err);
        }
    };

    const filteredStudents = students.filter(student => {
        // Status filter
        if (filter !== 'all' && student.applicationStatus !== filter) {
            return false;
        }

        // Search term filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            return (
                student.studentName.toLowerCase().includes(searchLower) ||
                student.parentName.toLowerCase().includes(searchLower) ||
                student.email.toLowerCase().includes(searchLower) ||
                student.contactNumber.includes(searchTerm) ||
                student.appliedClass.toString().includes(searchTerm)
            );
        }

        return true;
    });

    // Format date for better display
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    // Get status badge color
    const getStatusBadgeColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'under-review':
                return 'bg-blue-100 text-blue-800';
            case 'approved':
                return 'bg-green-100 text-green-800';
            case 'rejected':
                return 'bg-red-100 text-red-800';
            case 'waitlisted':
                return 'bg-purple-100 text-purple-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <h1 className="text-3xl font-bold text-gray-900">Student Admissions Dashboard</h1>
                    <div className="mt-6">
                        <div className="bg-white shadow-md rounded-lg p-6">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                                <div className="mb-4 md:mb-0 flex flex-col md:flex-row gap-4">
                                    {/* Filter buttons */}
                                    <div className="inline-flex rounded-md shadow-sm" role="group">
                                        <button
                                            type="button"
                                            onClick={() => setFilter('all')}
                                            className={`px-4 py-2 text-sm font-medium rounded-l-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            All
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilter('pending')}
                                            className={`px-4 py-2 text-sm font-medium ${filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            Pending
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilter('under-review')}
                                            className={`px-4 py-2 text-sm font-medium ${filter === 'under-review' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            Under Review
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilter('approved')}
                                            className={`px-4 py-2 text-sm font-medium ${filter === 'approved' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            Approved
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilter('rejected')}
                                            className={`px-4 py-2 text-sm font-medium ${filter === 'rejected' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            Rejected
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFilter('waitlisted')}
                                            className={`px-4 py-2 text-sm font-medium rounded-r-lg ${filter === 'waitlisted' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            Waitlisted
                                        </button>
                                    </div>
                                </div>

                                {/* Search bar */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Search applications..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <div className="absolute left-3 top-2.5">
                                        <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Error message */}
                            {error && (
                                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                                    <div className="flex">
                                        <div className="flex-shrink-0">
                                            <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="ml-3">
                                            <p className="text-sm text-red-700">{error}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Loading state */}
                            {loading ? (
                                <div className="flex justify-center items-center h-32">
                                    <svg className="animate-spin -ml-1 mr-3 h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    <span className="text-lg font-medium text-gray-500">Loading admissions data...</span>
                                </div>
                            ) : (
                                <div className="flex flex-col md:flex-row">
                                    {/* Students list */}
                                    <div className={`w-full ${selectedStudent ? 'md:w-1/2' : 'md:w-full'} mb-6 md:mb-0 ${selectedStudent ? 'md:pr-4' : ''}`}>
                                        <div className="border rounded-lg overflow-hidden">
                                            <table className="min-w-full divide-y divide-gray-200">
                                                <thead className="bg-gray-50">
                                                    <tr>
                                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Student
                                                        </th>
                                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                                                            Class
                                                        </th>
                                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                                                            Date
                                                        </th>
                                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Status
                                                        </th>
                                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                            Action
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-200">
                                                    {filteredStudents.length > 0 ? (
                                                        filteredStudents.map(student => (
                                                            <tr
                                                                key={student._id}
                                                                onClick={() => setSelectedStudent(student)}
                                                                className="hover:bg-gray-50 cursor-pointer"
                                                            >
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <div className="flex items-center">
                                                                        <div className="text-sm font-medium text-gray-900">
                                                                            {student.studentName}
                                                                        </div>
                                                                    </div>
                                                                    <div className="text-xs text-gray-500 mt-1">
                                                                        {student.email}
                                                                    </div>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                                                                    <div className="text-sm text-gray-900">Class {student.appliedClass}</div>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                                                                    {formatDate(student.applicationDate)}
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(student.applicationStatus)}`}>
                                                                        {student.applicationStatus?.charAt(0).toUpperCase() + student.applicationStatus?.slice(1).replace('-', ' ')}
                                                                    </span>
                                                                </td>
                                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                                    <button
                                                                        className="text-blue-600 hover:text-blue-900 mr-2"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setSelectedStudent(student);
                                                                        }}
                                                                    >
                                                                        View
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                                                                No applications found
                                                            </td>
                                                        </tr>
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    {/* Selected student details */}
                                    {selectedStudent && (
                                        <div className="w-full md:w-1/2 md:pl-4">
                                            <div className="bg-white border rounded-lg p-6">
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-lg font-medium leading-6 text-gray-900">Application Details</h3>
                                                    <button
                                                        className="text-gray-400 hover:text-gray-500"
                                                        onClick={() => setSelectedStudent(null)}
                                                    >
                                                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                <div className="mt-4 pb-4 border-b border-gray-200">
                                                    <div className="flex justify-between">
                                                        <h4 className="text-md font-medium text-gray-500">Student Information</h4>
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(selectedStudent.applicationStatus)}`}>
                                                            {selectedStudent.applicationStatus?.charAt(0).toUpperCase() + selectedStudent.applicationStatus?.slice(1).replace('-', ' ')}
                                                        </span>
                                                    </div>
                                                    <dl className="mt-2 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Full name</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.studentName}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Applied for</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">Class {selectedStudent.appliedClass}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Date of birth</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{formatDate(selectedStudent.dateOfBirth)}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Gender</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.gender?.charAt(0).toUpperCase() + selectedStudent.gender?.slice(1)}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Previous school</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.previousSchool || 'N/A'}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Previous grades</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.previousGrade || 'N/A'}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Blood group</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.bloodGroup || 'N/A'}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Health issues</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.healthIssues || 'None'}</dd>
                                                        </div>
                                                    </dl>
                                                </div>

                                                <div className="mt-4 pb-4 border-b border-gray-200">
                                                    <h4 className="text-md font-medium text-gray-500">Parent/Guardian Information</h4>
                                                    <dl className="mt-2 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Name</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.parentName}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Relationship</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.relationship}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Email</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.email}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.contactNumber}</dd>
                                                        </div>
                                                        <div className="sm:col-span-1">
                                                            <dt className="text-sm font-medium text-gray-500">Alternate phone</dt>
                                                            <dd className="mt-1 text-sm text-gray-900">{selectedStudent.alternateContactNumber || 'N/A'}</dd>
                                                        </div>
                                                    </dl>
                                                </div>

                                                <div className="mt-4 pb-4 border-b border-gray-200">
                                                    <h4 className="text-md font-medium text-gray-500">Address</h4>
                                                    <div className="mt-2">
                                                        <p className="text-sm text-gray-900">{selectedStudent.address}</p>
                                                    </div>
                                                </div>

                                                {selectedStudent.additionalNotes && (
                                                    <div className="mt-4 pb-4 border-b border-gray-200">
                                                        <h4 className="text-md font-medium text-gray-500">Additional Notes</h4>
                                                        <div className="mt-2">
                                                            <p className="text-sm text-gray-900">{selectedStudent.additionalNotes}</p>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="mt-6 flex flex-wrap gap-2 justify-between">
                                                    <div className="flex flex-wrap gap-2">
                                                        <select
                                                            className="block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                                                            value={selectedStudent.applicationStatus}
                                                            onChange={(e) => handleStatusChange(selectedStudent._id, e.target.value)}
                                                        >
                                                            <option value="pending">Pending</option>
                                                            <option value="under-review">Under Review</option>
                                                            <option value="approved">Approved</option>
                                                            <option value="rejected">Rejected</option>
                                                            <option value="waitlisted">Waitlisted</option>
                                                        </select>
                                                    </div>
                                                    <button
                                                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                                        onClick={() => handleDeleteStudent(selectedStudent._id)}
                                                    >
                                                        <svg className="mr-2 -ml-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                        Delete Application
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdmissionDashboard;