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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubMembership"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/input"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf5 \strokec5 Search\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Filter\cf0 \strokec4 , \cb1 \
\cb3   \cf5 \strokec5 Users\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Plus\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Settings\cf0 \strokec4 ,\cb1 \
\cb3   \cf5 \strokec5 Loader2\cf0 \cb1 \strokec4 \
\cb3 \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\cb1 \
\pard\pardeftab720\partightenfactor0
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubCard\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/clubs/ClubCard"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubFilters\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/clubs/ClubFilters"\cf0 \strokec4 ;\cb1 \
\cf2 \cb3 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 CreateClubModal\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/clubs/CreateClubModal"\cf0 \strokec4 ;\cb1 \
\
\cf2 \cb3 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 Clubs\cf0 \strokec4 () \{\cb1 \
\pard\pardeftab720\partightenfactor0
\cf0 \cb3   \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [clubs, setClubs] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [memberships, setMemberships] = useState([]);\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [filteredClubs, setFilteredClubs] = useState([]);\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [searchTerm, setSearchTerm] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [selectedCategory, setSelectedCategory] = useState(\cf6 \strokec6 "all"\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [showFilters, setShowFilters] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [showCreateModal, setShowCreateModal] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  [joinInProgress, setJoinInProgress] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     loadData();\cb1 \
\cb3   \}, []);\cb1 \
\
\cb3   useEffect(() => \{\cb1 \
\cb3     filterClubs();\cb1 \
\cb3   \}, [clubs, searchTerm, selectedCategory]);\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  loadData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\cb1 \
\cb3     setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Add delay to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 200\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\cb1 \
\cb3       setUser(currentUser);\cb1 \
\
\cb3       \cf7 \strokec7 // Add delay between requests\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\
\cb3       \cf2 \strokec2 const\cf0 \strokec4  clubsData = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ status: \cf6 \strokec6 'active'\cf0 \strokec4  \});\cb1 \
\cb3       \cb1 \
\cb3       \cf7 \strokec7 // Add delay before membership query\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  allMemberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .list();\cb1 \
\
\cb3       \cf7 \strokec7 // Calculate member counts for each club\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 const\cf0 \strokec4  clubsWithMemberCounts = (clubsData || []).map(club => \{\cb1 \
\cb3         \cf2 \strokec2 const\cf0 \strokec4  approvedMembers = (allMemberships || []).filter(m => m.club_id === club.id && m.status === \cf6 \strokec6 'approved'\cf0 \strokec4 ).length;\cb1 \
\cb3         \cf2 \strokec2 return\cf0 \strokec4  \{ ...club, member_count: approvedMembers \};\cb1 \
\cb3       \});\cb1 \
\cb3       \cb1 \
\cb3       setClubs(clubsWithMemberCounts);\cb1 \
\cb3       setMemberships((allMemberships || []).filter(m => m.user_email === currentUser.email));\cb1 \
\
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error loading data:"\cf0 \strokec4 , error);\cb1 \
\cb3       \cf7 \strokec7 // Set fallback empty arrays to prevent crashes\cf0 \cb1 \strokec4 \
\cb3       setClubs([]);\cb1 \
\cb3       setMemberships([]);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  filterClubs = () => \{\cb1 \
\cb3     \cf2 \strokec2 let\cf0 \strokec4  filtered = clubs || [];\cb1 \
\
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (searchTerm) \{\cb1 \
\cb3       filtered = filtered.filter(club => \cb1 \
\cb3         (club.name || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase()) ||\cb1 \
\cb3         (club.description || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase())\cb1 \
\cb3       );\cb1 \
\cb3     \}\cb1 \
\
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (selectedCategory !== \cf6 \strokec6 "all"\cf0 \strokec4 ) \{\cb1 \
\cb3       filtered = filtered.filter(club => club.category === selectedCategory);\cb1 \
\cb3     \}\cb1 \
\
\cb3     setFilteredClubs(filtered);\cb1 \
\cb3   \};\cb1 \
\cb3   \cb1 \
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleJoinClub = \cf2 \strokec2 async\cf0 \strokec4  (clubId) => \{\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!user || joinInProgress) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     setJoinInProgress(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Add delay to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .create(\{\cb1 \
\cb3         club_id: clubId,\cb1 \
\cb3         user_email: user.email,\cb1 \
\cb3         user_name: user.full_name || user.email,\cb1 \
\cb3         user_role: user.role,\cb1 \
\cb3         status: \cf6 \strokec6 'approved'\cf0 \strokec4 ,\cb1 \
\cb3         join_date: \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ().toISOString().split(\cf6 \strokec6 'T'\cf0 \strokec4 )[\cf8 \strokec8 0\cf0 \strokec4 ]\cb1 \
\cb3       \});\cb1 \
\cb3       \cb1 \
\cb3       \cf7 \strokec7 // Add delay before reloading\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 200\cf0 \strokec4 ));\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  loadData(); \cf7 \strokec7 // Refresh all data including member counts\cf0 \cb1 \strokec4 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error joining club:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setJoinInProgress(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  handleLeaveClub = \cf2 \strokec2 async\cf0 \strokec4  (clubId) => \{\cb1 \
\cb3     \cf2 \strokec2 const\cf0 \strokec4  membership = memberships.find(m => m.club_id === clubId);\cb1 \
\cb3     \cf2 \strokec2 if\cf0 \strokec4  (!membership || joinInProgress) \cf2 \strokec2 return\cf0 \strokec4 ;\cb1 \
\cb3     \cb1 \
\cb3     setJoinInProgress(\cf2 \strokec2 true\cf0 \strokec4 );\cb1 \
\cb3     \cf2 \strokec2 try\cf0 \strokec4  \{\cb1 \
\cb3       \cf7 \strokec7 // Add delay to prevent rate limiting\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 100\cf0 \strokec4 ));\cb1 \
\cb3       \cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (membership.id);\cb1 \
\cb3       \cb1 \
\cb3       \cf7 \strokec7 // Add delay before reloading\cf0 \cb1 \strokec4 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 (resolve => setTimeout(resolve, \cf8 \strokec8 200\cf0 \strokec4 ));\cb1 \
\cb3       \cf2 \strokec2 await\cf0 \strokec4  loadData(); \cf7 \strokec7 // Refresh all data including member counts\cf0 \cb1 \strokec4 \
\cb3     \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\cb1 \
\cb3       console.error(\cf6 \strokec6 "Error leaving club:"\cf0 \strokec4 , error);\cb1 \
\cb3     \} \cf2 \strokec2 finally\cf0 \strokec4  \{\cb1 \
\cb3       setJoinInProgress(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3     \}\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 const\cf0 \strokec4  isClubMember = (clubId) => \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  memberships.some(membership => \cb1 \
\cb3       membership.club_id === clubId && membership.status === \cf6 \strokec6 'approved'\cf0 \cb1 \strokec4 \
\cb3     );\cb1 \
\cb3   \};\cb1 \
\
\cb3   \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\cb1 \
\cb3     \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3       <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex justify-center items-center h-64"\cf0 \strokec4 >\cb1 \
\cb3           <\cf5 \strokec5 Loader2\cf0 \strokec4  className=\cf6 \strokec6 "w-8 h-8 text-gray-500 animate-spin"\cf0 \strokec4  />\cb1 \
\cb3         </div>\cb1 \
\cb3       </div>\cb1 \
\cb3     );\cb1 \
\cb3   \}\cb1 \
\
\cb3   \cf2 \strokec2 return\cf0 \strokec4  (\cb1 \
\cb3     <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\cb1 \
\cb3       <div className=\cf6 \strokec6 "max-w-7xl mx-auto"\cf0 \strokec4 >\cb1 \
\cb3         \{\cf7 \strokec7 /* Header */\cf0 \strokec4 \}\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"\cf0 \strokec4 >\cb1 \
\cb3           <div>\cb1 \
\cb3             <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 Student\cf0 \strokec4  \cf5 \strokec5 Clubs\cf0 \strokec4 </h1>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Discover\cf0 \strokec4  and join amazing student organizations</p>\cb1 \
\cb3           </div>\cb1 \
\cb3           <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\cb1 \
\cb3             \{user?.role === \cf6 \strokec6 'student'\cf0 \strokec4  && (\cb1 \
\cb3               <\cf5 \strokec5 Link\cf0 \strokec4  to=\{createPageUrl(\cf6 \strokec6 "NewClubApplication"\cf0 \strokec4 )\}>\cb1 \
\cb3                 <\cf5 \strokec5 Button\cf0 \strokec4  className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg"\cf0 \strokec4 >\cb1 \
\cb3                   <\cf5 \strokec5 Plus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3                   \cf5 \strokec5 Create\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \cb1 \strokec4 \
\cb3                 </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3               </\cf5 \strokec5 Link\cf0 \strokec4 >\cb1 \
\cb3             )\}\cb1 \
\cb3             \{user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  && (\cb1 \
\cb3               <\cf5 \strokec5 Button\cf0 \strokec4  \cb1 \
\cb3                 onClick=\{() => setShowCreateModal(\cf2 \strokec2 true\cf0 \strokec4 )\}\cb1 \
\cb3                 className=\cf6 \strokec6 "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg"\cf0 \cb1 \strokec4 \
\cb3               >\cb1 \
\cb3                 <\cf5 \strokec5 Settings\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3                 \cf5 \strokec5 Manage\cf0 \strokec4  \cf5 \strokec5 Clubs\cf0 \cb1 \strokec4 \
\cb3               </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3             )\}\cb1 \
\cb3           </div>\cb1 \
\cb3         </div>\cb1 \
\
\cb3         \{\cf7 \strokec7 /* Search and Filters */\cf0 \strokec4 \}\cb1 \
\cb3         <div className=\cf6 \strokec6 "flex flex-col md:flex-row gap-4 mb-8"\cf0 \strokec4 >\cb1 \
\cb3           <div className=\cf6 \strokec6 "relative flex-1"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Search\cf0 \strokec4  className=\cf6 \strokec6 "absolute left-3 top-3 h-4 w-4 text-gray-400"\cf0 \strokec4  />\cb1 \
\cb3             <\cf5 \strokec5 Input\cf0 \cb1 \strokec4 \
\cb3               placeholder=\cf6 \strokec6 "Search clubs..."\cf0 \cb1 \strokec4 \
\cb3               value=\{searchTerm\}\cb1 \
\cb3               onChange=\{(e) => setSearchTerm(e.target.value)\}\cb1 \
\cb3               className=\cf6 \strokec6 "pl-10 bg-white/70 border-gray-200 focus:bg-white transition-colors"\cf0 \cb1 \strokec4 \
\cb3             />\cb1 \
\cb3           </div>\cb1 \
\cb3           <\cf5 \strokec5 Button\cf0 \cb1 \strokec4 \
\cb3             variant=\cf6 \strokec6 "outline"\cf0 \cb1 \strokec4 \
\cb3             onClick=\{() => setShowFilters(!showFilters)\}\cb1 \
\cb3             className=\cf6 \strokec6 "bg-white/70 border-gray-200 hover:bg-white"\cf0 \cb1 \strokec4 \
\cb3           >\cb1 \
\cb3             <\cf5 \strokec5 Filter\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cb1 \
\cb3             \cf5 \strokec5 Filters\cf0 \cb1 \strokec4 \
\cb3           </\cf5 \strokec5 Button\cf0 \strokec4 >\cb1 \
\cb3         </div>\cb1 \
\
\cb3         \{\cf7 \strokec7 /* Filters */\cf0 \strokec4 \}\cb1 \
\cb3         \{showFilters && (\cb1 \
\cb3           <\cf5 \strokec5 ClubFilters\cf0 \cb1 \strokec4 \
\cb3             selectedCategory=\{selectedCategory\}\cb1 \
\cb3             onCategoryChange=\{setSelectedCategory\}\cb1 \
\cb3           />\cb1 \
\cb3         )\}\cb1 \
\cb3         \cb1 \
\cb3         \{\cf7 \strokec7 /* Club Grid */\cf0 \strokec4 \}\cb1 \
\cb3         <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"\cf0 \strokec4 >\cb1 \
\cb3           \{filteredClubs.map((club) => (\cb1 \
\cb3             <\cf5 \strokec5 ClubCard\cf0 \cb1 \strokec4 \
\cb3               key=\{club.id\}\cb1 \
\cb3               club=\{club\}\cb1 \
\cb3               isMember=\{isClubMember(club.id)\}\cb1 \
\cb3               onJoin=\{handleJoinClub\}\cb1 \
\cb3               onLeave=\{handleLeaveClub\}\cb1 \
\cb3               joinInProgress=\{joinInProgress\}\cb1 \
\cb3             />\cb1 \
\cb3           ))\}\cb1 \
\cb3         </div>\cb1 \
\
\cb3         \{filteredClubs.length === \cf8 \strokec8 0\cf0 \strokec4  && !isLoading && (\cb1 \
\cb3           <div className=\cf6 \strokec6 "text-center py-16"\cf0 \strokec4 >\cb1 \
\cb3             <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16 mx-auto mb-4 text-gray-300"\cf0 \strokec4  />\cb1 \
\cb3             <h3 className=\cf6 \strokec6 "text-xl font-semibold text-gray-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  clubs found</h3>\cb1 \
\cb3             <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Try\cf0 \strokec4  adjusting your search or filters</p>\cb1 \
\cb3           </div>\cb1 \
\cb3         )\}\cb1 \
\cb3       </div>\cb1 \
\
\cb3       \{\cf7 \strokec7 /* Create Club Modal */\cf0 \strokec4 \}\cb1 \
\cb3       \{showCreateModal && (\cb1 \
\cb3         <\cf5 \strokec5 CreateClubModal\cf0 \cb1 \strokec4 \
\cb3           onClose=\{() => setShowCreateModal(\cf2 \strokec2 false\cf0 \strokec4 )\}\cb1 \
\cb3           onSuccess=\{() => \{\cb1 \
\cb3             setShowCreateModal(\cf2 \strokec2 false\cf0 \strokec4 );\cb1 \
\cb3             loadData();\cb1 \
\cb3           \}\}\cb1 \
\cb3         />\cb1 \
\cb3       )\}\cb1 \
\cb3     </div>\cb1 \
\cb3   );\cb1 \
\cb3 \}\cb1 \
}