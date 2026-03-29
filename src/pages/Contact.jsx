export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Contact Us</h1>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            We are here to answer your questions and help you with the admission process.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                
                {/* Contact Info Side */}
                <div className="bg-primary-600 p-10 text-white">
                    <h2 className="text-2xl font-bold font-serif mb-6">Get in Touch</h2>
                    <p className="mb-8 text-primary-100 leading-relaxed">
                        Whether you're a prospective parent, current family, or a member of the community, we'd love to hear from you.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-primary-500/50 p-3 rounded-full">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Visit Us</h3>
                                <p className="text-primary-100 mt-1">Show-Boy Express, Along Old Lagos-Benin <br /> Express Way Ore, Ondo State.</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-primary-500/50 p-3 rounded-full">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Call Us</h3>
                                <p className="text-primary-100 mt-1">+234 9030383190<br/>+234 7040967338</p>
                            </div>
                        </div>

                         <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-primary-500/50 p-3 rounded-full">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Email Us</h3>
                                <p className="text-primary-100 mt-1">ataoheedschools001@gmail.com<br/>localhost:5175</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="p-10 bg-white">
                    <h2 className="text-2xl font-bold font-serif text-gray-900 mb-6">Send a Message</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                            </div>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                             <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" />
                        </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                             <select className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white">
                                <option>General Inquiry</option>
                                <option>Admission Inquiry</option>
                                <option>Feedback</option>
                             </select>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                             <textarea rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-accent-600 text-white font-bold py-4 rounded-sm hover:bg-accent-700 transition-colors uppercase tracking-wide">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 bg-white p-4 rounded-lg shadow-md mb-20">
             <div className="bg-gray-200 h-96 rounded w-full flex items-center justify-center">
                <p className="text-gray-500 text-lg font-medium">Google Maps Embed Placeholder</p>
             </div>
        </div>

      </div>
    </div>
  )
}
