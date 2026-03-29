export default function History() {
  const milestones = [
    { year: "1998", title: "Establishment", description: "At-Taoheed was founded with just 15 students in a small rented apartment." },
    { year: "2005", title: "Permanent Site", description: "Moved to our current permanent campus with purpose-built classroom blocks." },
    { year: "2010", title: "Secondary Arm", description: "Commenced the Secondary School section to provide continuity in education." },
    { year: "2018", title: "Excellence Award", description: "Recognized as the Best Islamic Model School in the region." },
    { year: "2024", title: "Digital Transformation", description: "Launched our state-of-the-art ICT center and e-learning portal." },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Our History</h1>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            A journey of faith, resilience, and unwavering commitment to educational excellence.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        
        {/* Narrative */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-6 inline-block border-b-4 border-accent-500 pb-2">How It Started</h2>
            <div className="prose prose-lg text-gray-600">
                <p className="mb-4">
                    At-Taoheed Model School was born out of a vision to bridge the gap between quality western education and sound Islamic morals. 
                    More than two decades ago, we identified a need for an institution where children could excel academically without compromising their faith.
                </p>
                <p className="mb-4">
                    Starting with humble beginnings, we have grown into a leading educational institution, nurturing thousands of students who have gone on to excel in various fields globally.
                    Our success story is a testament to the dedication of our staff, the trust of our parents, and the blessings of Allah.
                </p>
                <p>
                    Today, we stand tall as a beacon of knowledge and character, continuing to uphold our founding principles while embracing modern educational advancements.
                </p>
            </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 font-serif mb-8 text-center">Milestones</h2>
            <div className="relative border-l-4 border-primary-200 ml-4 md:ml-10 space-y-12">
                {milestones.map((item, index) => (
                    <div key={index} className="relative pl-8 md:pl-12 group">
                        {/* Dot */}
                        <div className="absolute -left-3 top-1 w-6 h-6 bg-accent-500 rounded-full border-4 border-white shadow-md group-hover:scale-125 transition-transform"></div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-1">
                             <span className="text-2xl font-bold text-primary-700 font-serif">{item.year}</span>
                             <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                        </div>
                        <p className="text-gray-600">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  )
}
