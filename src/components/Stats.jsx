export default function Stats() {
  return (
    <section className="relative -mt-16 z-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-accent-500 hover:-translate-y-1 transition-transform duration-300">
            <div className="h-12 w-12 bg-primary-50 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-serif mb-2">Academic Excellence</h3>
            <p className="text-gray-600">Consistently achieving 100% pass rates in national examinations with our rigorous curriculum.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-primary-600 hover:-translate-y-1 transition-transform duration-300">
             <div className="h-12 w-12 bg-primary-50 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-serif mb-2">Expert Faculty</h3>
            <p className="text-gray-600">Dedicated teachers with proven track records in nurturing student potential and character.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-sm shadow-xl border-t-4 border-accent-500 hover:-translate-y-1 transition-transform duration-300">
             <div className="h-12 w-12 bg-primary-50 rounded-full flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-serif mb-2">Modern Facilities</h3>
            <p className="text-gray-600">State-of-the-art labs, libraries, and sports facilities designed for holistic development.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
