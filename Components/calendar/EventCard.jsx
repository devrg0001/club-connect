{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Clock\cf0 \strokec4 , \cf5 \strokec5 MapPin\cf0 \strokec4 , \cf5 \strokec5 Users\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ format \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "date-fns"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 EventCard\cf0 \strokec4 (\{ event, compact = \cf2 \strokec2 false\cf0 \strokec4 , clubs = [] \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  getEventTypeColor = (eventType) => \{\cb1 \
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
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getClubName = (clubId) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  club = clubs.find(c => c.id === clubId);\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  club ? club.name : \cf6 \strokec6 'Unknown Club'\cf0 \strokec4 ;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (compact) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <div className=\cf6 \strokec6 "p-3 bg-white/50 rounded-lg border border-gray-100 hover:bg-white/70 transition-colors"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-start justify-between mb-2"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex-1"\cf0 \strokec4 >\cb1 \
\cb3             <h4 className=\cf6 \strokec6 "font-semibold text-gray-900 text-sm"\cf0 \strokec4 >\{event.title\}</h4>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-xs text-gray-600"\cf0 \strokec4 >\{getClubName(event.club_id)\}</p>\cb1 \
\cb3           </div>\cb1 \
\cb3           <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getEventTypeColor(event.event_type)\}>\cb1 \
\cb3             \{event.event_type.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\cb1 \
\cb3           </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-center text-xs text-gray-500 space-x-3"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Clock\cf0 \strokec4  className=\cf6 \strokec6 "w-3 h-3 mr-1"\cf0 \strokec4  />\cb1 \
\cb3             \{format(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date), \cf6 \strokec6 'h:mm a'\cf0 \strokec4 )\}\cb1 \
\cb3           </div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 MapPin\cf0 \strokec4  className=\cf6 \strokec6 "w-3 h-3 mr-1"\cf0 \strokec4  />\cb1 \
\cb3             \{event.location\}\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\cb3       </div>\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-start justify-between mb-4"\cf0 \strokec4 >\cb1 \
\cb3           <div>\cb1 \
\cb3             <h3 className=\cf6 \strokec6 "text-lg font-bold text-gray-900 mb-1"\cf0 \strokec4 >\{event.title\}</h3>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-sm text-gray-600 mb-2"\cf0 \strokec4 >\{getClubName(event.club_id)\}</p>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-gray-600 text-sm"\cf0 \strokec4 >\{event.description\}</p>\cb1 \
\cb3           </div>\cb1 \
\cb3           <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getEventTypeColor(event.event_type)\}>\cb1 \
\cb3             \{event.event_type.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\cb1 \
\cb3           </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Clock\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3             \{format(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date), \cf6 \strokec6 'MMM d, yyyy h:mm a'\cf0 \strokec4 )\}\cb1 \
\cb3             \{event.end_date && \cf6 \strokec6 ` - \cf0 \strokec4 $\{format(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.end_date), \cf6 \strokec6 'h:mm a'\cf0 \strokec4 )\}\cf6 \strokec6 `\cf0 \strokec4 \}\cb1 \
\cb3           </div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 MapPin\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3             \{event.location\}\cb1 \
\cb3           </div>\cb1 \
\cb3           \{event.max_attendees && (\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               \cf5 \strokec5 Max\cf0 \strokec4  \{event.max_attendees\} attendees\cb1 \
\cb3             </div>\cb1 \
\cb3           )\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}