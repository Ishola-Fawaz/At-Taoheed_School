export default function Admissions() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 py-20 text-center text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Admissions Center</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                Join a community dedicated to academic excellence and moral integrity. Your child's future begins here.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        
        {/* Steps Card */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-8 border-b pb-4">How to Apply</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <div className="flex flex-col items-center text-center">
                    <div className="h-16 w-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
                    <h3 className="text-lg font-bold mb-2">Purchase Form</h3>
                    <p className="text-gray-600">Obtain an application form from the school admin office or purchase online via our portal.</p>
                </div>
                 {/* Step 2 */}
                 <div className="flex flex-col items-center text-center">
                    <div className="h-16 w-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
                    <h3 className="text-lg font-bold mb-2">Submit Documents</h3>
                    <p className="text-gray-600">Return the completed form along with all required documents listed below.</p>
                </div>
                 {/* Step 3 */}
                 <div className="flex flex-col items-center text-center">
                    <div className="h-16 w-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
                    <h3 className="text-lg font-bold mb-2">Entrance Exam</h3>
                    <p className="text-gray-600">Schedule and sit for the entrance examination and oral interview.</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Requirements */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 font-serif mb-4">Required Documents</h3>
                <ul className="space-y-4">
                    {[
                        "Completed Application Form",
                        "2 Recent Passport Photographs",
                        "Birth Certificate (Original & Photocopy)",
                        "Last School Report (if applicable)",
                        "Medical Certificate of Fitness"
                    ].map((req, i) => (
                        <li key={i} className="flex items-start">
                            <svg className="h-6 w-6 text-primary-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-gray-700">{req}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA Box */}
            <div className="bg-primary-50 rounded-lg border border-primary-100 p-8 text-center">
                <h3 className="text-xl font-bold text-primary-900 font-serif mb-2">Ready to Apply?</h3>
                <p className="text-gray-600 mb-6 text-sm">Applications for the 2026/2027 academic session are now open.</p>
                
                <button className="w-full bg-accent-600 text-white px-6 py-3 rounded-sm font-bold uppercase hover:bg-accent-700 transition-colors shadow-md mb-4">
                    Apply Online
                </button>
                <button className="w-full bg-white text-primary-900 border border-primary-200 px-6 py-3 rounded-sm font-bold uppercase hover:bg-gray-50 transition-colors">
                    Download Form
                </button>
                <p className="mt-4 text-xs text-gray-500">Need help? Call +234 9030383190</p>
            </div>
        </div>

      </div>
    </div>
  )
}
