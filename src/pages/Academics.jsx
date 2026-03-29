export default function Academics() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Academic Excellence</h1>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            A comprehensive curriculum designed to nurture intellectual growth and moral character.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 space-y-12">
        
        {/* Overview Box */}
         <div className="bg-white rounded-lg shadow-xl p-8 mb-12 border-t-4 border-accent-500">
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-4">Our Methodology</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
                At At-Taoheed, we blend the Nigerian National Curriculum with Islamic values to provide a balanced education. 
                Our approach emphasizes critical thinking, creativity, and spiritual development, ensuring our students excel 
                both academically and morally in a rapidly changing world.
            </p>
         </div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Early Years */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-primary-100 p-6">
                    <h3 className="text-2xl font-bold text-primary-900 font-serif">Kindergarten & Nursery School</h3>
                </div>
                <div className="p-6">
                    <p className="text-gray-600 mb-4">
                        Our Kindergarten & Nursery (KG & NUR) provide a safe, nurturing environment where children discover 
                        the joy of learning through exploration.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Montessori-inspired activities</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Phonics and Numeracy basics</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Creative Arts & Play</li>
                    </ul>
                </div>
            </div>

            {/* Primary */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
               <div className="bg-primary-100 p-6">
                    <h3 className="text-2xl font-bold text-primary-900 font-serif">Primary School</h3>
                </div>
                <div className="p-6">
                    <p className="text-gray-600 mb-4">
                        We build a strong academic foundation in core subjects while instilling discipline and good character. 
                        Our primary curriculum is designed to prepare students for the challenges of secondary education.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Mathematics & Science</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>English & Literacy</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Quranic Memorization (Hifz) Basics</li>
                    </ul>
                </div>
            </div>

            {/* Secondary */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-primary-100 p-6">
                    <h3 className="text-2xl font-bold text-primary-900 font-serif">Secondary School</h3>
                </div>
                <div className="p-6">
                    <p className="text-gray-600 mb-4">
                         Our secondary school offers a rigorous academic program preparing students for national 
                         exams (WAEC, NECO, JAMB) and future leadership roles. We focus on scientific inquiry, 
                         technological literacy, and humanities.
                    </p>
                     <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Sciences (Physics, Chemistry, Biology)</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Arts & Humanities</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-accent-500 rounded-full mr-2"></span>Vocational Training</li>
                    </ul>
                </div>
            </div>

            {/* Islamic Studies */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border-2 border-primary-200">
                <div className="bg-primary-800 p-6">
                    <h3 className="text-2xl font-bold text-white font-serif">Islamic Education</h3>
                </div>
                <div className="p-6 bg-primary-50">
                    <p className="text-gray-700 mb-4 font-medium">
                        Central to our mission is the tarbiyah (moral training) of our students. We integrate Islamic 
                        teachings into daily life, fostering a deep connection with the Deen.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-center"><span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>Tahfeez (Quran Memorization)</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>Arabic Language</li>
                        <li className="flex items-center"><span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>Fiqh, Tawheed & Seerah</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Facilities Box */}
        <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-6">World-Class Facilities</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {["Science Laboratories", "ICT Centre", "School Library", "Playground", "Sick Bay", "Multipurpose Hall"].map((facility) => (
                    <div key={facility} className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                         <div className="w-10 h-10 bg-accent-200 text-accent-700 rounded-full flex items-center justify-center mb-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                         </div>
                        <span className="font-semibold text-gray-800 text-sm">{facility}</span>
                    </div>
                ))}
             </div>
        </div>

      </div>
    </div>
  )
}
