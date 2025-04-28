import React, { useState } from 'react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // In a real application, you would send this data to a server
        setSubmitted(true);
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
        });
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white">
                <div className="container mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold mb-4 text-center">Contact Us</h1>
                    <p className="text-xl max-w-3xl mx-auto text-center">
                        We'd love to hear from you. Feel free to reach out with any questions or inquiries.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white rounded-lg shadow-md p-8">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Send Us a Message</h2>

                        {submitted ? (
                            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                                Thank you for your message! We will get back to you shortly.
                            </div>
                        ) : null}

                        <form onSubmit={handleSubmit}>
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 mb-1">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-gray-700 mb-1">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label htmlFor="phone" className="block text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-gray-700 mb-1">Subject *</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label htmlFor="message" className="block text-gray-700 mb-1">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Information</h2>

                        <div className="bg-gray-50 rounded-lg shadow-sm p-6 mb-6">
                            <div className="flex items-start mb-4">
                                <div className="bg-blue-100 rounded-full p-2 mr-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Address</h3>
                                    <p className="text-gray-600">123 School Road, Dhaka 1230, Bangladesh</p>
                                </div>
                            </div>

                            <div className="flex items-start mb-4">
                                <div className="bg-blue-100 rounded-full p-2 mr-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Phone</h3>
                                    <p className="text-gray-600">+880 1234 567890</p>
                                    <p className="text-gray-600">+880 1987 654321</p>
                                </div>
                            </div>

                            <div className="flex items-start mb-4">
                                <div className="bg-blue-100 rounded-full p-2 mr-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Email</h3>
                                    <p className="text-gray-600">info@bengalischool.edu.bd</p>
                                    <p className="text-gray-600">admission@bengalischool.edu.bd</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-blue-100 rounded-full p-2 mr-4">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800">Office Hours</h3>
                                    <p className="text-gray-600">Sunday - Thursday: 8:00 AM - 4:00 PM</p>
                                    <p className="text-gray-600">Friday - Saturday: Closed</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-gray-50 rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-4">Connect With Us</h3>
                            <div className="flex space-x-4">
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                                    </svg>
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-blue-400 text-white p-2 rounded-full hover:bg-blue-500 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                    </svg>
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 2.163c-3.151 0-3.507.014-4.733.07-2.275.104-3.323 1.196-3.428 3.428-.056 1.227-.07 1.582-.07 4.733s.014 3.507.07 4.733c.105 2.232 1.153 3.324 3.428 3.428 1.226.056 1.582.07 4.733.07s3.507-.014 4.733-.07c2.275-.104 3.323-1.196 3.428-3.428.056-1.226.07-1.582.07-4.733s-.014-3.507-.07-4.733c-.105-2.232-1.153-3.324-3.428-3.428-1.226-.056-1.582-.07-4.733-.07zm0 3.621c3.323 0 6.017 2.695 6.017 6.017s-2.694 6.017-6.017 6.017c-3.322 0-6.016-2.694-6.016-6.017s2.694-6.017 6.016-6.017zm0 9.933c2.16 0 3.913-1.752 3.913-3.913 0-2.161-1.752-3.913-3.913-3.913-2.16 0-3.912 1.752-3.912 3.913 0 2.16 1.752 3.913 3.912 3.913zm7.677-10.182c0 .777-.632 1.408-1.41 1.408-.776 0-1.407-.631-1.407-1.408 0-.777.631-1.408 1.408-1.408.778 0 1.409.631 1.409 1.408z" />
                                    </svg>
                                </a>
                                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="bg-gray-100 py-8">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Find Us</h2>
                    <div className="h-96 rounded-lg overflow-hidden shadow-md">
                        {/* Replace with actual Google Maps iframe or use a library like react-leaflet */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233667.82239298398!2d90.27923753740105!3d23.780887456214645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1653458251675!5m2!1sen!2sbd"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="School Location"
                        ></iframe>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="container mx-auto px-4 py-12">
                <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Frequently Asked Questions</h2>

                <div className="max-w-3xl mx-auto space-y-4">
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-blue-600 mb-2">What are your school hours?</h3>
                        <p className="text-gray-600">Our school hours are from 8:00 AM to 3:00 PM, Sunday through Thursday. The administrative office is open from 8:00 AM to 4:00 PM on the same days.</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-blue-600 mb-2">How can I apply for admission?</h3>
                        <p className="text-gray-600">Admission information and forms are available on our website's Admission page. You can also visit our administrative office to collect an application form during office hours.</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-blue-600 mb-2">Do you provide transportation services?</h3>
                        <p className="text-gray-600">Yes, we provide transportation services to various areas in the city. Please contact our administrative office for routes and fees.</p>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="font-semibold text-blue-600 mb-2">When does the new academic year start?</h3>
                        <p className="text-gray-600">Our academic year typically starts in January. However, please check our Announcements section for specific dates for the upcoming academic year.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;