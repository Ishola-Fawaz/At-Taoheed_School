export default function Calendar() {
  const events = [
    {
      month: "January 2026",
      items: [
        { date: "10", title: "Resumption for 2nd Term", time: "8:00 AM", type: "Academic" },
        { date: "24", title: "Inter-House Sports Heat", time: "10:00 AM", type: "Sports" },
      ]
    },
    {
      month: "February 2026",
      items: [
        { date: "14", title: "Open Day / Visiting Day", time: "12:00 PM", type: "General" },
        { date: "21", title: "Mid-Term Break Begins", time: "All Day", type: "Academic" },
      ]
    },
    {
      month: "March 2026",
      items: [
        { date: "03", title: "World Book Day Celebration", time: "9:00 AM", type: "Cultural" },
        { date: "28", title: "End of Term Examinations Start", time: "8:00 AM", type: "Academic" },
      ]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Academic Calendar</h1>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Stay up to date with key dates, holidays, and school events for the 2025/2026 session.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        
        {/* Actions Bar */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
             <div>
                <h3 className="text-lg font-bold text-gray-900">Current Term: <span className="text-accent-600">2nd Term</span></h3>
                <p className="text-sm text-gray-500">Jan 5, 2026 - Apr 04, 2026</p>
             </div>
             <button className="flex items-center space-x-2 bg-primary-100 text-primary-900 px-6 py-3 rounded-sm font-bold hover:bg-primary-200 transition-colors">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                <span>Download Calendar PDF</span>
             </button>
        </div>

        {/* Events List */}
        <div className="space-y-8">
            {events.map((monthGrp, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden animate-fade-in-up">
                    <div className="bg-primary-50 px-6 py-4 border-b border-primary-100">
                        <h3 className="text-xl font-bold text-primary-900 font-serif">{monthGrp.month}</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {monthGrp.items.map((event, i) => (
                            <div key={i} className="p-6 flex items-start space-x-6 hover:bg-gray-50 transition-colors">
                                <div className="flex-shrink-0 flex flex-col items-center justify-center bg-accent-100 text-accent-700 w-16 h-16 rounded-lg">
                                    <span className="text-2xl font-bold leading-none">{event.date}</span>
                                    {/* <span className="text-xs font-bold uppercase">Jan</span> */} 
                                </div>
                                <div className="flex-grow">
                                    <div className="flex items-center space-x-2 mb-1">
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide
                                            ${event.type === 'Academic' ? 'bg-blue-100 text-blue-700' : 
                                              event.type === 'Sports' ? 'bg-green-100 text-green-700' :
                                              event.type === 'General' ? 'bg-gray-100 text-gray-700' : 'bg-purple-100 text-purple-700'
                                            }
                                        `}>
                                            {event.type}
                                        </span>
                                        <span className="text-sm text-gray-400 font-medium flex items-center">
                                            <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            {event.time}
                                        </span>
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900">{event.title}</h4>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>

      </div>
    </div>
  )
}
