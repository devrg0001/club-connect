{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;\red191\green28\blue37;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;\cssrgb\c80392\c19216\c19216;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Crown\cf0 \strokec4 , \cf5 \strokec5 UserCheck\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ useNavigate \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 RoleSelection\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  navigate = useNavigate();\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  selectRole = \cf2 \strokec2 async\cf0 \strokec4  (role) => \{\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Try to update existing user or create new one\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .updateMyUserData(\{ \cb1 \
\cb3         role: role,\cb1 \
\cb3         full_name: role === \cf6 \strokec6 'admin'\cf0 \strokec4  ? \cf6 \strokec6 'Admin User'\cf0 \strokec4  : \cf6 \strokec6 'Student User'\cf0 \strokec4 ,\cb1 \
\cb3         email: role === \cf6 \strokec6 'admin'\cf0 \strokec4  ? \cf6 \strokec6 'admin@university.edu'\cf0 \strokec4  : \cf6 \strokec6 'student@university.edu'\cf0 \cb1 \strokec4 \
\cb3       \});\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       \cf7 \strokec7 // If updateMyUserData fails, try to use login to create user context\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .login();\cb1 \
\cb3         \cf7 \strokec7 // After login, set the role\cf0 \cb1 \strokec4 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .updateMyUserData(\{ \cb1 \
\cb3           role: role,\cb1 \
\cb3           full_name: role === \cf6 \strokec6 'admin'\cf0 \strokec4  ? \cf6 \strokec6 'Admin User'\cf0 \strokec4  : \cf6 \strokec6 'Student User'\cf0 \strokec4 ,\cb1 \
\cb3           email: role === \cf6 \strokec6 'admin'\cf0 \strokec4  ? \cf6 \strokec6 'admin@university.edu'\cf0 \strokec4  : \cf6 \strokec6 'student@university.edu'\cf0 \cb1 \strokec4 \
\cb3         \});\cb1 \
\cb3       \} \cf2 \strokec2 catch\cf0 \strokec4  (loginError) \{\cb1 \
\cb3         console.error(\cf6 \strokec6 "Error with login:"\cf0 \strokec4 , loginError);\cb1 \
\cb3       \}\cb1 \
\cb3     \}\cb1 \
\cb3     \cb1 \
\cb3     \cf7 \strokec7 // Navigate to dashboard regardless\cf0 \cb1 \strokec4 \
\cb3     navigate(createPageUrl(\cf6 \strokec6 'Dashboard'\cf0 \strokec4 ));\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "min-h-screen gradient-bg flex items-center justify-center p-4"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-2xl w-full"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "text-center mb-8"\cf0 \strokec4 >\cb1 \
\cb3           <h1 className=\cf6 \strokec6 "text-4xl font-bold text-gray-900 mb-4"\cf0 \strokec4 >\cf5 \strokec5 Welcome\cf0 \strokec4  to \cf5 \strokec5 ClubHub\cf0 \strokec4 </h1>\cb1 \
\cb3           <p className=\cf6 \strokec6 "text-xl text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Choose\cf0 \strokec4  your role to explore the platform</p>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <div className=\cf6 \strokec6 "grid md:grid-cols-2 gap-6"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"\cf0 \strokec4  onClick=\{() => selectRole(\cf6 \strokec6 'student'\cf0 \strokec4 )\}>\cb1 \
\cb3             <\cf5 \strokec5 CardHeader\cf0 \strokec4  className=\cf6 \strokec6 "text-center pb-4"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "mx-auto w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 UserCheck\cf0 \strokec4  className=\cf6 \strokec6 "w-8 h-8 text-white"\cf0 \strokec4  />\cb1 \
\cb3               </div>\cb1 \
\cb3               <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-2xl text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Student\cf0 \strokec4  \cf5 \strokec5 View\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "text-center"\cf0 \strokec4 >\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600 mb-6"\cf0 \strokec4 >\cf5 \strokec5 Experience\cf0 \strokec4  the platform as a student. \cf5 \strokec5 Join\cf0 \strokec4  clubs, create applications, and view events.</p>\cb1 \
\cb3               <ul className=\cf6 \strokec6 "text-sm text-gray-500 space-y-2 mb-6"\cf0 \strokec4 >\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Join\cf0 \strokec4  and explore clubs</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Apply\cf0 \strokec4  \cf2 \strokec2 for\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  clubs</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Track\cf0 \strokec4  applications</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 View\cf0 \strokec4  events and announcements</li>\cb1 \
\cb3               </ul>\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  className=\cf6 \strokec6 "w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white"\cf0 \strokec4 >\cb1 \
\cb3                 \cf5 \strokec5 Enter\cf0 \strokec4  as \cf5 \strokec5 Student\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\
\cb3           <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group"\cf0 \strokec4  onClick=\{() => selectRole(\cf6 \strokec6 'admin'\cf0 \strokec4 )\}>\cb1 \
\cb3             <\cf5 \strokec5 CardHeader\cf0 \strokec4  className=\cf6 \strokec6 "text-center pb-4"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "mx-auto w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Crown\cf0 \strokec4  className=\cf6 \strokec6 "w-8 h-8 text-white"\cf0 \strokec4  />\cb1 \
\cb3               </div>\cb1 \
\cb3               <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-2xl text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Administrator\cf0 \strokec4  \cf5 \strokec5 View\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "text-center"\cf0 \strokec4 >\cb1 \
\cb3               <p className=\cf6 \strokec6 "text-gray-600 mb-6"\cf0 \strokec4 >\cf5 \strokec5 Access\cf0 \strokec4  the full administrative panel. \cf5 \strokec5 Manage\cf0 \strokec4  clubs, review applications, and oversee all activities.</p>\cb1 \
\cb3               <ul className=\cf6 \strokec6 "text-sm text-gray-500 space-y-2 mb-6"\cf0 \strokec4 >\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Manage\cf0 \strokec4  all clubs and members</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Review\cf0 \strokec4  and approve applications</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Create\cf0 \strokec4  and edit events</li>\cb1 \
\cb3                 <li>\cf8 \strokec8 \'95\cf0 \strokec4  \cf5 \strokec5 Full\cf0 \strokec4  administrative control</li>\cb1 \
\cb3               </ul>\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  className=\cf6 \strokec6 "w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"\cf0 \strokec4 >\cb1 \
\cb3                 \cf5 \strokec5 Enter\cf0 \strokec4  as \cf5 \strokec5 Administrator\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <div className=\cf6 \strokec6 "text-center mt-8"\cf0 \strokec4 >\cb1 \
\cb3           <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 This\cf0 \strokec4  is a demo environment. \cf5 \strokec5 You\cf0 \strokec4  can \cf2 \strokec2 switch\cf0 \strokec4  between roles at any time using the sidebar.</p>\cb1 \
\cb3         </div>\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}