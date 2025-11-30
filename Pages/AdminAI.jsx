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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect, useRef \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Bot\cf0 \strokec4 , \cf5 \strokec5 User\cf0 \strokec4  as \cf5 \strokec5 UserIcon\cf0 \strokec4 , \cf5 \strokec5 Send\cf0 \strokec4 , \cf5 \strokec5 Loader2\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/card'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/input'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/button'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Avatar\cf0 \strokec4 , \cf5 \strokec5 AvatarFallback\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/components/ui/avatar'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ReactMarkdown\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react-markdown'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 InvokeLLM\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/integrations/Core'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Club'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Announcement\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Announcement'\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Event\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Event'\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 AdminAI\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [messages, setMessages] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [input, setInput] = useState(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  messagesEndRef = useRef(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     setMessages([\cb1 \
\cb3       \{ sender: \cf6 \strokec6 'ai'\cf0 \strokec4 , text: \cf6 \strokec6 "Hello! I'm your AI assistant for ClubHub. I can help you manage the entire platform with natural language commands.\\n\\n**Here are some examples:**\\n* _\\"Create a new club called 'Debate Society' in the academic category\\"_\\n* _\\"Update the Chess Club's meeting time to 6 PM and room to 101\\"_\\n* _\\"Create a debate competition event for September 7th at 2 PM\\"_\\n* _\\"Make an announcement for all students about the upcoming talent show\\"_\\n* _\\"Find all clubs that need advisors\\"_\\n\\nJust describe what you want to do and I'll handle the rest!"\cf0 \strokec4  \}\cb1 \
\cb3     ]);\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     messagesEndRef.current?.scrollIntoView(\{ behavior: \cf6 \strokec6 'smooth'\cf0 \strokec4  \});\cb1 \
\cb3   \}, [messages]);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleSendMessage = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!input.trim()) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\
\cb3     \cf2 \strokec2 const\cf0 \strokec4  userMessage = \{ sender: \cf6 \strokec6 'user'\cf0 \strokec4 , text: input \};\cb1 \
\cb3     setMessages(prev => [...prev, userMessage]);\cb1 \
\cb3     setInput(\cf6 \strokec6 ''\cf0 \strokec4 );\cb1 \
\cb3     setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  responseSchema = \{\cb1 \
\cb3         type: \cf6 \strokec6 'object'\cf0 \strokec4 ,\cb1 \
\cb3         properties: \{\cb1 \
\cb3           actions: \{\cb1 \
\cb3             type: \cf6 \strokec6 'array'\cf0 \strokec4 ,\cb1 \
\cb3             items: \{\cb1 \
\cb3               type: \cf6 \strokec6 'object'\cf0 \strokec4 ,\cb1 \
\cb3               properties: \{\cb1 \
\cb3                 action: \{ \cb1 \
\cb3                   type: \cf6 \strokec6 'string'\cf0 \strokec4 , \cb1 \
\cb3                   enum: [\cf6 \strokec6 'CREATE_CLUB'\cf0 \strokec4 , \cf6 \strokec6 'UPDATE_CLUB'\cf0 \strokec4 , \cf6 \strokec6 'CREATE_ANNOUNCEMENT'\cf0 \strokec4 , \cf6 \strokec6 'CREATE_EVENT'\cf0 \strokec4 , \cf6 \strokec6 'FIND_CLUBS'\cf0 \strokec4 , \cf6 \strokec6 'ANSWER_QUESTION'\cf0 \strokec4 ] \cb1 \
\cb3                 \},\cb1 \
\cb3                 parameters: \{ type: \cf6 \strokec6 'object'\cf0 \strokec4  \}\cb1 \
\cb3               \}\cb1 \
\cb3             \}\cb1 \
\cb3           \},\cb1 \
\cb3           summary: \{ type: \cf6 \strokec6 'string'\cf0 \strokec4 , description: \cf6 \strokec6 'A comprehensive summary of all actions being taken'\cf0 \strokec4  \}\cb1 \
\cb3         \},\cb1 \
\cb3         required: [\cf6 \strokec6 'actions'\cf0 \strokec4 , \cf6 \strokec6 'summary'\cf0 \strokec4 ]\cb1 \
\cb3       \};\cb1 \
\
\cb3       \cf2 \strokec2 const\cf0 \strokec4  prompt = \cf6 \strokec6 `\cf0 \cb1 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \cb3 \strokec6         You are an AI assistant for managing ClubHub, a student organization platform. Analyze this request: "\cf0 \strokec4 $\{input\}\cf6 \strokec6 "\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6         \cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6         Break down the request into specific actions. You can perform multiple actions in sequence.\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         Available Actions:\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6         1. CREATE_CLUB: Creates a new club\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Parameters: \{name: string, description: string, category: string\}\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Categories: academic, sports, arts, community_service, professional, cultural, hobby, technology\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         2. UPDATE_CLUB: Updates an existing club's details\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Parameters: \{club_name: string, updates: object\}\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Updates can include: meeting_schedule, meeting_location, contact_email, description, etc.\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         3. CREATE_ANNOUNCEMENT: Creates an announcement for a club\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Parameters: \{club_name: string, title: string, content: string\}\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         4. CREATE_EVENT: Creates an event for a club\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Parameters: \{club_name: string, title: string, description: string, start_date: string (ISO format), location: string, event_type: string\}\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Event types: meeting, workshop, social, fundraiser, competition, community_service\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         5. FIND_CLUBS: Searches for clubs\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6            Parameters: \{category?: string, name?: string, status?: string\}\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         6. ANSWER_QUESTION: Provides information or answers questions\cf0 \cb1 \strokec4 \
\
\cf6 \cb3 \strokec6         Parse dates carefully - if user says "September 7th at 2 PM", convert to proper ISO datetime format.\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6         \cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6         Respond with JSON matching the schema above.\cf0 \cb1 \strokec4 \
\cf6 \cb3 \strokec6       `\cf0 \strokec4 ;\cb1 \
\
\pard\pardeftab720\partightenfactor0
\cf0 \cb3       \cf2 \strokec2 const\cf0 \strokec4  llmResponse = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 InvokeLLM\cf0 \strokec4 (\{\cb1 \
\cb3         prompt: prompt,\cb1 \
\cb3         response_json_schema: responseSchema,\cb1 \
\cb3       \});\cb1 \
\
\cb3       \cf2 \strokec2 await\cf0 \strokec4  executeActions(llmResponse);\cb1 \
\
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 'Error processing AI request:'\cf0 \strokec4 , error);\cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  errorMessage = \{ sender: \cf6 \strokec6 'ai'\cf0 \strokec4 , text: \cf6 \strokec6 "Sorry, I encountered an error. Please try rephrasing your request."\cf0 \strokec4  \};\cb1 \
\cb3       setMessages(prev => [...prev, errorMessage]);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  executeActions = \cf2 \strokec2 async\cf0 \strokec4  (response) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  \{ actions, summary \} = response;\cb1 \
\cb3     \cf2 \strokec2 let\cf0 \strokec4  resultMessage = summary;\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  results = [];\cb1 \
\
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf2 \strokec2 for\cf0 \strokec4  (\cf2 \strokec2 const\cf0 \strokec4  actionItem \cf2 \strokec2 of\cf0 \strokec4  actions) \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  \{ action, parameters \} = actionItem;\cb1 \
\cb3         \cb1 \
\cb3         \cf2 \strokec2 switch\cf0 \strokec4  (action) \{\cb1 \
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'CREATE_CLUB'\cf0 \strokec4 :\cb1 \
\cb3             \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .create(\{\cb1 \
\cb3               name: parameters.name,\cb1 \
\cb3               description: parameters.description,\cb1 \
\cb3               category: parameters.category,\cb1 \
\cb3               status: \cf6 \strokec6 'active'\cf0 \cb1 \strokec4 \
\cb3             \});\cb1 \
\cb3             results.push(\cf6 \strokec6 `\uc0\u9989  Created club: \cf0 \strokec4 $\{parameters.name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'UPDATE_CLUB'\cf0 \strokec4 :\cb1 \
\cb3             \cf2 \strokec2 const\cf0 \strokec4  clubsToUpdate = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ name: parameters.club_name \});\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (clubsToUpdate.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3               \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .update(clubsToUpdate[\cf7 \strokec7 0\cf0 \strokec4 ].id, parameters.updates);\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u9989  Updated \cf0 \strokec4 $\{parameters.club_name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u10060  Could not find club: \cf0 \strokec4 $\{parameters.club_name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \}\cb1 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'CREATE_ANNOUNCEMENT'\cf0 \strokec4 :\cb1 \
\cb3             \cf2 \strokec2 const\cf0 \strokec4  clubsForAnnouncement = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ name: parameters.club_name \});\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (clubsForAnnouncement.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3               \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Announcement\cf0 \strokec4 .create(\{\cb1 \
\cb3                 club_id: clubsForAnnouncement[\cf7 \strokec7 0\cf0 \strokec4 ].id,\cb1 \
\cb3                 title: parameters.title,\cb1 \
\cb3                 content: parameters.content,\cb1 \
\cb3                 author_name: \cf6 \strokec6 'Admin'\cf0 \cb1 \strokec4 \
\cb3               \});\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u9989  Posted announcement for \cf0 \strokec4 $\{parameters.club_name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u10060  Could not find club: \cf0 \strokec4 $\{parameters.club_name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \}\cb1 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'CREATE_EVENT'\cf0 \strokec4 :\cb1 \
\cb3             \cf2 \strokec2 const\cf0 \strokec4  clubsForEvent = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ name: parameters.club_name \});\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (clubsForEvent.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3               \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .create(\{\cb1 \
\cb3                 club_id: clubsForEvent[\cf7 \strokec7 0\cf0 \strokec4 ].id,\cb1 \
\cb3                 title: parameters.title,\cb1 \
\cb3                 description: parameters.description || parameters.title,\cb1 \
\cb3                 start_date: parameters.start_date,\cb1 \
\cb3                 location: parameters.location,\cb1 \
\cb3                 event_type: parameters.event_type || \cf6 \strokec6 'meeting'\cf0 \cb1 \strokec4 \
\cb3               \});\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u9989  Created event: \cf0 \strokec4 $\{parameters.title\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3               results.push(\cf6 \strokec6 `\uc0\u10060  Could not find club: \cf0 \strokec4 $\{parameters.club_name\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \}\cb1 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\cb3         \cb1 \
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'FIND_CLUBS'\cf0 \strokec4 :\cb1 \
\cb3             \cf2 \strokec2 const\cf0 \strokec4  filter = \{\};\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (parameters.category) filter.category = parameters.category;\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (parameters.name) filter.name = parameters.name;\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (parameters.status) filter.status = parameters.status;\cb1 \
\cb3             \cb1 \
\cb3             \cf2 \strokec2 const\cf0 \strokec4  foundClubs = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .filter(filter);\cb1 \
\cb3             \cf2 \strokec2 if\cf0 \strokec4  (foundClubs.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3               \cf2 \strokec2 const\cf0 \strokec4  clubList = foundClubs.map(c => \cf6 \strokec6 `- **\cf0 \strokec4 $\{c.name\}\cf6 \strokec6 ** (\cf0 \strokec4 $\{c.category\}\cf6 \strokec6 ) - \cf0 \strokec4 $\{c.status\}\cf6 \strokec6 `\cf0 \strokec4 ).join(\cf6 \strokec6 '\\n'\cf0 \strokec4 );\cb1 \
\cb3               results.push(\cf6 \strokec6 `Found \cf0 \strokec4 $\{foundClubs.length\}\cf6 \strokec6  clubs:\\n\cf0 \strokec4 $\{clubList\}\cf6 \strokec6 `\cf0 \strokec4 );\cb1 \
\cb3             \} \cf2 \strokec2 else\cf0 \strokec4  \{\cb1 \
\cb3               results.push(\cf6 \strokec6 "No clubs found matching your criteria."\cf0 \strokec4 );\cb1 \
\cb3             \}\cb1 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\
\cb3           \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'ANSWER_QUESTION'\cf0 \strokec4 :\cb1 \
\cb3             \cf8 \strokec8 // The summary contains the answer\cf0 \cb1 \strokec4 \
\cb3             \cf2 \strokec2 break\cf0 \strokec4 ;\cb1 \
\cb3             \cb1 \
\cb3           \cf2 \strokec2 default\cf0 \strokec4 :\cb1 \
\cb3             results.push(\cf6 \strokec6 "Unknown action requested."\cf0 \strokec4 );\cb1 \
\cb3         \}\cb1 \
\cb3       \}\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 if\cf0 \strokec4  (results.length > \cf7 \strokec7 0\cf0 \strokec4 ) \{\cb1 \
\cb3         resultMessage += \cf6 \strokec6 "\\n\\n**Results:**\\n"\cf0 \strokec4  + results.join(\cf6 \strokec6 '\\n'\cf0 \strokec4 );\cb1 \
\cb3       \}\cb1 \
\
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (e) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error executing actions:"\cf0 \strokec4 , e);\cb1 \
\cb3       resultMessage += \cf6 \strokec6 `\\n\\n\uc0\u10060  An error occurred: \cf0 \strokec4 $\{e.message\}\cf6 \strokec6 `\cf0 \strokec4 ;\cb1 \
\cb3     \}\cb1 \
\
\cb3     \cf2 \strokec2 const\cf0 \strokec4  aiResponseMessage = \{ sender: \cf6 \strokec6 'ai'\cf0 \strokec4 , text: resultMessage \};\cb1 \
\cb3     setMessages(prev => [...prev, aiResponseMessage]);\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-4xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-xl h-[calc(100vh-8rem)] flex flex-col"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\cb1 \
\cb3               <div className=\cf6 \strokec6 "p-3 bg-purple-100 rounded-lg"\cf0 \strokec4 >\cb1 \
\cb3                 <\cf5 \strokec5 Bot\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-purple-600"\cf0 \strokec4  />\cb1 \
\cb3               </div>\cb1 \
\cb3               <div>\cb1 \
\cb3                 <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Admin\cf0 \strokec4  \cf5 \strokec5 AI\cf0 \strokec4  \cf5 \strokec5 Assistant\cf0 \strokec4 </\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cb1 \
\cb3                 <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Describe\cf0 \strokec4  changes \cf2 \strokec2 in\cf0 \strokec4  natural language and \cf5 \strokec5 I\cf6 \strokec6 'll implement them across the platform.</p>\cf0 \cb1 \strokec4 \
\cb3               </div>\cb1 \
\cb3             </div>\cb1 \
\cb3           </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "flex-1 overflow-y-auto pr-8"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\cb1 \
\cb3               \{messages.map((msg, index) => (\cb1 \
\cb3                 <div key=\{index\} className=\{\cf6 \strokec6 `flex items-start gap-3 \cf0 \strokec4 $\{msg.sender === \cf6 \strokec6 'user'\cf0 \strokec4  ? \cf6 \strokec6 'justify-end'\cf0 \strokec4  : \cf6 \strokec6 ''\cf0 \strokec4 \}\cf6 \strokec6 `\cf0 \strokec4 \}>\cb1 \
\cb3                   \{msg.sender === \cf6 \strokec6 'ai'\cf0 \strokec4  && (\cb1 \
\cb3                     <\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-purple-200"\cf0 \strokec4 >\cb1 \
\cb3                         <\cf5 \strokec5 Bot\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5"\cf0 \strokec4  />\cb1 \
\cb3                       </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\cb1 \
\cb3                     </\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                   )\}\cb1 \
\cb3                   <div className=\{\cf6 \strokec6 `max-w-lg p-4 rounded-xl \cf0 \strokec4 $\{msg.sender === \cf6 \strokec6 'ai'\cf0 \strokec4  ? \cf6 \strokec6 'bg-gray-100'\cf0 \strokec4  : \cf6 \strokec6 'bg-purple-500 text-white'\cf0 \strokec4 \}\cf6 \strokec6 `\cf0 \strokec4 \}>\cb1 \
\cb3                     <\cf5 \strokec5 ReactMarkdown\cf0 \strokec4  className=\cf6 \strokec6 "prose prose-sm max-w-none"\cf0 \strokec4 >\cb1 \
\cb3                       \{msg.text\}\cb1 \
\cb3                     </\cf5 \strokec5 ReactMarkdown\cf0 \strokec4 >\cb1 \
\cb3                   </div>\cb1 \
\cb3                    \{msg.sender === \cf6 \strokec6 'user'\cf0 \strokec4  && (\cb1 \
\cb3                     <\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\cb1 \
\cb3                         <\cf5 \strokec5 UserIcon\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5"\cf0 \strokec4  />\cb1 \
\cb3                       </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\cb1 \
\cb3                     </\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                   )\}\cb1 \
\cb3                 </div>\cb1 \
\cb3               ))\}\cb1 \
\cb3               \{isLoading && (\cb1 \
\cb3                 <div className=\cf6 \strokec6 "flex items-start gap-3"\cf0 \strokec4 >\cb1 \
\cb3                    <\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                       <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-purple-200"\cf0 \strokec4 >\cb1 \
\cb3                         <\cf5 \strokec5 Bot\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5"\cf0 \strokec4  />\cb1 \
\cb3                       </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\cb1 \
\cb3                     </\cf5 \strokec5 Avatar\cf0 \strokec4 >\cb1 \
\cb3                   <div className=\cf6 \strokec6 "p-4 rounded-xl bg-gray-100"\cf0 \strokec4 >\cb1 \
\cb3                     <\cf5 \strokec5 Loader2\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5 animate-spin"\cf0 \strokec4  />\cb1 \
\cb3                   </div>\cb1 \
\cb3                 </div>\cb1 \
\cb3               )\}\cb1 \
\cb3               <div ref=\{messagesEndRef\} />\cb1 \
\cb3             </div>\cb1 \
\cb3           </\cf5 \strokec5 CardContent\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "p-4 border-t"\cf0 \strokec4 >\cb1 \
\cb3             <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\cb1 \
\cb3               <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3                 value=\{input\}\cb1 \
\cb3                 onChange=\{(e) => setInput(e.target.value)\}\cb1 \
\cb3                 onKeyPress=\{(e) => e.key === \cf6 \strokec6 'Enter'\cf0 \strokec4  && !isLoading && handleSendMessage()\}\cb1 \
\cb3                 placeholder=\cf6 \strokec6 "Describe a change or ask a question..."\cf0 \cb1 \strokec4 \
\cb3                 disabled=\{isLoading\}\cb1 \
\cb3               />\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  onClick=\{handleSendMessage\} disabled=\{isLoading\}>\cb1 \
\cb3                 <\cf5 \strokec5 Send\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\cb1 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             </div>\cb1 \
\cb3           </div>\cb1 \
\cb3         </\cf5 \strokec5 Card\cf0 \strokec4 >\cb1 \
\cb3       </div>\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}