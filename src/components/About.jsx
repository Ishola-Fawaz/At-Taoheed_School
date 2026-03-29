import { Link } from 'react-router-dom';
import classroomImg from '../assets/classroom.jpg';
import albumImg from '../assets/album.jpg';

export default function About() {
  return (
    <section id="about-us" className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Content Side */}
            <div className="order-2 lg:order-1">
                <div className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold tracking-wide uppercase mb-4 rounded-sm">
                   Who We Are
                </div>
                <h2 className="text-4xl font-bold text-gray-900 font-serif mb-6 leading-tight">
                    A Legacy of <br/> <span className="text-primary-600">Excellence & Values</span>
                </h2>
                
                <div className="prose prose-lg text-gray-600 mb-8">
                    <p className="mb-4">
                        Established with a vision to raise future leaders, At-Taoheed Model School combines world-class academic standards with deep-rooted Islamic values. 
                    </p>
                    <p>
                        We believe that every child is unique and endowed with limitless potential. Our supportive environment encourages critical thinking, creativity, and spiritual growth, ensuring our students are prepared for the challenges of tomorrow.
                    </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6 mt-8">
                     <div className="flex items-center space-x-4">
                        <span className="text-4xl font-bold text-accent-600 font-serif">25+</span>
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Years of <br/>Excellence</span>
                     </div>
                     <div className="flex items-center space-x-4">
                        <div className="h-10 w-px bg-gray-300"></div>
                     </div>
                     <div className="flex items-center space-x-4">
                        <span className="text-4xl font-bold text-accent-600 font-serif">1k+</span>
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Alumni <br/>Worldwide</span>
                     </div>
                </div>
                
                 <Link to="/history" className="mt-10 inline-block bg-primary-900 text-white px-8 py-3 rounded-sm font-medium hover:bg-primary-800 transition-colors">
                    Read Our History
                </Link>
            </div>

            {/* Image Grid */}
            <div className="relative order-1 lg:order-2">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-accent-100 rounded-full opacity-50 blur-3xl"></div>
                
                <div className="grid grid-cols-2 gap-4">
                    <img 
src={classroomImg} 
                        alt="Students learning" 
                        className="w-full h-64 object-cover rounded-lg shadow-lg transform translate-y-8"
                    />
                    <img 
src={albumImg} 
                        alt="School activities" 
                        className="w-full h-64 object-cover rounded-lg shadow-lg z-10"
                    />
                </div>
                {/* Decorative Element */}
                <div className="absolute -bottom-6 -left-6 bg-accent-600 w-24 h-24 -z-10 rounded-lg opacity-20"></div>
            </div>

        </div>
      </div>
    </section>
  )
}
