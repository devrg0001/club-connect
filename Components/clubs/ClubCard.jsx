{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red107\green0\blue1;\red19\green118\blue70;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c50196\c0\c0;\cssrgb\c3529\c52549\c34510;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf5 \strokec5 Users\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 ArrowRight\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Check\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Plus\cf0 \cb1 \strokec4 \
\cb3 \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubCard\cf0 \strokec4 (\{ club, isMember, onJoin, onLeave, joinInProgress \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  getCategoryColor = (category) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  colors = \{\cb1 \
\cb3       academic: \cf6 \strokec6 'bg-blue-100 text-blue-800'\cf0 \strokec4 ,\cb1 \
\cb3       sports: \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 ,\cb1 \
\cb3       arts: \cf6 \strokec6 'bg-purple-100 text-purple-800'\cf0 \strokec4 ,\cb1 \
\cb3       community_service: \cf6 \strokec6 'bg-yellow-100 text-yellow-800'\cf0 \strokec4 ,\cb1 \
\cb3       professional: \cf6 \strokec6 'bg-indigo-100 text-indigo-800'\cf0 \strokec4 ,\cb1 \
\cb3       cultural: \cf6 \strokec6 'bg-pink-100 text-pink-800'\cf0 \strokec4 ,\cb1 \
\cb3       hobby: \cf6 \strokec6 'bg-orange-100 text-orange-800'\cf0 \strokec4 ,\cb1 \
\cb3       technology: \cf6 \strokec6 'bg-cyan-100 text-cyan-800'\cf0 \cb1 \strokec4 \
\cb3     \};\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  colors[club.category] || \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 ;\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleActionClick = (e) => \{\cb1 \
\cb3     e.preventDefault();\cb1 \
\cb3     e.stopPropagation();\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4 (isMember) \{\cb1 \
\cb3       onLeave(club.id);\cb1 \
\cb3     \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3       onJoin(club.id);\cb1 \
\cb3     \}\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg group overflow-hidden"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardHeader\cf0 \strokec4  className=\cf6 \strokec6 "p-0"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "relative h-48"\cf0 \strokec4 >\cb1 \
\cb3           \{club.image_url ? (\cb1 \
\cb3             <img \cb1 \
\cb3               src=\{club.image_url\} \cb1 \
\cb3               alt=\{club.name\} \cb1 \
\cb3               className=\cf6 \strokec6 "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"\cf0 \cb1 \strokec4 \
\cb3             />\cb1 \
\cb3           ) : (\cb1 \
\cb3             <div className=\cf6 \strokec6 "h-full bg-gradient-to-r from-purple-400 to-pink-400"\cf0 \strokec4 ></div>\cb1 \
\cb3           )\}\cb1 \
\cb3           <div className=\cf6 \strokec6 "absolute inset-0 bg-black/30"\cf0 \strokec4 ></div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "absolute top-4 left-4"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getCategoryColor(club.category)\}>\cb1 \
\cb3               \{club.category.replace(\cf7 \strokec7 /_/\cf2 \strokec2 g\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\cb1 \
\cb3             </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "mb-4"\cf0 \strokec4 >\cb1 \
\cb3           <h3 className=\cf6 \strokec6 "text-xl font-bold text-gray-900 mb-2 truncate"\cf0 \strokec4  title=\{club.name\}>\{club.name\}</h3>\cb1 \
\cb3           <p className=\cf6 \strokec6 "text-gray-600 text-sm line-clamp-2 h-10"\cf0 \strokec4 >\{club.description\}</p>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <div className=\cf6 \strokec6 "flex items-center justify-between text-sm text-gray-500 mb-4"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3             <span>\{club.member_count || \cf8 \strokec8 0\cf0 \strokec4 \} members</span>\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\cb3         \cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Link\cf0 \strokec4  to=\{createPageUrl(\cf6 \strokec6 `ClubDetail?id=\cf0 \strokec4 $\{club.id\}\cf6 \strokec6 `\cf0 \strokec4 )\} className=\cf6 \strokec6 "flex-1"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  \cb1 \
\cb3                 variant=\cf6 \strokec6 "outline"\cf0 \strokec4  \cb1 \
\cb3                 className=\cf6 \strokec6 "w-full border-gray-200 hover:bg-gray-50 transition-colors"\cf0 \cb1 \strokec4 \
\cb3               >\cb1 \
\cb3                 \cf5 \strokec5 View\cf0 \strokec4  \cf5 \strokec5 Details\cf0 \cb1 \strokec4 \
\cb3                 <\cf5 \strokec5 ArrowRight\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 ml-2"\cf0 \strokec4  />\cb1 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 Link\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3               onClick=\{handleActionClick\}\cb1 \
\cb3               disabled=\{joinInProgress\}\cb1 \
\cb3               className=\{\cf6 \strokec6 `flex-1 \cf0 \strokec4 $\{isMember ? \cf6 \strokec6 'bg-green-100 text-green-700 hover:bg-green-200'\cf0 \strokec4  : \cf6 \strokec6 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'\cf0 \strokec4 \}\cf6 \strokec6 `\cf0 \strokec4 \}\cb1 \
\cb3             >\cb1 \
\cb3               \{isMember ? <\cf5 \strokec5 Check\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  /> : <\cf5 \strokec5 Plus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\}\cb1 \
\cb3               \{isMember ? \cf6 \strokec6 'Joined'\cf0 \strokec4  : \cf6 \strokec6 'Join'\cf0 \strokec4 \}\cb1 \
\cb3             </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}