// ContactUs.jsx
import React, { useState } from "react";
import Footer from "../Footer";
import Navbar from "../Header";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <section
        className="min-h-screen flex items-center justify-center p-4 pt-32 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('src/assets/img/first-lego-league-competition--kigali-16-march-2024_53591565730_o.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative w-full max-w-4xl">
          <div className="form-container bg-gray-900/80 rounded-xl shadow-2xl overflow-hidden border border-white/20">
            <div className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-400">Contact Us</h2>
                <p className="text-gray-300 mt-2">We'd love to hear from you</p>
              </div>
              <form
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                onSubmit={handleSubmit}
              >
                {/* Left Column */}
                <div className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-white block text-sm font-medium text-gray-700 mb-1"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="text-white bg-transparent w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-white block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="Enter your email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="text-white bg-transparent w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="text-white block text-sm font-medium text-gray-700 mb-1"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      placeholder="Type the subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="text-white bg-transparent w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col justify-between space-y-6">
                  <div>
                    <label
                      htmlFor="message"
                      className="text-white block text-sm font-medium text-gray-700 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows="8"
                      placeholder="Type your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      className="text-white bg-transparent w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 h-full"
                    ></textarea>
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="text-white bg-transparent w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-3 px-4 rounded-lg hover:opacity-90 transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
            <div className="text-white bg-white/90 px-8 py-4 text-center border-t border-white/20">
              <p className="text-sm text-gray-600">
                We'll get back to you within 24 hours
                <a className="text-blue-400" href="mailto:amelia@steminspires.tech">
                 {" "} for more info
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default ContactUs;
