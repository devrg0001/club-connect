{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;\red19\green118\blue70;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;\cssrgb\c3529\c52549\c34510;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Event\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Event"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubMembership"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/select"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf5 \strokec5 Calendar\cf0 \strokec4  as \cf5 \strokec5 CalendarIcon\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Clock\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 MapPin\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Users\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Filter\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Plus\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 ChevronLeft\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 ChevronRight\cf0 \cb1 \strokec4 \
\cb3 \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "date-fns"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 EventCard\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/calendar/EventCard"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 CalendarGrid\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/calendar/CalendarGrid"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 CreateEventModal\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/calendar/CreateEventModal"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 Calendar\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [events, setEvents] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [clubs, setClubs] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [currentDate, setCurrentDate] = useState(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ());\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [selectedDate, setSelectedDate] = useState(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ());\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [showCreateModal, setShowCreateModal] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [selectedClub, setSelectedClub] = useState(\cf6 \strokec6 'all'\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [selectedEventType, setSelectedEventType] = useState(\cf6 \strokec6 'all'\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadData();\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       setUser(currentUser);\cb1 \
\
\cb3       \cf2 \strokec2 const\cf0 \strokec4  [allEvents, allClubs] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\cb1 \
\cb3         \cf5 \strokec5 Event\cf0 \strokec4 .list(),\cb1 \
\cb3         \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ status: \cf6 \strokec6 'active'\cf0 \strokec4  \})\cb1 \
\cb3       ]);\cb1 \
\
\cb3       \cf2 \strokec2 let\cf0 \strokec4  relevantEvents = allEvents;\cb1 \
\cb3       \cb1 \
\cb3       \cf7 \strokec7 // Filter events based on user role\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'student'\cf0 \strokec4 ) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  memberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ \cb1 \
\cb3           user_email: currentUser.email, \cb1 \
\cb3           status: \cf6 \strokec6 'approved'\cf0 \strokec4  \cb1 \
\cb3         \});\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  myClubIds = memberships.map(m => m.club_id);\cb1 \
\cb3         relevantEvents = allEvents.filter(event => \cb1 \
\cb3           myClubIds.includes(event.club_id)\cb1 \
\cb3         );\cb1 \
\cb3       \}\cb1 \
\
\cb3       setEvents(relevantEvents);\cb1 \
\cb3       setClubs(allClubs);\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error loading calendar data:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getEventsForDate = (date) => \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  getFilteredEvents().filter(event => \cb1 \
\cb3       isSameDay(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date), date)\cb1 \
\cb3     );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getFilteredEvents = () => \{\cb1 \
\cb3     \cf2 \strokec2 let\cf0 \strokec4  filtered = events;\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (selectedClub !== \cf6 \strokec6 'all'\cf0 \strokec4 ) \{\cb1 \
\cb3       filtered = filtered.filter(event => event.club_id === selectedClub);\cb1 \
\cb3     \}\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (selectedEventType !== \cf6 \strokec6 'all'\cf0 \strokec4 ) \{\cb1 \
\cb3       filtered = filtered.filter(event => event.event_type === selectedEventType);\cb1 \
\cb3     \}\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  filtered;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getEventTypeColor = (eventType) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  colors = \{\cb1 \
\cb3       meeting: \cf6 \strokec6 'bg-blue-100 text-blue-800'\cf0 \strokec4 ,\cb1 \
\cb3       workshop: \cf6 \strokec6 'bg-purple-100 text-purple-800'\cf0 \strokec4 ,\cb1 \
\cb3       social: \cf6 \strokec6 'bg-pink-100 text-pink-800'\cf0 \strokec4 ,\cb1 \
\cb3       fundraiser: \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 ,\cb1 \
\cb3       competition: \cf6 \strokec6 'bg-orange-100 text-orange-800'\cf0 \strokec4 ,\cb1 \
\cb3       community_service: \cf6 \strokec6 'bg-indigo-100 text-indigo-800'\cf0 \cb1 \strokec4 \
\cb3     \};\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  colors[eventType] || \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 ;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  navigateMonth = (direction) => \{\cb1 \
\cb3     setCurrentDate(prev => \cb1 \
\cb3       direction === \cf6 \strokec6 'prev'\cf0 \strokec4  ? subMonths(prev, \cf8 \strokec8 1\cf0 \strokec4 ) : addMonths(prev, \cf8 \strokec8 1\cf0 \strokec4 )\cb1 \
\cb3     );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getTodaysEvents = () => \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  getEventsForDate(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ());\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getUpcomingEvents = () => \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  getFilteredEvents()\cb1 \
\cb3       .filter(event => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date) > \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ())\cb1 \
\cb3       .sort((a, b) => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.start_date) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.start_date))\cb1 \
\cb3       .slice(\cf8 \strokec8 0\cf0 \strokec4 , \cf8 \strokec8 5\cf0 \strokec4 );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "max-w-7xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "animate-pulse"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "h-8 bg-gray-200 rounded w-1/4 mb-4"\cf0 \strokec4 ></div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "h-96 bg-gray-200 rounded"\cf0 \strokec4 ></div>\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\cb3       </div>\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-7xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         \{\cf7 \strokec7 /* Header */\cf0 \strokec4 \}\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"\cf0 \strokec4 >\cb1 \
\cb3           <div>\cb1 \
\cb3             <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Event\cf0 \strokec4  \cf5 \strokec5 Calendar\cf0 \strokec4 </h1>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Stay\cf0 \strokec4  updated \cf2 \strokec2 with\cf0 \strokec4  all club activities and events</p>\cb1 \
\cb3           </div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\cb1 \
\cb3             \{(user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  || user?.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) && (\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  \cb1 \
\cb3                 onClick=\{() => setShowCreateModal(\cf2 \strokec2 true\cf0 \strokec4 )\}\cb1 \
\cb3                 className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg"\cf0 \cb1 \strokec4 \
\cb3               >\cb1 \
\cb3                 <\cf5 \strokec5 Plus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3                 \cf5 \strokec5 Create\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             )\}\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         \{\cf7 \strokec7 /* Filters */\cf0 \strokec4 \}\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex flex-col md:flex-row gap-4 mb-6"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 Select\cf0 \strokec4  value=\{selectedClub\} onValueChange=\{setSelectedClub\}>\cb1 \
\cb3             <\cf5 \strokec5 SelectTrigger\cf0 \strokec4  className=\cf6 \strokec6 "w-full md:w-48 bg-white/70"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Filter by club"\cf0 \strokec4  />\cb1 \
\cb3             </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "all"\cf0 \strokec4 >\cf5 \strokec5 All\cf0 \strokec4  \cf5 \strokec5 Clubs\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               \{clubs.map(club => (\cb1 \
\cb3                 <\cf5 \strokec5 SelectItem\cf0 \strokec4  key=\{club.id\} value=\{club.id\}>\{club.name\}</\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               ))\}\cb1 \
\cb3             </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Select\cf0 \strokec4 >\cb1 \
\cb3           \cb1 \
\cb3           <\cf5 \strokec5 Select\cf0 \strokec4  value=\{selectedEventType\} onValueChange=\{setSelectedEventType\}>\cb1 \
\cb3             <\cf5 \strokec5 SelectTrigger\cf0 \strokec4  className=\cf6 \strokec6 "w-full md:w-48 bg-white/70"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Filter by type"\cf0 \strokec4  />\cb1 \
\cb3             </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "all"\cf0 \strokec4 >\cf5 \strokec5 All\cf0 \strokec4  \cf5 \strokec5 Types\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "meeting"\cf0 \strokec4 >\cf5 \strokec5 Meeting\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "workshop"\cf0 \strokec4 >\cf5 \strokec5 Workshop\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "social"\cf0 \strokec4 >\cf5 \strokec5 Social\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "fundraiser"\cf0 \strokec4 >\cf5 \strokec5 Fundraiser\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "competition"\cf0 \strokec4 >\cf5 \strokec5 Competition\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "community_service"\cf0 \strokec4 >\cf5 \strokec5 Community\cf0 \strokec4  \cf5 \strokec5 Service\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Select\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <div className=\cf6 \strokec6 "grid lg:grid-cols-4 gap-8"\cf0 \strokec4 >\cb1 \
\cb3           \{\cf7 \strokec7 /* Calendar */\cf0 \strokec4 \}\cb1 \
\cb3           <div className=\cf6 \strokec6 "lg:col-span-3"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex items-center justify-between"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-xl font-bold"\cf0 \strokec4 >\cb1 \
\cb3                     \{format(currentDate, \cf6 \strokec6 'MMMM yyyy'\cf0 \strokec4 )\}\cb1 \
\cb3                   </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3                       variant=\cf6 \strokec6 "outline"\cf0 \cb1 \strokec4 \
\cb3                       size=\cf6 \strokec6 "icon"\cf0 \cb1 \strokec4 \
\cb3                       onClick=\{() => navigateMonth(\cf6 \strokec6 'prev'\cf0 \strokec4 )\}\cb1 \
\cb3                       className=\cf6 \strokec6 "h-8 w-8"\cf0 \cb1 \strokec4 \
\cb3                     >\cb1 \
\cb3                       <\cf5 \strokec5 ChevronLeft\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                     </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3                       variant=\cf6 \strokec6 "outline"\cf0 \cb1 \strokec4 \
\cb3                       size=\cf6 \strokec6 "icon"\cf0 \cb1 \strokec4 \
\cb3                       onClick=\{() => navigateMonth(\cf6 \strokec6 'next'\cf0 \strokec4 )\}\cb1 \
\cb3                       className=\cf6 \strokec6 "h-8 w-8"\cf0 \cb1 \strokec4 \
\cb3                     >\cb1 \
\cb3                       <\cf5 \strokec5 ChevronRight\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                     </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 CalendarGrid\cf0 \cb1 \strokec4 \
\cb3                   currentDate=\{currentDate\}\cb1 \
\cb3                   selectedDate=\{selectedDate\}\cb1 \
\cb3                   onDateSelect=\{setSelectedDate\}\cb1 \
\cb3                   events=\{getFilteredEvents()\}\cb1 \
\cb3                   getEventsForDate=\{getEventsForDate\}\cb1 \
\cb3                   clubs=\{clubs\}\cb1 \
\cb3                 />\cb1 \
\cb3               </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3           </div>\cb1 \
\
\cb3           \{\cf7 \strokec7 /* Events Sidebar */\cf0 \strokec4 \}\cb1 \
\cb3           <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\cb1 \
\cb3             \{\cf7 \strokec7 /* Today's Events */\cf0 \strokec4 \}\cb1 \
\cb3             <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-lg font-bold"\cf0 \strokec4 >\cf5 \strokec5 Today\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\cb1 \
\cb3                   \{getTodaysEvents().length === \cf8 \strokec8 0\cf0 \strokec4  ? (\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-gray-500 text-center py-4"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  events today</p>\cb1 \
\cb3                   ) : (\cb1 \
\cb3                     getTodaysEvents().map((event, index) => (\cb1 \
\cb3                       <\cf5 \strokec5 EventCard\cf0 \strokec4  key=\{index\} event=\{event\} compact=\{\cf2 \strokec2 true\cf0 \strokec4 \} clubs=\{clubs\} />\cb1 \
\cb3                     ))\cb1 \
\cb3                   )\}\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\
\cb3             \{\cf7 \strokec7 /* Selected Date Events */\cf0 \strokec4 \}\cb1 \
\cb3             \{!isSameDay(selectedDate, \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ()) && (\cb1 \
\cb3               <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-lg font-bold"\cf0 \strokec4 >\cb1 \
\cb3                     \{format(selectedDate, \cf6 \strokec6 'MMMM d, yyyy'\cf0 \strokec4 )\}\cb1 \
\cb3                   </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3  \cb1 \
}