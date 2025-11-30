{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red19\green118\blue70;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c3529\c52549\c34510;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ formatDistanceToNow \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "date-fns"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ExternalLink\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 RecentActivity\cf0 \strokec4 (\{ activities, userRole \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  getStatusColor = (status) => \{\cb1 \
\cb3     \cf2 \strokec2 switch\cf0 \strokec4  (status) \{\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-yellow-100 text-yellow-800'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'approved'\cf0 \strokec4 :\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'admin_approved'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'rejected'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-red-100 text-red-800'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 default\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 ;\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardHeader\cf0 \strokec4  className=\cf6 \strokec6 "flex flex-row items-center justify-between"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Recent\cf0 \strokec4  \cf5 \strokec5 Activity\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "ghost"\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  className=\cf6 \strokec6 "text-gray-500 hover:text-gray-700"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 ExternalLink\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4  />\cb1 \
\cb3           \cf5 \strokec5 View\cf0 \strokec4  \cf5 \strokec5 All\cf0 \cb1 \strokec4 \
\cb3         </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3           \{activities.length === \cf7 \strokec7 0\cf0 \strokec4  ? (\cb1 \
\cb3             <div className=\cf6 \strokec6 "text-center py-8 text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3               <p>\cf5 \strokec5 No\cf0 \strokec4  recent activity to display</p>\cb1 \
\cb3             </div>\cb1 \
\cb3           ) : (\cb1 \
\cb3             activities.map((activity, index) => (\cb1 \
\cb3               <div key=\{index\} className=\cf6 \strokec6 "flex items-center justify-between p-4 bg-white/50 rounded-lg border border-gray-100"\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex items-center space-x-3"\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "p-2 bg-blue-50 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3                     <activity.icon className=\cf6 \strokec6 "w-5 h-5 text-blue-600"\cf0 \strokec4  />\cb1 \
\cb3                   </div>\cb1 \
\cb3                   <div>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "font-medium text-gray-900"\cf0 \strokec4 >\{activity.title\}</p>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-sm text-gray-600"\cf0 \strokec4 >\cb1 \
\cb3                       \{formatDistanceToNow(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (activity.time), \{ addSuffix: \cf2 \strokec2 true\cf0 \strokec4  \})\}\cb1 \
\cb3                     </p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3                 <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getStatusColor(activity.status)\}>\cb1 \
\cb3                   \{activity.status\}\cb1 \
\cb3                 </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3               </div>\cb1 \
\cb3             ))\cb1 \
\cb3           )\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}