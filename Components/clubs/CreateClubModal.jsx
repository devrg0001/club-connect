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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/input"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Label\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/label"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Textarea\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/textarea"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/select"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf5 \strokec5 Dialog\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 DialogContent\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 DialogHeader\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 DialogTitle\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 DialogFooter\cf0 \strokec4 ,\cb1 \
\cb3 \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/dialog"\cf0 \strokec4 ;\cb1 \
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 X\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 CreateClubModal\cf0 \strokec4 (\{ onClose, onSuccess \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [formData, setFormData] = useState(\{\cb1 \
\cb3     name: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     description: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     category: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     meeting_schedule: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     meeting_location: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     contact_email: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     max_members: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     requirements: \cf6 \strokec6 ""\cf0 \strokec4 ,\cb1 \
\cb3     goals: \cf6 \strokec6 ""\cf0 \cb1 \strokec4 \
\cb3   \});\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isSubmitting, setIsSubmitting] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleSubmit = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\cb1 \
\cb3     e.preventDefault();\cb1 \
\cb3     setIsSubmitting(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .create(\{\cb1 \
\cb3         ...formData,\cb1 \
\cb3         status: \cf6 \strokec6 'active'\cf0 \strokec4 ,\cb1 \
\cb3         max_members: parseInt(formData.max_members) || \cf2 \strokec2 null\cf0 \cb1 \strokec4 \
\cb3       \});\cb1 \
\
\cb3       onSuccess();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error creating club:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsSubmitting(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleChange = (field, value) => \{\cb1 \
\cb3     setFormData(prev => (\{\cb1 \
\cb3       ...prev,\cb1 \
\cb3       [field]: value\cb1 \
\cb3     \}));\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Dialog\cf0 \strokec4  open=\{\cf2 \strokec2 true\cf0 \strokec4 \} onOpenChange=\{onClose\}>\cb1 \
\cb3       <\cf5 \strokec5 DialogContent\cf0 \strokec4  className=\cf6 \strokec6 "max-w-2xl"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\cf5 \strokec5 Create\cf0 \strokec4  \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 </\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\cb1 \
\cb3         \cb1 \
\cb3         <form onSubmit=\{handleSubmit\} className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "name"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Name\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 id=\cf6 \strokec6 "name"\cf0 \cb1 \strokec4 \
\cb3                 value=\{formData.name\}\cb1 \
\cb3                 onChange=\{(e) => handleChange(\cf6 \strokec6 'name'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "Enter club name"\cf0 \cb1 \strokec4 \
\cb3                 required\cb1 \
\cb3               />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "category"\cf0 \strokec4 >\cf5 \strokec5 Category\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Select\cf0 \strokec4  value=\{formData.category\} onValueChange=\{(value) => handleChange(\cf6 \strokec6 'category'\cf0 \strokec4 , value)\}>\cb1 \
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
\cb3           </div>\cb1 \
\
\cb3           <div>\cb1 \
\cb3             <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "description"\cf0 \strokec4 >\cf5 \strokec5 Description\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Textarea\cf0 \cb1 \strokec4 \
\cb3               id=\cf6 \strokec6 "description"\cf0 \cb1 \strokec4 \
\cb3               value=\{formData.description\}\cb1 \
\cb3               onChange=\{(e) => handleChange(\cf6 \strokec6 'description'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3               placeholder=\cf6 \strokec6 "Describe your club"\cf0 \cb1 \strokec4 \
\cb3               rows=\{\cf7 \strokec7 3\cf0 \strokec4 \}\cb1 \
\cb3               required\cb1 \
\cb3             />\cb1 \
\cb3           </div>\cb1 \
\
\cb3           <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "meeting_schedule"\cf0 \strokec4 >\cf5 \strokec5 Meeting\cf0 \strokec4  \cf5 \strokec5 Schedule\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 id=\cf6 \strokec6 "meeting_schedule"\cf0 \cb1 \strokec4 \
\cb3                 value=\{formData.meeting_schedule\}\cb1 \
\cb3                 onChange=\{(e) => handleChange(\cf6 \strokec6 'meeting_schedule'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "e.g., Every Tuesday 6 PM"\cf0 \cb1 \strokec4 \
\cb3               />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "meeting_location"\cf0 \strokec4 >\cf5 \strokec5 Meeting\cf0 \strokec4  \cf5 \strokec5 Location\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 id=\cf6 \strokec6 "meeting_location"\cf0 \cb1 \strokec4 \
\cb3                 value=\{formData.meeting_location\}\cb1 \
\cb3                 onChange=\{(e) => handleChange(\cf6 \strokec6 'meeting_location'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "e.g., Room 101, Student Center"\cf0 \cb1 \strokec4 \
\cb3               />\cb1 \
\cb3             </div>\cb1 \
\cb3           </div>\cb1 \
\
\cb3           <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "contact_email"\cf0 \strokec4 >\cf5 \strokec5 Contact\cf0 \strokec4  \cf5 \strokec5 Email\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 id=\cf6 \strokec6 "contact_email"\cf0 \cb1 \strokec4 \
\cb3                 type=\cf6 \strokec6 "email"\cf0 \cb1 \strokec4 \
\cb3                 value=\{formData.contact_email\}\cb1 \
\cb3                 onChange=\{(e) => handleChange(\cf6 \strokec6 'contact_email'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "club@university.edu"\cf0 \cb1 \strokec4 \
\cb3               />\cb1 \
\cb3             </div>\cb1 \
\cb3             <div>\cb1 \
\cb3               <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "max_members"\cf0 \strokec4 >\cf5 \strokec5 Max\cf0 \strokec4  \cf5 \strokec5 Members\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 id=\cf6 \strokec6 "max_members"\cf0 \cb1 \strokec4 \
\cb3                 type=\cf6 \strokec6 "number"\cf0 \cb1 \strokec4 \
\cb3                 value=\{formData.max_members\}\cb1 \
\cb3                 onChange=\{(e) => handleChange(\cf6 \strokec6 'max_members'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "50"\cf0 \cb1 \strokec4 \
\cb3               />\cb1 \
\cb3             </div>\cb1 \
\cb3           </div>\cb1 \
\
\cb3           <div>\cb1 \
\cb3             <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "requirements"\cf0 \strokec4 >\cf5 \strokec5 Membership\cf0 \strokec4  \cf5 \strokec5 Requirements\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Textarea\cf0 \cb1 \strokec4 \
\cb3               id=\cf6 \strokec6 "requirements"\cf0 \cb1 \strokec4 \
\cb3               value=\{formData.requirements\}\cb1 \
\cb3               onChange=\{(e) => handleChange(\cf6 \strokec6 'requirements'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3               placeholder=\cf6 \strokec6 "Any specific requirements for joining"\cf0 \cb1 \strokec4 \
\cb3               rows=\{\cf7 \strokec7 2\cf0 \strokec4 \}\cb1 \
\cb3             />\cb1 \
\cb3           </div>\cb1 \
\
\cb3           <div>\cb1 \
\cb3             <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "goals"\cf0 \strokec4 >\cf5 \strokec5 Goals\cf0 \strokec4  & \cf5 \strokec5 Objectives\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Textarea\cf0 \cb1 \strokec4 \
\cb3               id=\cf6 \strokec6 "goals"\cf0 \cb1 \strokec4 \
\cb3               value=\{formData.goals\}\cb1 \
\cb3               onChange=\{(e) => handleChange(\cf6 \strokec6 'goals'\cf0 \strokec4 , e.target.value)\}\cb1 \
\cb3               placeholder=\cf6 \strokec6 "What does your club aim to achieve?"\cf0 \cb1 \strokec4 \
\cb3               rows=\{\cf7 \strokec7 3\cf0 \strokec4 \}\cb1 \
\cb3             />\cb1 \
\cb3           </div>\cb1 \
\
\cb3           <\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \strokec4  type=\cf6 \strokec6 "button"\cf0 \strokec4  variant=\cf6 \strokec6 "outline"\cf0 \strokec4  onClick=\{onClose\}>\cb1 \
\cb3               \cf5 \strokec5 Cancel\cf0 \cb1 \strokec4 \
\cb3             </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Button\cf0 \strokec4  \cb1 \
\cb3               type=\cf6 \strokec6 "submit"\cf0 \strokec4  \cb1 \
\cb3               disabled=\{isSubmitting\}\cb1 \
\cb3               className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"\cf0 \cb1 \strokec4 \
\cb3             >\cb1 \
\cb3               \{isSubmitting ? \cf6 \strokec6 "Creating..."\cf0 \strokec4  : \cf6 \strokec6 "Create Club"\cf0 \strokec4 \}\cb1 \
\cb3             </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3           </\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\cb1 \
\cb3         </form>\cb1 \
\cb3       </\cf5 \strokec5 DialogContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Dialog\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}