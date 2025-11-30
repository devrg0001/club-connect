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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "date-fns"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 CalendarGrid\cf0 \strokec4 (\{ \cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   currentDate, \cb1 \
\cb3   selectedDate, \cb1 \
\cb3   onDateSelect, \cb1 \
\cb3   events, \cb1 \
\cb3   getEventsForDate,\cb1 \
\cb3   clubs \cb1 \
\cb3 \}) \{\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  monthStart = startOfMonth(currentDate);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  monthEnd = endOfMonth(currentDate);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  calendarStart = startOfWeek(monthStart);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  calendarEnd = endOfWeek(monthEnd);\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  calendarDays = eachDayOfInterval(\{\cb1 \
\cb3     start: calendarStart,\cb1 \
\cb3     end: calendarEnd\cb1 \
\cb3   \});\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  weekDays = [\cf6 \strokec6 'Sun'\cf0 \strokec4 , \cf6 \strokec6 'Mon'\cf0 \strokec4 , \cf6 \strokec6 'Tue'\cf0 \strokec4 , \cf6 \strokec6 'Wed'\cf0 \strokec4 , \cf6 \strokec6 'Thu'\cf0 \strokec4 , \cf6 \strokec6 'Fri'\cf0 \strokec4 , \cf6 \strokec6 'Sat'\cf0 \strokec4 ];\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getEventColor = (event) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  colors = \{\cb1 \
\cb3       meeting: \cf6 \strokec6 'bg-blue-500'\cf0 \strokec4 ,\cb1 \
\cb3       workshop: \cf6 \strokec6 'bg-purple-500'\cf0 \strokec4 ,\cb1 \
\cb3       social: \cf6 \strokec6 'bg-pink-500'\cf0 \strokec4 ,\cb1 \
\cb3       fundraiser: \cf6 \strokec6 'bg-green-500'\cf0 \strokec4 ,\cb1 \
\cb3       competition: \cf6 \strokec6 'bg-orange-500'\cf0 \strokec4 ,\cb1 \
\cb3       community_service: \cf6 \strokec6 'bg-indigo-500'\cf0 \cb1 \strokec4 \
\cb3     \};\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  colors[event.event_type] || \cf6 \strokec6 'bg-gray-500'\cf0 \strokec4 ;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getClubName = (clubId) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  club = clubs.find(c => c.id === clubId);\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  club ? club.name : \cf6 \strokec6 'Unknown Club'\cf0 \strokec4 ;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "w-full"\cf0 \strokec4 >\cb1 \
\cb3       \{\cf7 \strokec7 /* Week Header */\cf0 \strokec4 \}\cb1 \
\cb3       <div className=\cf6 \strokec6 "grid grid-cols-7 gap-1 mb-2"\cf0 \strokec4 >\cb1 \
\cb3         \{weekDays.map((day) => (\cb1 \
\cb3           <div key=\{day\} className=\cf6 \strokec6 "p-2 text-center text-sm font-medium text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3             \{day\}\cb1 \
\cb3           </div>\cb1 \
\cb3         ))\}\cb1 \
\cb3       </div>\cb1 \
\
\cb3       \{\cf7 \strokec7 /* Calendar Grid */\cf0 \strokec4 \}\cb1 \
\cb3       <div className=\cf6 \strokec6 "grid grid-cols-7 gap-1"\cf0 \strokec4 >\cb1 \
\cb3         \{calendarDays.map((day, index) => \{\cb1 \
\cb3           \cf2 \strokec2 const\cf0 \strokec4  dayEvents = getEventsForDate(day);\cb1 \
\cb3           \cf2 \strokec2 const\cf0 \strokec4  isCurrentMonth = isSameMonth(day, currentDate);\cb1 \
\cb3           \cf2 \strokec2 const\cf0 \strokec4  isSelected = isSameDay(day, selectedDate);\cb1 \
\cb3           \cf2 \strokec2 const\cf0 \strokec4  isToday = isSameDay(day, \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ());\cb1 \
\
\cb3           \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3             <div\cb1 \
\cb3               key=\{index\}\cb1 \
\cb3               onClick=\{() => onDateSelect(day)\}\cb1 \
\cb3               className=\{\cf6 \strokec6 `\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6                 min-h-[100px] p-2 border border-gray-100 cursor-pointer transition-all duration-200\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6                 \cf0 \strokec4 $\{isCurrentMonth ? \cf6 \strokec6 'bg-white hover:bg-gray-50'\cf0 \strokec4  : \cf6 \strokec6 'bg-gray-50 text-gray-400'\cf0 \strokec4 \}\cb1 \
\cf6 \cb3 \strokec6                 \cf0 \strokec4 $\{isSelected ? \cf6 \strokec6 'ring-2 ring-purple-500 bg-purple-50'\cf0 \strokec4  : \cf6 \strokec6 ''\cf0 \strokec4 \}\cb1 \
\cf6 \cb3 \strokec6                 \cf0 \strokec4 $\{isToday ? \cf6 \strokec6 'bg-blue-50 border-blue-200'\cf0 \strokec4  : \cf6 \strokec6 ''\cf0 \strokec4 \}\cb1 \
\cf6 \cb3 \strokec6                 hover:shadow-md\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6               `\cf0 \strokec4 \}\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3             >\cb1 \
\cb3               <div className=\cf6 \strokec6 "flex items-center justify-between mb-1"\cf0 \strokec4 >\cb1 \
\cb3                 <span className=\{\cf6 \strokec6 `text-sm font-medium \cf0 \strokec4 $\{isToday ? \cf6 \strokec6 'text-blue-600 font-bold'\cf0 \strokec4  : \cf6 \strokec6 ''\cf0 \strokec4 \}\cf6 \strokec6 `\cf0 \strokec4 \}>\cb1 \
\cb3                   \{day.getDate()\}\cb1 \
\cb3                 </span>\cb1 \
\cb3                 \{dayEvents.length > \cf8 \strokec8 0\cf0 \strokec4  && (\cb1 \
\cb3                   <\cf5 \strokec5 Badge\cf0 \strokec4  variant=\cf6 \strokec6 "secondary"\cf0 \strokec4  className=\cf6 \strokec6 "text-xs px-1 bg-purple-100 text-purple-800"\cf0 \strokec4 >\cb1 \
\cb3                     \{dayEvents.length\}\cb1 \
\cb3                   </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3                 )\}\cb1 \
\cb3               </div>\cb1 \
\cb3               \cb1 \
\cb3               <div className=\cf6 \strokec6 "space-y-1"\cf0 \strokec4 >\cb1 \
\cb3                 \{dayEvents.slice(\cf8 \strokec8 0\cf0 \strokec4 , \cf8 \strokec8 3\cf0 \strokec4 ).map((event, eventIndex) => (\cb1 \
\cb3                   <div\cb1 \
\cb3                     key=\{eventIndex\}\cb1 \
\cb3                     className=\{\cf6 \strokec6 `text-xs p-1 rounded text-white truncate \cf0 \strokec4 $\{getEventColor(event)\}\cf6 \strokec6 `\cf0 \strokec4 \}\cb1 \
\cb3                     title=\{\cf6 \strokec6 `\cf0 \strokec4 $\{event.title\}\cf6 \strokec6  - \cf0 \strokec4 $\{getClubName(event.club_id)\}\cf6 \strokec6 `\cf0 \strokec4 \}\cb1 \
\cb3                   >\cb1 \
\cb3                     \{event.title\}\cb1 \
\cb3                   </div>\cb1 \
\cb3                 ))\}\cb1 \
\cb3                 \{dayEvents.length > \cf8 \strokec8 3\cf0 \strokec4  && (\cb1 \
\cb3                   <div className=\cf6 \strokec6 "text-xs text-gray-500 font-medium"\cf0 \strokec4 >\cb1 \
\cb3                     +\{dayEvents.length - \cf8 \strokec8 3\cf0 \strokec4 \} more\cb1 \
\cb3                   </div>\cb1 \
\cb3                 )\}\cb1 \
\cb3               </div>\cb1 \
\cb3             </div>\cb1 \
\cb3           );\cb1 \
\cb3         \})\}\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}