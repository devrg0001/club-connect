{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red15\green112\blue1;\red19\green118\blue70;\red107\green0\blue1;
}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c0\c50196\c0;\cssrgb\c3529\c52549\c34510;\cssrgb\c50196\c0\c0;
}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/badge'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Accordion\cf0 \strokec4 , \cf5 \strokec5 AccordionContent\cf0 \strokec4 , \cf5 \strokec5 AccordionItem\cf0 \strokec4 , \cf5 \strokec5 AccordionTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/accordion'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4 , \cf5 \strokec5 Calendar\cf0 \strokec4 , \cf5 \strokec5 Check\cf0 \strokec4 , \cf5 \strokec5 X\cf0 \strokec4 , \cf5 \strokec5 Shield\cf0 \strokec4 , \cf5 \strokec5 Send\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ formatDistanceToNow \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'date-fns'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4 , \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/all'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ApplicationList\cf0 \strokec4 (\{ applications, userRole, onAction, isLoading \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [processingId, setProcessingId] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleAdvisorApproval = \cf2 \strokec2 async\cf0 \strokec4  (app, approved) => \{\cb1 \
\cb3     setProcessingId(app.id);\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (approved) \{\cb1 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .update(app.id, \{ status: \cf6 \strokec6 'pending_admin'\cf0 \strokec4  \});\cb1 \
\cb3       \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .update(app.id, \{ status: \cf6 \strokec6 'rejected'\cf0 \strokec4  \});\cb1 \
\cb3       \}\cb1 \
\cb3       onAction();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4 (e) \{ console.error(e) \}\cb1 \
\cb3     setProcessingId(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \}\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleAdminApproval = \cf2 \strokec2 async\cf0 \strokec4  (app, approved) => \{\cb1 \
\cb3     setProcessingId(app.id);\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (approved) \{\cb1 \
\cb3         \cf7 \strokec7 // Create the club\cf0 \cb1 \strokec4 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .create(\{\cb1 \
\cb3           name: app.club_name,\cb1 \
\cb3           description: app.description,\cb1 \
\cb3           category: app.category,\cb1 \
\cb3           president_email: app.applicant_email,\cb1 \
\cb3           advisor_email: app.proposed_advisor_email,\cb1 \
\cb3           advisor_status: \cf6 \strokec6 'approved'\cf0 \strokec4 ,\cb1 \
\cb3           meeting_schedule: app.meeting_schedule,\cb1 \
\cb3           meeting_location: app.meeting_location,\cb1 \
\cb3           goals: app.goals,\cb1 \
\cb3           current_budget: app.initial_budget_request,\cb1 \
\cb3           status: \cf6 \strokec6 'active'\cf0 \cb1 \strokec4 \
\cb3         \});\cb1 \
\cb3         \cf7 \strokec7 // Update application status\cf0 \cb1 \strokec4 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .update(app.id, \{ status: \cf6 \strokec6 'approved'\cf0 \strokec4  \});\cb1 \
\cb3       \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3         \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .update(app.id, \{ status: \cf6 \strokec6 'rejected'\cf0 \strokec4  \});\cb1 \
\cb3       \}\cb1 \
\cb3       onAction();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4 (e) \{ console.error(e) \}\cb1 \
\cb3     setProcessingId(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  getStatusBadge = (status) => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (status === \cf6 \strokec6 'pending_advisor'\cf0 \strokec4 ) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Badge\cf0 \strokec4  variant=\cf6 \strokec6 "secondary"\cf0 \strokec4  className=\cf6 \strokec6 "bg-yellow-100 text-yellow-800"\cf0 \strokec4 ><\cf5 \strokec5 Shield\cf0 \strokec4  className=\cf6 \strokec6 "w-3 h-3 mr-1"\cf0 \strokec4  />\cf5 \strokec5 Advisor\cf0 \strokec4  \cf5 \strokec5 Review\cf0 \strokec4 </\cf5 \strokec5 Badge\cf0 \strokec4 >;\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (status === \cf6 \strokec6 'pending_admin'\cf0 \strokec4 ) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Badge\cf0 \strokec4  variant=\cf6 \strokec6 "secondary"\cf0 \strokec4  className=\cf6 \strokec6 "bg-blue-100 text-blue-800"\cf0 \strokec4 ><\cf5 \strokec5 Send\cf0 \strokec4  className=\cf6 \strokec6 "w-3 h-3 mr-1"\cf0 \strokec4  />\cf5 \strokec5 Admin\cf0 \strokec4  \cf5 \strokec5 Review\cf0 \strokec4 </\cf5 \strokec5 Badge\cf0 \strokec4 >;\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Badge\cf0 \strokec4 >\{status\}</\cf5 \strokec5 Badge\cf0 \strokec4 >\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4"\cf0 \strokec4 ><\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6 text-center text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 Loading\cf0 \strokec4  applications...</\cf5 \strokec5 CardContent\cf0 \strokec4 ></\cf5 \strokec5 Card\cf0 \strokec4 >;\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (applications.length === \cf8 \strokec8 0\cf0 \strokec4 ) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4"\cf0 \strokec4 ><\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6 text-center text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  pending applications found.</\cf5 \strokec5 CardContent\cf0 \strokec4 ></\cf5 \strokec5 Card\cf0 \strokec4 >;\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4 club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Accordion\cf0 \strokec4  type=\cf6 \strokec6 "single"\cf0 \strokec4  collapsible className=\cf6 \strokec6 "w-full"\cf0 \strokec4 >\cb1 \
\cb3           \{applications.map(app => (\cb1 \
\cb3             <\cf5 \strokec5 AccordionItem\cf0 \strokec4  value=\{app.id\} key=\{app.id\}>\cb1 \
\cb3               <\cf5 \strokec5 AccordionTrigger\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex justify-between items-center w-full pr-4"\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "text-left"\cf0 \strokec4 >\cb1 \
\cb3                     <p className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >\{app.club_name\}</p>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\{app.category.replace(\cf9 \strokec9 /_/\cf2 \strokec2 g\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}</p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                   \{getStatusBadge(app.status)\}\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 AccordionTrigger\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 AccordionContent\cf0 \strokec4  className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-sm"\cf0 \strokec4 >\{app.description\}</p>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "grid grid-cols-2 gap-4 text-sm"\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 ><\cf5 \strokec5 User\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-gray-500"\cf0 \strokec4  /><span>\cf5 \strokec5 Applicant\cf0 \strokec4 : \{app.applicant_email\}</span></div>\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 ><\cf5 \strokec5 User\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-gray-500"\cf0 \strokec4  /><span>\cf5 \strokec5 Advisor\cf0 \strokec4 : \{app.proposed_advisor_email\}</span></div>\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex items-center gap-2 col-span-2"\cf0 \strokec4 ><\cf5 \strokec5 Calendar\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-gray-500"\cf0 \strokec4  /><span>\cf5 \strokec5 Submitted\cf0 \strokec4 : \{formatDistanceToNow(\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (app.created_date), \{ addSuffix: \cf2 \strokec2 true\cf0 \strokec4  \})\}</span></div>\cb1 \
\cb3                 </div>\cb1 \
\cb3                 \{userRole === \cf6 \strokec6 'teacher'\cf0 \strokec4  && app.status === \cf6 \strokec6 'pending_advisor'\cf0 \strokec4  && (\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex justify-end gap-2 pt-2"\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "outline"\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleAdvisorApproval(app, \cf2 \strokec2 false\cf0 \strokec4 )\} disabled=\{processingId === app.id\}>\cf5 \strokec5 Reject\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleAdvisorApproval(app, \cf2 \strokec2 true\cf0 \strokec4 )\} disabled=\{processingId === app.id\} className=\cf6 \strokec6 "bg-green-600 hover:bg-green-700"\cf0 \strokec4 ><\cf5 \strokec5 Check\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4  />\cf5 \strokec5 Approve\cf0 \strokec4  & \cf5 \strokec5 Forward\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                   </div>\cb1 \
\cb3                 )\}\cb1 \
\cb3                 \{userRole === \cf6 \strokec6 'admin'\cf0 \strokec4  && app.status === \cf6 \strokec6 'pending_admin'\cf0 \strokec4  && (\cb1 \
\cb3                   <div className=\cf6 \strokec6 "flex justify-end gap-2 pt-2"\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "destructive"\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleAdminApproval(app, \cf2 \strokec2 false\cf0 \strokec4 )\} disabled=\{processingId === app.id\}><\cf5 \strokec5 X\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4 />\cf5 \strokec5 Reject\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Button\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleAdminApproval(app, \cf2 \strokec2 true\cf0 \strokec4 )\} disabled=\{processingId === app.id\} className=\cf6 \strokec6 "bg-green-600 hover:bg-green-700"\cf0 \strokec4 ><\cf5 \strokec5 Check\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4 />\cf5 \strokec5 Final\cf0 \strokec4  \cf5 \strokec5 Approve\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                   </div>\cb1 \
\cb3                 )\}\cb1 \
\cb3                  \{userRole === \cf6 \strokec6 'admin'\cf0 \strokec4  && app.status === \cf6 \strokec6 'pending_advisor'\cf0 \strokec4  && (\cb1 \
\cb3                   <p className=\cf6 \strokec6 "text-sm text-center text-yellow-600 p-2 bg-yellow-50 rounded-md"\cf0 \strokec4 >\cf5 \strokec5 Awaiting\cf0 \strokec4  advisor approval before admin review.</p>\cb1 \
\cb3                 )\}\cb1 \
\cb3               </\cf5 \strokec5 AccordionContent\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 AccordionItem\cf0 \strokec4 >\cb1 \
\cb3           ))\}\cb1 \
\cb3         </\cf5 \strokec5 Accordion\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}