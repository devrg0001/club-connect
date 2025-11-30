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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Clock\cf0 \strokec4 , \cf5 \strokec5 MapPin\cf0 \strokec4 , \cf5 \strokec5 Mail\cf0 \strokec4 , \cf5 \strokec5 Users\cf0 \strokec4 , \cf5 \strokec5 CheckCircle\cf0 \strokec4 , \cf5 \strokec5 Target\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubAbout\cf0 \strokec4 (\{ club \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "grid md:grid-cols-3 gap-6"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "md:col-span-2"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg h-full"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 About\cf0 \strokec4  \{club.name\}</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "space-y-6 text-gray-700"\cf0 \strokec4 >\cb1 \
\cb3             <div>\cb1 \
\cb3               <h4 className=\cf6 \strokec6 "font-semibold text-gray-900 mb-2 flex items-center"\cf0 \strokec4 ><\cf5 \strokec5 Target\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5 mr-2 text-purple-500"\cf0 \strokec4  />\cf5 \strokec5 Goals\cf0 \strokec4  & \cf5 \strokec5 Objectives\cf0 \strokec4 </h4>\cb1 \
\cb3               <p className=\cf6 \strokec6 "pl-7"\cf0 \strokec4 >\{club.goals || \cf6 \strokec6 "The club's goals have not been defined yet."\cf0 \strokec4 \}</p>\cb1 \
\cb3             </div>\cb1 \
\cb3             \{club.requirements && (\cb1 \
\cb3               <div>\cb1 \
\cb3                 <h4 className=\cf6 \strokec6 "font-semibold text-gray-900 mb-2 flex items-center"\cf0 \strokec4 ><\cf5 \strokec5 CheckCircle\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5 mr-2 text-green-500"\cf0 \strokec4  />\cf5 \strokec5 Membership\cf0 \strokec4  \cf5 \strokec5 Requirements\cf0 \strokec4 </h4>\cb1 \
\cb3                 <p className=\cf6 \strokec6 "pl-7"\cf0 \strokec4 >\{club.requirements\}</p>\cb1 \
\cb3               </div>\cb1 \
\cb3             )\}\cb1 \
\cb3           </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3       <div>\cb1 \
\cb3         <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Information\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Clock\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               <span>\{club.meeting_schedule || \cf6 \strokec6 'TBD'\cf0 \strokec4 \}</span>\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 MapPin\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               <span>\{club.meeting_location || \cf6 \strokec6 'TBD'\cf0 \strokec4 \}</span>\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Mail\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               <a href=\{\cf6 \strokec6 `mailto:\cf0 \strokec4 $\{club.contact_email\}\cf6 \strokec6 `\cf0 \strokec4 \} className=\cf6 \strokec6 "hover:underline"\cf0 \strokec4 >\{club.contact_email || \cf6 \strokec6 'N/A'\cf0 \strokec4 \}</a>\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               <span>\cf5 \strokec5 Up\cf0 \strokec4  to \{club.max_members || \cf6 \strokec6 'unlimited'\cf0 \strokec4 \} members</span>\cb1 \
\cb3             </div>\cb1 \
\cb3           </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}