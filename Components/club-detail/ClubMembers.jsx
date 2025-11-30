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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/badge'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Avatar\cf0 \strokec4 , \cf5 \strokec5 AvatarFallback\cf0 \strokec4 , \cf5 \strokec5 AvatarImage\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/avatar'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Crown\cf0 \strokec4 , \cf5 \strokec5 Shield\cf0 \strokec4 , \cf5 \strokec5 User\cf0 \strokec4 , \cf5 \strokec5 UserMinus\cf0 \strokec4 , \cf5 \strokec5 Edit\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/ClubMembership'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  as \cf5 \strokec5 UserEntity\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/User'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubMembers\cf0 \strokec4 (\{ clubId, isLeader, onRefresh \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [members, setMembers] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [currentUser, setCurrentUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [error, setError] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadMembers();\cb1 \
\cb3   \}, [clubId]);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadMembers = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!clubId) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     setError(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Add small delay to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  [memberships, user] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\cb1 \
\cb3         \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ club_id: clubId, status: \cf6 \strokec6 'approved'\cf0 \strokec4  \}),\cb1 \
\cb3         \cf5 \strokec5 UserEntity\cf0 \strokec4 .me()\cb1 \
\cb3       ]);\cb1 \
\cb3       \cb1 \
\cb3       setMembers(memberships || []);\cb1 \
\cb3       setCurrentUser(user);\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (err) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 'Error loading members:'\cf0 \strokec4 , err);\cb1 \
\cb3       setError(\cf6 \strokec6 'Failed to load members'\cf0 \strokec4 );\cb1 \
\cb3       setMembers([]); \cf7 \strokec7 // Fallback to empty array\cf0 \cb1 \strokec4 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleRemoveMember = \cf2 \strokec2 async\cf0 \strokec4  (membershipId) => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!isLeader) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (membershipId);\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  loadMembers(); \cf7 \strokec7 // Reload members\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (onRefresh) onRefresh(); \cf7 \strokec7 // Refresh parent component\cf0 \cb1 \strokec4 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (err) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 'Error removing member:'\cf0 \strokec4 , err);\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getRoleIcon = (role) => \{\cb1 \
\cb3     \cf2 \strokec2 switch\cf0 \strokec4  (role) \{\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'president'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Crown\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-yellow-500"\cf0 \strokec4  />;\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'vice_president'\cf0 \strokec4 :\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'treasurer'\cf0 \strokec4 :\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'secretary'\cf0 \strokec4 :\cb1 \
\cb3       \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'officer'\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Shield\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-blue-500"\cf0 \strokec4  />;\cb1 \
\cb3       \cf2 \strokec2 default\cf0 \strokec4 :\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 User\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-gray-500"\cf0 \strokec4  />;\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex justify-center items-center py-8"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"\cf0 \strokec4 ></div>\cb1 \
\cb3           </div>\cb1 \
\cb3         </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (error) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "text-center py-8"\cf0 \strokec4 >\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-red-500"\cf0 \strokec4 >\{error\}</p>\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \strokec4  onClick=\{loadMembers\} className=\cf6 \strokec6 "mt-2"\cf0 \strokec4 >\cf5 \strokec5 Try\cf0 \strokec4  \cf5 \strokec5 Again\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3           </div>\cb1 \
\cb3         </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Members\cf0 \strokec4  (\{members.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"\cf0 \strokec4 >\cb1 \
\cb3           \{members.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-center text-gray-500 col-span-full py-8"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  members yet.</p>\cb1 \
\cb3           ) : (\cb1 \
\cb3             members.map((member) => (\cb1 \
\cb3               <div key=\{member.id\} className=\cf6 \strokec6 "flex items-center justify-between p-4 bg-white/50 rounded-lg border border-gray-100"\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 AvatarImage\cf0 \strokec4  src=\{\cf6 \strokec6 `https://api.dicebear.com/7.x/initials/svg?seed=\cf0 \strokec4 $\{member.user_name || member.user_email\}\cf6 \strokec6 `\cf0 \strokec4 \} />\cb1 \
\cb3                     <\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\{(member.user_name || member.user_email)?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'U'\cf0 \strokec4 \}</\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\cb1 \
\cb3                   </\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                   <div>\cb1 \
\cb3                     <h4 className=\cf6 \strokec6 "font-semibold text-gray-900"\cf0 \strokec4 >\{member.user_name || member.user_email\}</h4>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-sm text-gray-600 capitalize"\cf0 \strokec4 >\{(member.role || \cf6 \strokec6 'member'\cf0 \strokec4 ).replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}</p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\cb1 \
\cb3                   <div title=\{(member.role || \cf6 \strokec6 'member'\cf0 \strokec4 ).replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}>\cb1 \
\cb3                     \{getRoleIcon(member.role)\}\cb1 \
\cb3                   </div>\cb1 \
\cb3                   \{isLeader && member.user_email !== currentUser?.email && (\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3                       variant=\cf6 \strokec6 "ghost"\cf0 \cb1 \strokec4 \
\cb3                       size=\cf6 \strokec6 "sm"\cf0 \cb1 \strokec4 \
\cb3                       onClick=\{() => handleRemoveMember(member.id)\}\cb1 \
\cb3                       className=\cf6 \strokec6 "text-red-500 hover:text-red-700 hover:bg-red-50"\cf0 \cb1 \strokec4 \
\cb3                     >\cb1 \
\cb3                       <\cf5 \strokec5 UserMinus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3                     </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                   )\}\cb1 \
\cb3                 </div>\cb1 \
\cb3               </div>\cb1 \
\cb3             ))\cb1 \
\cb3           )\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}