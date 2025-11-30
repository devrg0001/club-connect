{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red19\green118\blue70;\red15\green112\blue1;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c3529\c52549\c34510;\cssrgb\c0\c50196\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubApplication"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/input"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Label\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/label"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Textarea\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/textarea"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/select"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Alert\cf0 \strokec4 , \cf5 \strokec5 AlertDescription\cf0 \strokec4 , \cf5 \strokec5 AlertTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/alert"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ useNavigate \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Rocket\cf0 \strokec4 , \cf5 \strokec5 FileText\cf0 \strokec4 , \cf5 \strokec5 CheckCircle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 NewClubApplication\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [teachers, setTeachers] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [formData, setFormData] = useState(\{\cb1 \
\cb3     club_name: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     description: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     category: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     proposed_advisor_email: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     meeting_schedule: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     meeting_location: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     goals: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     initial_budget_request: \cf7 \strokec7 0\cf0 \strokec4 ,\cb1 \
\cb3     expected_members: \cf7 \strokec7 10\cf0 \cb1 \strokec4 \
\cb3   \});\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isSubmitting, setIsSubmitting] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [error, setError] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [success, setSuccess] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  navigate = useNavigate();\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadInitialData();\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadInitialData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       setUser(currentUser);\cb1 \
\cb3       \cb1 \
\cb3       \cf8 \strokec8 // Load all users to find teachers\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  allUsers = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .list();\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  teacherUsers = allUsers.filter(u => u.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 );\cb1 \
\cb3         \cb1 \
\cb3         \cf8 \strokec8 // If no teachers, add some sample teachers for testing\cf0 \cb1 \strokec4 \
\cb3         \cf2 \strokec2 if\cf0 \strokec4  (teacherUsers.length === \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3           setTeachers([\cb1 \
\cb3             \{ email: \cf6 \strokec6 'dr.smith@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Dr. Sarah Smith'\cf0 \strokec4  \},\cb1 \
\cb3             \{ email: \cf6 \strokec6 'prof.johnson@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Prof. Michael Johnson'\cf0 \strokec4  \},\cb1 \
\cb3             \{ email: \cf6 \strokec6 'ms.davis@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Ms. Emily Davis'\cf0 \strokec4  \}\cb1 \
\cb3           ]);\cb1 \
\cb3         \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3           setTeachers(teacherUsers);\cb1 \
\cb3         \}\cb1 \
\cb3       \} \cf2 \strokec2 catch\cf0 \strokec4  (e) \{\cb1 \
\cb3         console.error(\cf6 \strokec6 "Error loading teachers:"\cf0 \strokec4 , e);\cb1 \
\cb3         \cf8 \strokec8 // Fallback teachers for testing\cf0 \cb1 \strokec4 \
\cb3         setTeachers([\cb1 \
\cb3           \{ email: \cf6 \strokec6 'dr.smith@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Dr. Sarah Smith'\cf0 \strokec4  \},\cb1 \
\cb3           \{ email: \cf6 \strokec6 'prof.johnson@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Prof. Michael Johnson'\cf0 \strokec4  \},\cb1 \
\cb3           \{ email: \cf6 \strokec6 'ms.davis@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Ms. Emily Davis'\cf0 \strokec4  \}\cb1 \
\cb3         ]);\cb1 \
\cb3       \}\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (e) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error loading data:"\cf0 \strokec4 , e);\cb1 \
\cb3       setError(\cf6 \strokec6 "Error loading page data"\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleChange = (field, value) => \{\cb1 \
\cb3     setFormData(prev => (\{ ...prev, [field]: value \}));\cb1 \
\cb3     \cf8 \strokec8 // Clear error when user starts typing\cf0 \cb1 \strokec4 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (error) setError(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleSubmit = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\cb1 \
\cb3     e.preventDefault();\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!user) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     setIsSubmitting(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     setError(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3     \cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .create(\{\cb1 \
\cb3         ...formData,\cb1 \
\cb3         applicant_email: user.email,\cb1 \
\cb3         initial_budget_request: \cf5 \strokec5 Number\cf0 \strokec4 (formData.initial_budget_request) || \cf7 \strokec7 0\cf0 \strokec4 ,\cb1 \
\cb3         expected_members: \cf5 \strokec5 Number\cf0 \strokec4 (formData.expected_members) || \cf7 \strokec7 0\cf0 \strokec4 ,\cb1 \
\cb3         status: \cf6 \strokec6 "pending_advisor"\cf0 \cb1 \strokec4 \
\cb3       \});\cb1 \
\cb3       \cb1 \
\cb3       setSuccess(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3       setTimeout(() => navigate(createPageUrl(\cf6 \strokec6 'MyApplications'\cf0 \strokec4 )), \cf7 \strokec7 2000\cf0 \strokec4 );\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (err) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Application submission error:"\cf0 \strokec4 , err);\cb1 \
\cb3       setError(\cf6 \strokec6 "Failed to submit application. Please check your inputs and try again."\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3     \cb1 \
\cb3     setIsSubmitting(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (success) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <div className=\cf6 \strokec6 "flex items-center justify-center min-h-screen gradient-bg"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "w-full max-w-md text-center p-8 club-card border-0 shadow-xl"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CheckCircle\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16 mx-auto text-green-500 mb-4"\cf0 \strokec4  />\cb1 \
\cb3           <h2 className=\cf6 \strokec6 "text-2xl font-bold mb-2 text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Application\cf0 \strokec4  \cf5 \strokec5 Submitted\cf0 \strokec4 !</h2>\cb1 \
\cb3           <p className=\cf6 \strokec6 "text-gray-600 mb-4"\cf0 \strokec4 >\cf5 \strokec5 Your\cf0 \strokec4  club application has been sent \cf2 \strokec2 for\cf0 \strokec4  review. \cf5 \strokec5 You\cf0 \strokec4  will be notified \cf2 \strokec2 of\cf0 \strokec4  the status via email.</p>\cb1 \
\cb3           <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 Redirecting\cf0 \strokec4  to track your applications...</p>\cb1 \
\cb3         </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-3xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-xl"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center gap-4"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "p-3 bg-purple-100 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Rocket\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-purple-600"\cf0 \strokec4  />\cb1 \
\cb3               </div>\cb1 \
\cb3               <div>\cb1 \
\cb3                 <\cf5 \strokec5 CardTitle\cf0 \strokec4  className=\cf6 \strokec6 "text-2xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Propose\cf0 \strokec4  a \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Fill\cf0 \strokec4  out the form below to start the application process.</p>\cb1 \
\cb3               </div>\cb1 \
\cb3             </div>\cb1 \
\cb3           </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3             <form onSubmit=\{handleSubmit\} className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "club_name"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Name\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                   id=\cf6 \strokec6 "club_name"\cf0 \strokec4  \cb1 \
\cb3                   placeholder=\cf6 \strokec6 "e.g., Quantum Computing Club"\cf0 \strokec4  \cb1 \
\cb3                   required \cb1 \
\cb3                   value=\{formData.club_name\}\cb1 \
\cb3                   onChange=\{(e) => handleChange(\cf6 \strokec6 'club_name'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                   className=\cf6 \strokec6 "bg-white/70"\cf0 \cb1 \strokec4 \
\cb3                 />\cb1 \
\cb3               </div>\cb1 \
\cb3               \cb1 \
\cb3               <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "description"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Description\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Textarea\cf0 \strokec4  \cb1 \
\cb3                   id=\cf6 \strokec6 "description"\cf0 \strokec4  \cb1 \
\cb3                   placeholder=\cf6 \strokec6 "What is the mission and purpose of your club?"\cf0 \strokec4  \cb1 \
\cb3                   required \cb1 \
\cb3                   value=\{formData.description\}\cb1 \
\cb3                   onChange=\{(e) => handleChange(\cf6 \strokec6 'description'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                   className=\cf6 \strokec6 "bg-white/70 h-24"\cf0 \cb1 \strokec4 \
\cb3                 />\cb1 \
\cb3               </div>\cb1 \
\
\cb3               <div className=\cf6 \strokec6 "grid md:grid-cols-2 gap-6"\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "category"\cf0 \strokec4 >\cf5 \strokec5 Category\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Select\cf0 \strokec4  \cb1 \
\cb3                     required \cb1 \
\cb3                     value=\{formData.category\}\cb1 \
\cb3                     onValueChange=\{(value) => handleChange(\cf6 \strokec6 'category'\cf0 \strokec4 , value)\}\cb1 \
\cb3                   >\cb1 \
\cb3                     <\cf5 \strokec5 SelectTrigger\cf0 \strokec4  className=\cf6 \strokec6 "bg-white/70"\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select a category"\cf0 \strokec4  />\cb1 \
\cb3                     </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "academic"\cf0 \strokec4 >\cf5 \strokec5 Academic\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "sports"\cf0 \strokec4 >\cf5 \strokec5 Sports\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "arts"\cf0 \strokec4 >\cf5 \strokec5 Arts\cf0 \strokec4  & \cf5 \strokec5 Culture\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "community_service"\cf0 \strokec4 >\cf5 \strokec5 Community\cf0 \strokec4  \cf5 \strokec5 Service\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "professional"\cf0 \strokec4 >\cf5 \strokec5 Professional\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "cultural"\cf0 \strokec4 >\cf5 \strokec5 Cultural\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "hobby"\cf0 \strokec4 >\cf5 \strokec5 Hobby\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "technology"\cf0 \strokec4 >\cf5 \strokec5 Technology\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                     </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3                   </\cf5 \strokec5 Select\cf0 \strokec4 >\cb1 \
\cb3                 </div>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "proposed_advisor_email"\cf0 \strokec4 >\cf5 \strokec5 Proposed\cf0 \strokec4  \cf5 \strokec5 Faculty\cf0 \strokec4  \cf5 \strokec5 Advisor\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Select\cf0 \strokec4  \cb1 \
\cb3                     required \cb1 \
\cb3                     value=\{formData.proposed_advisor_email\}\cb1 \
\cb3                     onValueChange=\{(value) => handleChange(\cf6 \strokec6 'proposed_advisor_email'\cf0 \strokec4 , value)\}\cb1 \
\cb3                   >\cb1 \
\cb3                     <\cf5 \strokec5 SelectTrigger\cf0 \strokec4  className=\cf6 \strokec6 "bg-white/70"\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select an advisor"\cf0 \strokec4  />\cb1 \
\cb3                     </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3                       \{teachers.map(teacher => (\cb1 \
\cb3                         <\cf5 \strokec5 SelectItem\cf0 \strokec4  key=\{teacher.email\} value=\{teacher.email\}>\cb1 \
\cb3                           \{teacher.full_name || teacher.email\}\cb1 \
\cb3                         </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\cb1 \
\cb3                       ))\}\cb1 \
\cb3                     </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\cb1 \
\cb3                   </\cf5 \strokec5 Select\cf0 \strokec4 >\cb1 \
\cb3                 </div>\cb1 \
\cb3               </div>\cb1 \
\
\cb3               <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "goals"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Goals\cf0 \strokec4  & \cf5 \strokec5 Objectives\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Textarea\cf0 \strokec4  \cb1 \
\cb3                   id=\cf6 \strokec6 "goals"\cf0 \strokec4  \cb1 \
\cb3                   placeholder=\cf6 \strokec6 "List 2-3 main goals for the club's first year."\cf0 \strokec4  \cb1 \
\cb3                   required \cb1 \
\cb3                   value=\{formData.goals\}\cb1 \
\cb3                   onChange=\{(e) => handleChange(\cf6 \strokec6 'goals'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                   className=\cf6 \strokec6 "bg-white/70 h-20"\cf0 \cb1 \strokec4 \
\cb3                 />\cb1 \
\cb3               </div>\cb1 \
\
\cb3               <div className=\cf6 \strokec6 "grid md:grid-cols-2 gap-6"\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "meeting_schedule"\cf0 \strokec4 >\cf5 \strokec5 Proposed\cf0 \strokec4  \cf5 \strokec5 Meeting\cf0 \strokec4  \cf5 \strokec5 Schedule\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                     id=\cf6 \strokec6 "meeting_schedule"\cf0 \strokec4  \cb1 \
\cb3                     placeholder=\cf6 \strokec6 "e.g., Every other Tuesday at 5pm"\cf0 \strokec4  \cb1 \
\cb3                     value=\{formData.meeting_schedule\}\cb1 \
\cb3                     onChange=\{(e) => handleChange(\cf6 \strokec6 'meeting_schedule'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                     className=\cf6 \strokec6 "bg-white/70"\cf0 \cb1 \strokec4 \
\cb3                   />\cb1 \
\cb3                 </div>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "meeting_location"\cf0 \strokec4 >\cf5 \strokec5 Proposed\cf0 \strokec4  \cf5 \strokec5 Meeting\cf0 \strokec4  \cf5 \strokec5 Location\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                     id=\cf6 \strokec6 "meeting_location"\cf0 \strokec4  \cb1 \
\cb3                     placeholder=\cf6 \strokec6 "e.g., Library Study Room 4"\cf0 \strokec4  \cb1 \
\cb3                     value=\{formData.meeting_location\}\cb1 \
\cb3                     onChange=\{(e) => handleChange(\cf6 \strokec6 'meeting_location'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                     className=\cf6 \strokec6 "bg-white/70"\cf0 \cb1 \strokec4 \
\cb3                   />\cb1 \
\cb3                 </div>\cb1 \
\cb3               </div>\cb1 \
\cb3               \cb1 \
\cb3               <div className=\cf6 \strokec6 "grid md:grid-cols-2 gap-6"\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "initial_budget_request"\cf0 \strokec4 >\cf5 \strokec5 Initial\cf0 \strokec4  \cf5 \strokec5 Budget\cf0 \strokec4  \cf5 \strokec5 Request\cf0 \strokec4  ($)</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                     id=\cf6 \strokec6 "initial_budget_request"\cf0 \strokec4  \cb1 \
\cb3                     type=\cf6 \strokec6 "number"\cf0 \strokec4  \cb1 \
\cb3                     min=\cf6 \strokec6 "0"\cf0 \strokec4  \cb1 \
\cb3                     placeholder=\cf6 \strokec6 "e.g., 250"\cf0 \strokec4  \cb1 \
\cb3                     value=\{formData.initial_budget_request\}\cb1 \
\cb3                     onChange=\{(e) => handleChange(\cf6 \strokec6 'initial_budget_request'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                     className=\cf6 \strokec6 "bg-white/70"\cf0 \cb1 \strokec4 \
\cb3                   />\cb1 \
\cb3                 </div>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "expected_members"\cf0 \strokec4 >\cf5 \strokec5 Expected\cf0 \strokec4  \cf5 \strokec5 Number\cf0 \strokec4  \cf2 \strokec2 of\cf0 \strokec4  \cf5 \strokec5 Members\cf0 \strokec4  *</\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Input\cf0 \strokec4  \cb1 \
\cb3                     id=\cf6 \strokec6 "expected_members"\cf0 \strokec4  \cb1 \
\cb3                     type=\cf6 \strokec6 "number"\cf0 \strokec4  \cb1 \
\cb3                     min=\cf6 \strokec6 "5"\cf0 \strokec4  \cb1 \
\cb3  \cb1 \
}