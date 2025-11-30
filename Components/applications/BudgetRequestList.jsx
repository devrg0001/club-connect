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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Accordion\cf0 \strokec4 , \cf5 \strokec5 AccordionContent\cf0 \strokec4 , \cf5 \strokec5 AccordionItem\cf0 \strokec4 , \cf5 \strokec5 AccordionTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/accordion'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Check\cf0 \strokec4 , \cf5 \strokec5 X\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ format \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'date-fns'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 BudgetRequest\cf0 \strokec4 , \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/all'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 BudgetRequestList\cf0 \strokec4 (\{ requests, onAction, isLoading \}) \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [processingId, setProcessingId] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [clubs, setClubs] = useState(\{\});\cb1 \
\
\cb3   \cf5 \strokec5 React\cf0 \strokec4 .useEffect(() => \{\cb1 \
\cb3     \cf2 \strokec2 async\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  fetchClubs() \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  clubIds = [...\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Set\cf0 \strokec4 (requests.map(r => r.club_id))];\cb1 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4 (clubIds.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  clubData = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .list();\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  clubMap = clubData.reduce((acc, club) => \{\cb1 \
\cb3           acc[club.id] = club;\cb1 \
\cb3           \cf2 \strokec2 return\cf0 \strokec4  acc;\cb1 \
\cb3         \}, \{\});\cb1 \
\cb3         setClubs(clubMap);\cb1 \
\cb3       \}\cb1 \
\cb3     \}\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (requests.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3       fetchClubs();\cb1 \
\cb3     \}\cb1 \
\cb3   \}, [requests]);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleApproval = \cf2 \strokec2 async\cf0 \strokec4  (req, approved) => \{\cb1 \
\cb3     setProcessingId(req.id);\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  status = approved ? \cf6 \strokec6 'approved'\cf0 \strokec4  : \cf6 \strokec6 'rejected'\cf0 \strokec4 ;\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 BudgetRequest\cf0 \strokec4 .update(req.id, \{ status, approved_amount: approved ? req.requested_amount : \cf7 \strokec7 0\cf0 \strokec4  \});\cb1 \
\
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (approved) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  club = clubs[req.club_id];\cb1 \
\cb3         \cf2 \strokec2 if\cf0 \strokec4  (club) \{\cb1 \
\cb3           \cf2 \strokec2 const\cf0 \strokec4  newBudget = (club.current_budget || \cf7 \strokec7 0\cf0 \strokec4 ) + req.requested_amount;\cb1 \
\cb3           \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .update(club.id, \{ current_budget: newBudget \});\cb1 \
\cb3         \}\cb1 \
\cb3       \}\cb1 \
\cb3       onAction();\cb1 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4 (e) \{ console.error(e); \}\cb1 \
\cb3     setProcessingId(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4"\cf0 \strokec4 ><\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6 text-center text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 Loading\cf0 \strokec4  budget requests...</\cf5 \strokec5 CardContent\cf0 \strokec4 ></\cf5 \strokec5 Card\cf0 \strokec4 >;\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (requests.length === \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4"\cf0 \strokec4 ><\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6 text-center text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  pending budget requests.</\cf5 \strokec5 CardContent\cf0 \strokec4 ></\cf5 \strokec5 Card\cf0 \strokec4 >;\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "mt-4 club-card border-0 shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3       <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Accordion\cf0 \strokec4  type=\cf6 \strokec6 "single"\cf0 \strokec4  collapsible className=\cf6 \strokec6 "w-full"\cf0 \strokec4 >\cb1 \
\cb3           \{requests.map(req => (\cb1 \
\cb3             <\cf5 \strokec5 AccordionItem\cf0 \strokec4  value=\{req.id\} key=\{req.id\}>\cb1 \
\cb3               <\cf5 \strokec5 AccordionTrigger\cf0 \strokec4 >\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex justify-between items-center w-full pr-4"\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "text-left"\cf0 \strokec4 >\cb1 \
\cb3                     <p className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >$\{req.requested_amount\} \cf2 \strokec2 for\cf0 \strokec4  \{clubs[req.club_id]?.name || \cf6 \strokec6 '...'\cf0 \strokec4 \}</p>\cb1 \
\cb3                     <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\{req.purpose\}</p>\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 AccordionTrigger\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 AccordionContent\cf0 \strokec4  className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-sm"\cf0 \strokec4 ><strong>\cf5 \strokec5 Breakdown\cf0 \strokec4 :</strong> \{req.detailed_breakdown\}</p>\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex justify-end gap-2 pt-2"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "destructive"\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleApproval(req, \cf2 \strokec2 false\cf0 \strokec4 )\} disabled=\{processingId === req.id\}><\cf5 \strokec5 X\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4 />\cf5 \strokec5 Reject\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Button\cf0 \strokec4  size=\cf6 \strokec6 "sm"\cf0 \strokec4  onClick=\{() => handleApproval(req, \cf2 \strokec2 true\cf0 \strokec4 )\} disabled=\{processingId === req.id\} className=\cf6 \strokec6 "bg-green-600 hover:bg-green-700"\cf0 \strokec4 ><\cf5 \strokec5 Check\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4 />\cf5 \strokec5 Approve\cf0 \strokec4 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3                 </div>\cb1 \
\cb3               </\cf5 \strokec5 AccordionContent\cf0 \strokec4 >\cb1 \
\cb3             </\cf5 \strokec5 AccordionItem\cf0 \strokec4 >\cb1 \
\cb3           ))\}\cb1 \
\cb3         </\cf5 \strokec5 Accordion\cf0 \strokec4 >\cb1 \
\cb3       </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3     </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}