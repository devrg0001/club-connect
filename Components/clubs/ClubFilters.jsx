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
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubFilters\cf0 \strokec4 (\{ selectedCategory, onCategoryChange \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  categories = [\cb1 \
\cb3     \{ id: \cf6 \strokec6 'all'\cf0 \strokec4 , name: \cf6 \strokec6 'All Categories'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'academic'\cf0 \strokec4 , name: \cf6 \strokec6 'Academic'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'sports'\cf0 \strokec4 , name: \cf6 \strokec6 'Sports'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'arts'\cf0 \strokec4 , name: \cf6 \strokec6 'Arts & Culture'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'community_service'\cf0 \strokec4 , name: \cf6 \strokec6 'Community Service'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'professional'\cf0 \strokec4 , name: \cf6 \strokec6 'Professional'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'cultural'\cf0 \strokec4 , name: \cf6 \strokec6 'Cultural'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'hobby'\cf0 \strokec4 , name: \cf6 \strokec6 'Hobby'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \},\cb1 \
\cb3     \{ id: \cf6 \strokec6 'technology'\cf0 \strokec4 , name: \cf6 \strokec6 'Technology'\cf0 \strokec4 , count: \cf7 \strokec7 0\cf0 \strokec4  \}\cb1 \
\cb3   ];\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg mb-6"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex flex-wrap gap-2"\cf0 \strokec4 >\cb1 \
\cb3           \{categories.map((category) => (\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3               key=\{category.id\}\cb1 \
\cb3               variant=\{selectedCategory === category.id ? \cf6 \strokec6 "default"\cf0 \strokec4  : \cf6 \strokec6 "outline"\cf0 \strokec4 \}\cb1 \
\cb3               onClick=\{() => onCategoryChange(category.id)\}\cb1 \
\cb3               className=\{\cf6 \strokec6 `transition-all \cf0 \strokec4 $\{\cb1 \
\cb3                 selectedCategory === category.id\cb1 \
\cb3                   ? \cf6 \strokec6 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'\cf0 \cb1 \strokec4 \
\cb3                   : \cf6 \strokec6 'bg-white/70 border-gray-200 hover:bg-white'\cf0 \cb1 \strokec4 \
\cb3               \}\cf6 \strokec6 `\cf0 \strokec4 \}\cb1 \
\cb3             >\cb1 \
\cb3               \{category.name\}\cb1 \
\cb3               \{category.count > \cf7 \strokec7 0\cf0 \strokec4  && (\cb1 \
\cb3                 <\cf5 \strokec5 Badge\cf0 \strokec4  variant=\cf6 \strokec6 "secondary"\cf0 \strokec4  className=\cf6 \strokec6 "ml-2"\cf0 \strokec4 >\cb1 \
\cb3                   \{category.count\}\cb1 \
\cb3                 </\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3               )\}\cb1 \
\cb3             </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3           ))\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}