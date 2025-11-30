{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubApplication"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 BudgetRequest\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/BudgetRequest"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Tabs\cf0 \strokec4 , \cf5 \strokec5 TabsContent\cf0 \strokec4 , \cf5 \strokec5 TabsList\cf0 \strokec4 , \cf5 \strokec5 TabsTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/tabs"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 FileText\cf0 \strokec4 , \cf5 \strokec5 DollarSign\cf0 \strokec4 , \cf5 \strokec5 UserCheck\cf0 \strokec4 , \cf5 \strokec5 ShieldCheck\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ApplicationList\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/applications/ApplicationList"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 BudgetRequestList\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/applications/BudgetRequestList"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [clubApps, setClubApps] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [budgetReqs, setBudgetReqs] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadApplications();\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadApplications = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       setUser(currentUser);\cb1 \
\
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  allClubApps = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .list();\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  allBudgetReqs = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 BudgetRequest\cf0 \strokec4 .list();\cb1 \
\cb3         setClubApps(allClubApps.filter(app => app.status === \cf6 \strokec6 'pending_admin'\cf0 \strokec4  || app.status === \cf6 \strokec6 'pending_advisor'\cf0 \strokec4 ));\cb1 \
\cb3         setBudgetReqs(allBudgetReqs.filter(req => req.status === \cf6 \strokec6 'pending'\cf0 \strokec4 ));\cb1 \
\cb3       \} \cf2 \strokec2 else\cf0 \strokec4  \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  teacherClubApps = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{\cb1 \
\cb3           proposed_advisor_email: currentUser.email,\cb1 \
\cb3           status: \cf6 \strokec6 'pending_advisor'\cf0 \cb1 \strokec4 \
\cb3         \});\cb1 \
\cb3         setClubApps(teacherClubApps);\cb1 \
\cb3       \}\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error loading applications:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  onAction = () => \{\cb1 \
\cb3       \cf7 \strokec7 // Re-fetch data after an action is taken\cf0 \cb1 \strokec4 \
\cb3       loadApplications();\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getIcon = () => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 ShieldCheck\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-purple-600"\cf0 \strokec4  />;\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (user?.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 UserCheck\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-blue-600"\cf0 \strokec4  />;\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 FileText\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-gray-600"\cf0 \strokec4  />;\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-5xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex items-center gap-4 mb-8"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "p-3 bg-white/70 rounded-lg"\cf0 \strokec4 >\{getIcon()\}</div>\cb1 \
\cb3           <div>\cb1 \
\cb3             <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Review\cf0 \strokec4  \cf5 \strokec5 Center\cf0 \strokec4 </h1>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Manage\cf0 \strokec4  all incoming club and budget requests.</p>\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         <\cf5 \strokec5 Tabs\cf0 \strokec4  defaultValue=\cf6 \strokec6 "club_applications"\cf0 \strokec4  className=\cf6 \strokec6 "w-full"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 TabsList\cf0 \strokec4  className=\cf6 \strokec6 "grid w-full grid-cols-2 bg-white/70"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "club_applications"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 FileText\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3               \cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \cb1 \strokec4 \
\cb3             </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\cb1 \
\cb3             \{user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  && (\cb1 \
\cb3               <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "budget_requests"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 DollarSign\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3                 \cf5 \strokec5 Budget\cf0 \strokec4  \cf5 \strokec5 Requests\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\cb1 \
\cb3             )\}\cb1 \
\cb3           </\cf5 \strokec5 TabsList\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "club_applications"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 ApplicationList\cf0 \strokec4  applications=\{clubApps\} userRole=\{user?.role\} onAction=\{onAction\} isLoading=\{isLoading\} />\cb1 \
\cb3           </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "budget_requests"\cf0 \strokec4 >\cb1 \
\cb3              \{user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  && <\cf5 \strokec5 BudgetRequestList\cf0 \strokec4  requests=\{budgetReqs\} onAction=\{onAction\} isLoading=\{isLoading\} />\}\cb1 \
\cb3           </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\cb1 \
\cb3         </\cf5 \strokec5 Tabs\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}