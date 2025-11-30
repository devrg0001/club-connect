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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4 , \cf5 \strokec5 ClubMembership\cf0 \strokec4 , \cf5 \strokec5 Event\cf0 \strokec4 , \cf5 \strokec5 Announcement\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/all'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4 , \cf5 \strokec5 CardDescription\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/input'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Label\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/label'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Textarea\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/textarea'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/select'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Dialog\cf0 \strokec4 , \cf5 \strokec5 DialogContent\cf0 \strokec4 , \cf5 \strokec5 DialogHeader\cf0 \strokec4 , \cf5 \strokec5 DialogTitle\cf0 \strokec4 , \cf5 \strokec5 DialogFooter\cf0 \strokec4 , \cf5 \strokec5 DialogTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/dialog'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 AlertDialog\cf0 \strokec4 , \cf5 \strokec5 AlertDialogAction\cf0 \strokec4 , \cf5 \strokec5 AlertDialogCancel\cf0 \strokec4 , \cf5 \strokec5 AlertDialogContent\cf0 \strokec4 , \cf5 \strokec5 AlertDialogDescription\cf0 \strokec4 , \cf5 \strokec5 AlertDialogFooter\cf0 \strokec4 , \cf5 \strokec5 AlertDialogHeader\cf0 \strokec4 , \cf5 \strokec5 AlertDialogTitle\cf0 \strokec4 , \cf5 \strokec5 AlertDialogTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/alert-dialog'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ useNavigate \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react-router-dom'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/utils'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Trash\cf0 \strokec4 , \cf5 \strokec5 Edit\cf0 \strokec4 , \cf5 \strokec5 Plus\cf0 \strokec4 , \cf5 \strokec5 UserPlus\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubAdmin\cf0 \strokec4 (\{ club, onRefresh \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [editData, setEditData] = useState(\{ ...club \});\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isSaving, setIsSaving] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [newMemberEmail, setNewMemberEmail] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  navigate = useNavigate();\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleEditChange = (field, value) => \{\cb1 \
\cb3     setEditData(prev => (\{ ...prev, [field]: value \}));\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleEditSubmit = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\cb1 \
\cb3     e.preventDefault();\cb1 \
\cb3     setIsSaving(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .update(club.id, editData);\cb1 \
\cb3       onRefresh();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Failed to update club"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsSaving(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleDeleteClub = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Optional: Cascade delete related items.\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  memberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ club_id: club.id \});\cb1 \
\cb3       \cf2 \strokec2 for\cf0 \strokec4  (\cf2 \strokec2 const\cf0 \strokec4  m \cf2 \strokec2 of\cf0 \strokec4  memberships) \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (m.id);\cb1 \
\
\cb3       \cf2 \strokec2 const\cf0 \strokec4  events = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .filter(\{ club_id: club.id \});\cb1 \
\cb3       \cf2 \strokec2 for\cf0 \strokec4  (\cf2 \strokec2 const\cf0 \strokec4  e \cf2 \strokec2 of\cf0 \strokec4  events) \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (e.id);\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  announcements = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Announcement\cf0 \strokec4 .filter(\{ club_id: club.id \});\cb1 \
\cb3       \cf2 \strokec2 for\cf0 \strokec4  (\cf2 \strokec2 const\cf0 \strokec4  a \cf2 \strokec2 of\cf0 \strokec4  announcements) \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Announcement\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (a.id);\cb1 \
\
\cb3       \cf7 \strokec7 // Delete the club itself\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (club.id);\cb1 \
\cb3       navigate(createPageUrl(\cf6 \strokec6 'Clubs'\cf0 \strokec4 ));\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Failed to delete club:"\cf0 \strokec4 , error);\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleAddMember = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\cb1 \
\cb3       e.preventDefault();\cb1 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4 (!newMemberEmail) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3           \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .create(\{\cb1 \
\cb3               club_id: club.id,\cb1 \
\cb3               user_email: newMemberEmail,\cb1 \
\cb3               user_name: newMemberEmail.split(\cf6 \strokec6 '@'\cf0 \strokec4 )[\cf8 \strokec8 0\cf0 \strokec4 ], \cf7 \strokec7 // Placeholder name\cf0 \cb1 \strokec4 \
\cb3               status: \cf6 \strokec6 'approved'\cf0 \strokec4 ,\cb1 \
\cb3               role: \cf6 \strokec6 'member'\cf0 \strokec4 ,\cb1 \
\cb3               join_date: \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ().toISOString().split(\cf6 \strokec6 'T'\cf0 \strokec4 )[\cf8 \strokec8 0\cf0 \strokec4 ]\cb1 \
\cb3           \});\cb1 \
\cb3           setNewMemberEmail(\cf6 \strokec6 ""\cf0 \strokec4 );\cb1 \
\cb3           onRefresh();\cb1 \
\cb3       \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3           console.error(\cf6 \strokec6 "Failed to add member:"\cf0 \strokec4 , error);\cb1 \
\cb3       \}\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Edit\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Information\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cf5 \strokec5 Update\cf0 \strokec4  the details \cf2 \strokec2 for\cf0 \strokec4  \{club.name\}.</\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           <form onSubmit=\{handleEditSubmit\} className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "space-y-1"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "name"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Name\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \strokec4  id=\cf6 \strokec6 "name"\cf0 \strokec4  value=\{editData.name\} onChange=\{(e) => handleEditChange(\cf6 \strokec6 'name'\cf0 \strokec4 , e.target.value)\} />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "space-y-1"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "description"\cf0 \strokec4 >\cf5 \strokec5 Description\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Textarea\cf0 \strokec4  id=\cf6 \strokec6 "description"\cf0 \strokec4  value=\{editData.description\} onChange=\{(e) => handleEditChange(\cf6 \strokec6 'description'\cf0 \strokec4 , e.target.value)\} />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "space-y-1"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "image_url"\cf0 \strokec4 >\cf5 \strokec5 Image\cf0 \strokec4  \cf5 \strokec5 URL\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \strokec4  id=\cf6 \strokec6 "image_url"\cf0 \strokec4  value=\{editData.image_url\} onChange=\{(e) => handleEditChange(\cf6 \strokec6 'image_url'\cf0 \strokec4 , e.target.value)\} />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div className=\cf6 \strokec6 "space-y-1"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "category"\cf0 \strokec4 >\cf5 \strokec5 Category\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                <\cf5 \strokec5 Select\cf0 \strokec4  value=\{editData.category\} onValueChange=\{(value) => handleEditChange(\cf6 \strokec6 'category'\cf0 \strokec4 , value)\}>\cb1 \
\cb3                 <\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select category"\cf0 \strokec4  />\cb1 \
\cb3                 </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "academic"\cf0 \strokec4 >\cf5 \strokec5 Academic\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "sports"\cf0 \strokec4 >\cf5 \strokec5 Sports\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "arts"\cf0 \strokec4 >\cf5 \strokec5 Arts\cf0 \strokec4  & \cf5 \strokec5 Culture\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "community_service"\cf0 \strokec4 >\cf5 \strokec5 Community\cf0 \strokec4  \cf5 \strokec5 Service\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "professional"\cf0 \strokec4 >\cf5 \strokec5 Professional\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "cultural"\cf0 \strokec4 >\cf5 \strokec5 Cultural\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "hobby"\cf0 \strokec4 >\cf5 \strokec5 Hobby\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "technology"\cf0 \strokec4 >\cf5 \strokec5 Technology\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                 </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 Select\cf0 \strokec4 >\cb1 \
\cb3             </div>\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \strokec4  type=\cf6 \strokec6 "submit"\cf0 \strokec4  disabled=\{isSaving\}>\{isSaving ? \cf6 \strokec6 'Saving...'\cf0 \strokec4  : \cf6 \strokec6 'Save Changes'\cf0 \strokec4 \}</\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3           </form>\cb1 \
\cb3         </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3       \cb1 \
\cb3       <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Add\cf0 \strokec4  \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Member\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cf5 \strokec5 Manually\cf0 \strokec4  add a member to the club.</\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3               <form onSubmit=\{handleAddMember\} className=\cf6 \strokec6 "flex gap-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                     type=\cf6 \strokec6 "email"\cf0 \strokec4  \cb1 \
\cb3                     placeholder=\cf6 \strokec6 "user@example.com"\cf0 \strokec4  \cb1 \
\cb3                     value=\{newMemberEmail\}\cb1 \
\cb3                     onChange=\{(e) => setNewMemberEmail(e.target.value)\}\cb1 \
\cb3                   />\cb1 \
\cb3                   <\cf5 \strokec5 Button\cf0 \strokec4  type=\cf6 \strokec6 "submit"\cf0 \strokec4 ><\cf5 \strokec5 UserPlus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Add\cf0 \strokec4  \cf5 \strokec5 Member\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3               </form>\cb1 \
\cb3           </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\
\cb3       <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-destructive border-2 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-destructive"\cf0 \strokec4 >\cf5 \strokec5 Danger\cf0 \strokec4  \cf5 \strokec5 Zone\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cf5 \strokec5 These\cf0 \strokec4  actions are permanent and cannot be undone.</\cf5 \strokec5 CardDescription\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 AlertDialog\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 AlertDialogTrigger\cf0 \strokec4  asChild>\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "destructive"\cf0 \strokec4 ><\cf5 \strokec5 Trash\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Delete\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 AlertDialogTrigger\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 AlertDialogContent\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 AlertDialogHeader\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 AlertDialogTitle\cf0 \strokec4 >\cf5 \strokec5 Are\cf0 \strokec4  you absolutely sure?</\cf5 \strokec5 AlertDialogTitle\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 AlertDialogDescription\cf0 \strokec4 >\cb1 \
\cb3                   \cf5 \strokec5 This\cf0 \strokec4  action cannot be undone. \cf5 \strokec5 This\cf0 \strokec4  will permanently \cf2 \strokec2 delete\cf0 \strokec4  the\cb1 \
\cb3                   \cf6 \strokec6 "\{club.name\}"\cf0 \strokec4  club and all \cf2 \strokec2 of\cf0 \strokec4  its associated data, including members, events, and announcements.\cb1 \
\cb3                 </\cf5 \strokec5 AlertDialogDescription\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 AlertDialogHeader\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 AlertDialogFooter\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 AlertDialogCancel\cf0 \strokec4 >\cf5 \strokec5 Cancel\cf0 \strokec4 </\cf5 \strokec5 AlertDialogCancel\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 AlertDialogAction\cf0 \strokec4  onClick=\{handleDeleteClub\}>\cf5 \strokec5 Continue\cf0 \strokec4 </\cf5 \strokec5 AlertDialogAction\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 AlertDialogFooter\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 AlertDialogContent\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 AlertDialog\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}