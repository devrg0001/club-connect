{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;\red19\green118\blue70;\red191\green28\blue37;
}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;\cssrgb\c3529\c52549\c34510;\cssrgb\c80392\c19216\c19216;
}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ format \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'date-fns'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Plus\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Announcement\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Announcement'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/User'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Textarea\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/textarea'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/input'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Label\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/label'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 CreateAnnouncementForm\cf0 \strokec4 (\{ clubId, onAnnouncementPosted \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [title, setTitle] = useState(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [content, setContent] = useState(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isSubmitting, setIsSubmitting] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleSubmit = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\cb1 \
\cb3     e.preventDefault();\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!title.trim() || !content.trim()) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     setIsSubmitting(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Add delay to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  user = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Announcement\cf0 \strokec4 .create(\{\cb1 \
\cb3         club_id: clubId,\cb1 \
\cb3         title: title.trim(),\cb1 \
\cb3         content: content.trim(),\cb1 \
\cb3         author_name: user.full_name || user.email,\cb1 \
\cb3       \});\cb1 \
\cb3       setTitle(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3       setContent(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3       onAnnouncementPosted();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error creating announcement:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsSubmitting(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <form onSubmit=\{handleSubmit\} className=\cf6 \strokec6 "p-4 bg-white/50 rounded-lg border border-gray-100 space-y-4 mb-6"\cf0 \strokec4 >\cb1 \
\cb3       <div>\cb1 \
\cb3         <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "announcement-title"\cf0 \strokec4 >\cf5 \strokec5 Title\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3           id=\cf6 \strokec6 "announcement-title"\cf0 \cb1 \strokec4 \
\cb3           value=\{title\}\cb1 \
\cb3           onChange=\{(e) => setTitle(e.target.value)\}\cb1 \
\cb3           placeholder=\cf6 \strokec6 "Announcement Title"\cf0 \cb1 \strokec4 \
\cb3           required\cb1 \
\cb3         />\cb1 \
\cb3       </div>\cb1 \
\cb3       <div>\cb1 \
\cb3         <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "announcement-content"\cf0 \strokec4 >\cf5 \strokec5 Content\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Textarea\cf0 \strokec4  \cb1 \
\cb3           id=\cf6 \strokec6 "announcement-content"\cf0 \cb1 \strokec4 \
\cb3           value=\{content\}\cb1 \
\cb3           onChange=\{(e) => setContent(e.target.value)\}\cb1 \
\cb3           placeholder=\cf6 \strokec6 "Write your announcement here..."\cf0 \cb1 \strokec4 \
\cb3           required\cb1 \
\cb3         />\cb1 \
\cb3       </div>\cb1 \
\cb3       <div className=\cf6 \strokec6 "flex justify-end"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Button\cf0 \strokec4  type=\cf6 \strokec6 "submit"\cf0 \strokec4  disabled=\{isSubmitting\}>\cb1 \
\cb3           \{isSubmitting ? \cf6 \strokec6 'Posting...'\cf0 \strokec4  : \cf6 \strokec6 'Post Announcement'\cf0 \strokec4 \}\cb1 \
\cb3         </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3     </form>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubAnnouncements\cf0 \strokec4 (\{ announcements = [], isLeader, clubId, onRefresh \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [showCreateForm, setShowCreateForm] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleAnnouncementPosted = () => \{\cb1 \
\cb3     setShowCreateForm(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (onRefresh) \{\cb1 \
\cb3       \cf7 \strokec7 // Add delay before refresh to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       setTimeout(() => \{\cb1 \
\cb3         onRefresh();\cb1 \
\cb3       \}, \cf8 \strokec8 200\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardHeader\cf0 \strokec4  className=\cf6 \strokec6 "flex flex-row items-center justify-between"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Announcements\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3         \{isLeader && (\cb1 \
\cb3           <\cf5 \strokec5 Button\cf0 \strokec4  onClick=\{() => setShowCreateForm(!showCreateForm)\}>\cb1 \
\cb3             <\cf5 \strokec5 Plus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3             \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Announcement\cf0 \cb1 \strokec4 \
\cb3           </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3         )\}\cb1 \
\cb3       </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3         \{isLeader && showCreateForm && (\cb1 \
\cb3           <\cf5 \strokec5 CreateAnnouncementForm\cf0 \strokec4  \cb1 \
\cb3             clubId=\{clubId\} \cb1 \
\cb3             onAnnouncementPosted=\{handleAnnouncementPosted\} \cb1 \
\cb3           />\cb1 \
\cb3         )\}\cb1 \
\cb3         <div className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3           \{!announcements || announcements.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-center text-gray-500 py-8"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  announcements yet</p>\cb1 \
\cb3           ) : (\cb1 \
\cb3             announcements.map((announcement) => (\cb1 \
\cb3               <div key=\{announcement.id\} className=\cf6 \strokec6 "p-4 bg-white/50 rounded-lg border border-gray-100"\cf0 \strokec4 >\cb1 \
\cb3                 <h4 className=\cf6 \strokec6 "font-semibold text-gray-900 mb-2"\cf0 \strokec4 >\{announcement.title\}</h4>\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-gray-600 whitespace-pre-wrap mb-3"\cf0 \strokec4 >\{announcement.content\}</p>\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\cb1 \
\cb3                   \cf5 \strokec5 By\cf0 \strokec4  \{announcement.author_name\} \cf9 \strokec9 \'95\cf0 \strokec4  \{format(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (announcement.created_date), \cf6 \strokec6 'MMM d, yyyy'\cf0 \strokec4 )\}\cb1 \
\cb3                 </p>\cb1 \
\cb3               </div>\cb1 \
\cb3             ))\cb1 \
\cb3           )\}\cb1 \
\cb3         </div>\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}