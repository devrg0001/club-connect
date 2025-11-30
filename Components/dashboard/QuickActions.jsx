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
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf5 \strokec5 Plus\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Users\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Calendar\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 FileText\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Bot\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 UserCheck\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 GraduationCap\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Eye\cf0 \cb1 \strokec4 \
\cb3 \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 QuickActions\cf0 \strokec4 (\{ userRole \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  getActionsForRole = () => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (userRole === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\cb1 \
\cb3       \cf2 \strokec2 return\cf0 \strokec4  [\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Admin AI Assistant"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Manage platform with AI"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 Bot\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "AdminAI"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-purple-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Review Applications"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Approve new club requests"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 FileText\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "Applications"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-orange-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Manage Students"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "View and manage student profiles"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 UserCheck\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "StudentProfiles"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-green-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Manage Advisors"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Assign clubs to faculty"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 GraduationCap\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "AdvisorProfiles"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-blue-500"\cf0 \cb1 \strokec4 \
\cb3         \}\cb1 \
\cb3       ];\cb1 \
\cb3     \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 return\cf0 \strokec4  [\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Apply for New Club"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Start a new organization"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 Plus\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "NewClubApplication"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-orange-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "Join Clubs"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Discover and join clubs"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 Users\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "Clubs"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-blue-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "View Calendar"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Check upcoming events"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 Calendar\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "Calendar"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-purple-500"\cf0 \cb1 \strokec4 \
\cb3         \},\cb1 \
\cb3         \{ \cb1 \
\cb3           title: \cf6 \strokec6 "My Applications"\cf0 \strokec4 , \cb1 \
\cb3           description: \cf6 \strokec6 "Track your applications"\cf0 \strokec4 , \cb1 \
\cb3           icon: \cf5 \strokec5 Eye\cf0 \strokec4 , \cb1 \
\cb3           url: createPageUrl(\cf6 \strokec6 "MyApplications"\cf0 \strokec4 ),\cb1 \
\cb3           color: \cf6 \strokec6 "bg-green-500"\cf0 \cb1 \strokec4 \
\cb3         \}\cb1 \
\cb3       ];\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg mb-8"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Quick\cf0 \strokec4  \cf5 \strokec5 Actions\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"\cf0 \strokec4 >\cb1 \
\cb3           \{getActionsForRole().map((action, index) => (\cb1 \
\cb3             <\cf5 \strokec5 Link\cf0 \strokec4  key=\{index\} to=\{action.url\}>\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3                 variant=\cf6 \strokec6 "outline"\cf0 \cb1 \strokec4 \
\cb3                 className=\cf6 \strokec6 "w-full h-auto p-4 border-2 border-gray-100 hover:border-gray-200 bg-white/50 hover:bg-white/70 transition-all duration-300 hover:shadow-md"\cf0 \cb1 \strokec4 \
\cb3               >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex flex-col items-center text-center space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\{\cf6 \strokec6 `p-3 rounded-xl \cf0 \strokec4 $\{action.color\}\cf6 \strokec6  bg-opacity-10`\cf0 \strokec4 \}>\cb1 \
\cb3                     <action.icon className=\{\cf6 \strokec6 `w-6 h-6 \cf0 \strokec4 $\{action.color.replace(\cf6 \strokec6 'bg-'\cf0 \strokec4 , \cf6 \strokec6 'text-'\cf0 \strokec4 )\}\cf6 \strokec6 `\cf0 \strokec4 \} />\cb1 \
\cb3                   </div>\cb1 \
\cb3                   <div>\cb1 \
\cb3                     <h4 className=\cf6 \strokec6 "font-semibold text-gray-900 text-sm"\cf0 \strokec4 >\{action.title\}</h4>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-xs text-gray-600 mt-1"\cf0 \strokec4 >\{action.description\}</p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 Link\cf0 \strokec4 >\cb1 \
\cb3           ))\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}