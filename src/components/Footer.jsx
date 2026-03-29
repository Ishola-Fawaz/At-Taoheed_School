import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img className="h-12 w-auto rounded-full border-2 border-accent-500" src={logoImg} alt="Logo" />
              <span className="text-xl font-bold font-serif text-white">At-Taoheed</span>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed">
              Committed to nurturing future leaders through a blend of academic excellence and moral uprightness.
            </p>
            <div className="flex space-x-4">
                {/* Social Icons (Placeholders) */}
                {['Facebook', 'Twitter', 'Instagram'].map(social => (
                    <a key={social} href="#" className="h-10 w-10 bg-primary-900 rounded-full flex items-center justify-center hover:bg-accent-600 transition-colors">
                        <span className="sr-only">{social}</span>
                        <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 5.063 3.82 9.255 8.775 9.878v-6.988h-2.64v-2.89h2.64V9.758c0-2.606 1.55-4.04 3.918-4.04 1.135 0 2.323.082 2.323.082v2.553h-1.308c-1.293 0-1.696.803-1.696 1.625v1.95h2.875l-.46 2.89h-2.415v6.988C18.18 21.255 22 17.063 22 12c0-5.523-4.477-10-10-10z"/></svg>
                    </a>
                ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold font-serif mb-6 text-accent-400">Quick Links</h3>
            <ul className="space-y-3 text-sm">
                <li><Link to="/" className="text-primary-100 hover:text-white hover:underline decoration-accent-500 underline-offset-4 transition-all">Home</Link></li>
                <li><Link to="/admissions" className="text-primary-100 hover:text-white hover:underline decoration-accent-500 underline-offset-4 transition-all">Admissions</Link></li>
                <li><a href="#academics" className="text-primary-100 hover:text-white hover:underline decoration-accent-500 underline-offset-4 transition-all">Academics</a></li>
                <li><a href="#portal" className="text-primary-100 hover:text-white hover:underline decoration-accent-500 underline-offset-4 transition-all">Student Portal</a></li>
                <li><a href="#careers" className="text-primary-100 hover:text-white hover:underline decoration-accent-500 underline-offset-4 transition-all">Careers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
             <h3 className="text-lg font-bold font-serif mb-6 text-accent-400">Contact Us</h3>
             <ul className="space-y-4 text-sm text-primary-100">
                <li className="flex items-start space-x-3">
                    <svg className="h-5 w-5 text-accent-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <span>Show-Boy Express, <br/>Along Old Lagos-Benin Express Way Ore, Ondo State.</span>
                </li>
                <li className="flex items-center space-x-3">
                    <svg className="h-5 w-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <span>+234 9030383190</span>
                </li>
                <li className="flex items-center space-x-3">
                    <svg className="h-5 w-5 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span>attaoheedschools001@gmail.com</span>
                </li>
             </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold font-serif mb-6 text-accent-400">Newsletter</h3>
            <p className="text-sm text-primary-200 mb-4">Subscribe to our newsletter to receive updates and news.</p>
            <form className="space-y-2">
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full px-4 py-2 rounded-sm bg-primary-900 border border-primary-800 text-white placeholder-primary-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                />
                <button className="w-full bg-accent-600 hover:bg-accent-700 text-white font-bold py-2 rounded-sm transition-colors uppercase text-xs tracking-wider">
                    Subscribe
                </button>
            </form>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-primary-900 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-primary-400">
            <p>&copy; {new Date().getFullYear()} At-Taoheed Model School. All rights reserved.</p>
            <div className="flex space-x-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
      </div>
    </footer>
  )
}
