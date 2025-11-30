{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;\red19\green118\blue70;\red107\green0\blue1;
}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;\cssrgb\c3529\c52549\c34510;\cssrgb\c50196\c0\c0;
}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/User'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/ClubApplication'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/badge'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Alert\cf0 \strokec4 , \cf5 \strokec5 AlertDescription\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/alert'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 FileHeart\cf0 \strokec4 , \cf5 \strokec5 Calendar\cf0 \strokec4 , \cf5 \strokec5 User\cf0 \strokec4  as \cf5 \strokec5 UserIcon\cf0 \strokec4 , \cf5 \strokec5 DollarSign\cf0 \strokec4 , \cf5 \strokec5 Target\cf0 \strokec4 , \cf5 \strokec5 RefreshCw\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ format \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'date-fns'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react-router-dom'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/utils'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 MyApplications\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [applications, setApplications] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [error, setError] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadApplications();\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadApplications = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     setError(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       setUser(currentUser);\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  userApplications = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ \cb1 \
\cb3         applicant_email: currentUser.email \cb1 \
\cb3       \});\cb1 \
\cb3       \cb1 \
\cb3       \cf7 \strokec7 // Sort by most recent first\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  sortedApplications = userApplications.sort((a, b) => \cb1 \
\cb3         \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.created_date) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.created_date)\cb1 \
\cb3       );\cb1 \
\cb3       \cb1 \
\cb3       setApplications(sortedApplications);\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (err) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error loading applications:"\cf0 \strokec4 , err);\cb1 \
\cb3       setError(\cf6 \strokec6 "Failed to load your applications"\cf0 \strokec4 );\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getStatusBadge = (status) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  statusConfig = \{\cb1 \
\cb3       pending_advisor: \{ \cb1 \
\cb3         color: \cf6 \strokec6 'bg-yellow-100 text-yellow-800'\cf0 \strokec4 , \cb1 \
\cb3         label: \cf6 \strokec6 'Awaiting Advisor Review'\cf0 \strokec4  \cb1 \
\cb3       \},\cb1 \
\cb3       pending_admin: \{ \cb1 \
\cb3         color: \cf6 \strokec6 'bg-blue-100 text-blue-800'\cf0 \strokec4 , \cb1 \
\cb3         label: \cf6 \strokec6 'Awaiting Admin Approval'\cf0 \strokec4  \cb1 \
\cb3       \},\cb1 \
\cb3       approved: \{ \cb1 \
\cb3         color: \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 , \cb1 \
\cb3         label: \cf6 \strokec6 'Approved'\cf0 \strokec4  \cb1 \
\cb3       \},\cb1 \
\cb3       rejected: \{ \cb1 \
\cb3         color: \cf6 \strokec6 'bg-red-100 text-red-800'\cf0 \strokec4 , \cb1 \
\cb3         label: \cf6 \strokec6 'Rejected'\cf0 \strokec4  \cb1 \
\cb3       \}\cb1 \
\cb3     \};\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  config = statusConfig[status] || \{ \cb1 \
\cb3       color: \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 , \cb1 \
\cb3       label: status \cb1 \
\cb3     \};\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{config.color\}>\cb1 \
\cb3         \{config.label\}\cb1 \
\cb3       </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3     );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getStatusDescription = (status) => \{\cb1 \
\cb3     \cf2 \strokec2 switch\cf0 \strokec4  (status) \{\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending_advisor'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Your application is currently being reviewed by the proposed faculty advisor.'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending_admin'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Your advisor has approved! Now waiting for final administrative approval.'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'approved'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Congratulations! Your club application has been approved and your club is now active.'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'rejected'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Unfortunately, your application was not approved. You may submit a new application.'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 default\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Application status is being processed.'\cf0 \strokec4 ;\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "max-w-4xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center gap-4 mb-8"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "p-3 bg-white/70 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 FileHeart\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-green-600"\cf0 \strokec4  />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div>\cb1 \
\cb3               <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 My\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \strokec4 </h1>\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Track\cf0 \strokec4  the status \cf2 \strokec2 of\cf0 \strokec4  your club applications.</p>\cb1 \
\cb3             </div>\cb1 \
\cb3           </div>\cb1 \
\cb3           <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-8 text-center"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-4"\cf0 \strokec4 ></div>\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Loading\cf0 \strokec4  your applications...</p>\cb1 \
\cb3             </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\cb3       </div>\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-4xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-center justify-between mb-8"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center gap-4"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "p-3 bg-white/70 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 FileHeart\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-green-600"\cf0 \strokec4  />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div>\cb1 \
\cb3               <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 My\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \strokec4 </h1>\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Track\cf0 \strokec4  the status \cf2 \strokec2 of\cf0 \strokec4  your club applications.</p>\cb1 \
\cb3             </div>\cb1 \
\cb3           </div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex gap-3"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \strokec4  \cb1 \
\cb3               onClick=\{loadApplications\} \cb1 \
\cb3               variant=\cf6 \strokec6 "outline"\cf0 \cb1 \strokec4 \
\cb3               size=\cf6 \strokec6 "sm"\cf0 \cb1 \strokec4 \
\cb3             >\cb1 \
\cb3               <\cf5 \strokec5 RefreshCw\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               \cf5 \strokec5 Refresh\cf0 \cb1 \strokec4 \
\cb3             </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Link\cf0 \strokec4  to=\{createPageUrl(\cf6 \strokec6 'NewClubApplication'\cf0 \strokec4 )\}>\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"\cf0 \strokec4 >\cb1 \
\cb3                 \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Application\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 Link\cf0 \strokec4 >\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         \{error && (\cb1 \
\cb3           <\cf5 \strokec5 Alert\cf0 \strokec4  variant=\cf6 \strokec6 "destructive"\cf0 \strokec4  className=\cf6 \strokec6 "mb-6"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 AlertDescription\cf0 \strokec4 >\{error\}</\cf5 \strokec5 AlertDescription\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Alert\cf0 \strokec4 >\cb1 \
\cb3         )\}\cb1 \
\
\cb3         \{applications.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\cb1 \
\cb3           <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-8 text-center"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 FileHeart\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16 mx-auto mb-4 text-gray-300"\cf0 \strokec4  />\cb1 \
\cb3               <h3 className=\cf6 \strokec6 "text-xl font-semibold mb-2"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \strokec4  \cf5 \strokec5 Yet\cf0 \strokec4 </h3>\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600 mb-6"\cf0 \strokec4 >\cf5 \strokec5 You\cf0 \strokec4  haven\cf6 \strokec6 't submitted any club applications.</p>\cf0 \cb1 \strokec4 \
\cb3               <\cf5 \strokec5 Link\cf0 \strokec4  to=\{createPageUrl(\cf6 \strokec6 'NewClubApplication'\cf0 \strokec4 )\}>\cb1 \
\cb3                 <\cf5 \strokec5 Button\cf0 \strokec4  className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"\cf0 \strokec4 >\cb1 \
\cb3                   \cf5 \strokec5 Submit\cf0 \strokec4  \cf5 \strokec5 Your\cf0 \strokec4  \cf5 \strokec5 First\cf0 \strokec4  \cf5 \strokec5 Application\cf0 \cb1 \strokec4 \
\cb3                 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 Link\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3         ) : (\cb1 \
\cb3           <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\cb1 \
\cb3             \{applications.map((application) => (\cb1 \
\cb3               <\cf5 \strokec5 Card\cf0 \strokec4  key=\{application.id\} className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex items-start justify-between"\cf0 \strokec4 >\cb1 \
\cb3                     <div>\cb1 \
\cb3                       <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-xl text-gray-900"\cf0 \strokec4 >\cb1 \
\cb3                         \{application.club_name\}\cb1 \
\cb3                       </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3                       <p className=\cf6 \strokec6 "text-gray-600 mt-1 capitalize"\cf0 \strokec4 >\cb1 \
\cb3                         \{application.category.replace(\cf9 \strokec9 /_/\cf2 \strokec2 g\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\} \cf5 \strokec5 Club\cf0 \cb1 \strokec4 \
\cb3                       </p>\cb1 \
\cb3                     </div>\cb1 \
\cb3                     \{getStatusBadge(application.status)\}\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "mb-4"\cf0 \strokec4 >\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-gray-700"\cf0 \strokec4 >\{application.description\}</p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                   \cb1 \
\cb3                   <div className=\cf6 \strokec6 "grid md:grid-cols-2 gap-4 mb-4"\cf0 \strokec4 >\cb1 \
\cb3                     <div className=\cf6 \strokec6 "flex items-center gap-2 text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 UserIcon\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                       <span>\cf5 \strokec5 Advisor\cf0 \strokec4 : \{application.proposed_advisor_email\}</span>\cb1 \
\cb3                     </div>\cb1 \
\cb3                     <div className=\cf6 \strokec6 "flex items-center gap-2 text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 Calendar\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                       <span>\cf5 \strokec5 Submitted\cf0 \strokec4 : \{format(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (application.created_date), \cf6 \strokec6 'MMM d, yyyy'\cf0 \strokec4 )\}</span>\cb1 \
\cb3                     </div>\cb1 \
\cb3                     <div className=\cf6 \strokec6 "flex items-center gap-2 text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 Target\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                       <span>\cf5 \strokec5 Expected\cf0 \strokec4  \cf5 \strokec5 Members\cf0 \strokec4 : \{application.expected_members\}</span>\cb1 \
\cb3                     </div>\cb1 \
\cb3                     \{application.initial_budget_request > \cf8 \strokec8 0\cf0 \strokec4  && (\cb1 \
\cb3                       <div className=\cf6 \strokec6 "flex items-center gap-2 text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3                         <\cf5 \strokec5 DollarSign\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                         <span>\cf5 \strokec5 Budget\cf0 \strokec4  \cf5 \strokec5 Request\cf0 \strokec4 : $\{application.initial_budget_request\}</span>\cb1 \
\cb3                       </div>\cb1 \
\cb3                     )\}\cb1 \
\cb3                   </div>\cb1 \
\
\cb3                   <\cf5 \strokec5 Alert\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 AlertDescription\cf0 \strokec4 >\cb1 \
\cb3                       \{getStatusDescription(application.status)\}\cb1 \
\cb3                     </\cf5 \strokec5 AlertDescription\cf0 \strokec4 >\cb1 \
\cb3                   </\cf5 \strokec5 Alert\cf0 \strokec4 >\cb1 \
\
\cb3                   \{application.advisor_feedback && (\cb1 \
\cb3                     <div className=\cf6 \strokec6 "mt-4 p-3 bg-blue-50 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3                       <h4 className=\cf6 \strokec6 "font-semibold text-blue-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 Advisor\cf0 \strokec4  \cf5 \strokec5 Feedback\cf0 \strokec4 :</h4>\cb1 \
\cb3                       <p className=\cf6 \strokec6 "text-blue-800 text-sm"\cf0 \strokec4 >\{application.advisor_feedback\}</p>\cb1 \
\cb3                     </div>\cb1 \
\cb3                   )\}\cb1 \
\
\cb3                   \{application.admin_feedback && (\cb1 \
\cb3                     <div className=\cf6 \strokec6 "mt-4 p-3 bg-purple-50 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3                       <h4 className=\cf6 \strokec6 "font-semibold text-purple-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 Admin\cf0 \strokec4  \cf5 \strokec5 Feedback\cf0 \strokec4 :</h4>\cb1 \
\cb3                       <p className=\cf6 \strokec6 "text-purple-800 text-sm"\cf0 \strokec4 >\{application.admin_feedback\}</p>\cb1 \
\cb3                     </div>\cb1 \
\cb3                   )\}\cb1 \
\cb3                 </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3             ))\}\cb1 \
\cb3           </div>\cb1 \
\cb3         )\}\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}