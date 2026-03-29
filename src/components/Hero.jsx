import { Link } from 'react-router-dom';
import entranceImg from '../assets/entrance.jpg';

export default function Hero() {
  return (
    <div className="relative bg-primary-900 min-h-[600px] flex items-center">
       {/* Background Image with Overlay */}
       <div className="absolute inset-0 z-0">
          <img 
            src={entranceImg} 
            alt="School Entrance" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-transparent to-transparent"></div>
       </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent-600/20 border border-accent-500/30 text-accent-300 text-sm font-bold tracking-wide uppercase mb-6 backdrop-blur-sm">
               Admissions Open for 2026/2027
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-serif drop-shadow-lg">
                Nurturing <span className="text-accent-400 italic">Faith</span> & <br/>
                Inspiring <span className="text-accent-400 italic">Excellence</span>
            </h1>
            
            <p className="mt-4 text-xl text-gray-100 mb-10 leading-relaxed max-w-2xl font-light">
                At Taoheed School provides a holistic Islamic education that empowers students to achieve academic greatness while building strong moral character.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/admissions" className="px-8 py-4 bg-accent-600 hover:bg-accent-700 text-white font-bold rounded-sm uppercase tracking-wide transition-all shadow-lg hover:shadow-accent-600/30 text-center">
                    Start Application
                </Link>
                <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-900 font-bold rounded-sm uppercase tracking-wide transition-all text-center">
                    Book a Visit
                </Link>
            </div>
        </div>
      </div>
      
      {/* Decorative Bottom Pattern (Optional) */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent z-10"></div>
    </div>
  )
}
