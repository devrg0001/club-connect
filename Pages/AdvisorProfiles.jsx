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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubApplication"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/input"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Avatar\cf0 \strokec4 , \cf5 \strokec5 AvatarFallback\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/avatar"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/select"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{\
  \cf5 \strokec5 Dialog\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogContent\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogHeader\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogTitle\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogFooter\cf0 \strokec4 ,\
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/dialog"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \
  \cf5 \strokec5 Search\cf0 \strokec4 , \
  \cf5 \strokec5 GraduationCap\cf0 \strokec4 , \
  \cf5 \strokec5 Users\cf0 \strokec4 , \
  \cf5 \strokec5 Eye\cf0 \strokec4 ,\
  \cf5 \strokec5 UserPlus\cf0 \strokec4 ,\
  \cf5 \strokec5 Calendar\cf0 \strokec4 \
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 AdvisorProfiles\cf0 \strokec4 () \{\
  \cf2 \strokec2 const\cf0 \strokec4  [advisors, setAdvisors] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [filteredAdvisors, setFilteredAdvisors] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [searchTerm, setSearchTerm] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [selectedAdvisor, setSelectedAdvisor] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [advisorClubs, setAdvisorClubs] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [advisorApplications, setAdvisorApplications] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [allClubs, setAllClubs] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [availableClubs, setAvailableClubs] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [showAssignModal, setShowAssignModal] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [selectedClub, setSelectedClub] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\
\
  useEffect(() => \{\
    loadData();\
  \}, []);\
\
  useEffect(() => \{\
    \cf7 \strokec7 // Moved filterAdvisors inside useEffect to fix dependency warning\cf0 \strokec4 \
    \cf2 \strokec2 const\cf0 \strokec4  filterAdvisors = () => \{\
      \cf2 \strokec2 let\cf0 \strokec4  filtered = advisors;\
      \cf2 \strokec2 if\cf0 \strokec4  (searchTerm) \{\
        filtered = advisors.filter(advisor => \
          (advisor.full_name || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase()) ||\
          (advisor.email || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase())\
        );\
      \}\
      setFilteredAdvisors(filtered);\
    \};\
    filterAdvisors();\
  \}, [advisors, searchTerm]); \cf7 \strokec7 // Now only depends on state variables\cf0 \strokec4 \
\
  \cf2 \strokec2 const\cf0 \strokec4  loadData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  [allUsers, clubs] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\
        \cf5 \strokec5 User\cf0 \strokec4 .list(),\
        \cf5 \strokec5 Club\cf0 \strokec4 .list()\
      ]);\
\
      \cf7 \strokec7 // Filter for teachers/advisors (you might need to adjust this based on your user role system)\cf0 \strokec4 \
      \cf2 \strokec2 const\cf0 \strokec4  advisorUsers = allUsers.filter(u => u.role === \cf6 \strokec6 'teacher'\cf0 \strokec4  || u.role === \cf6 \strokec6 'advisor'\cf0 \strokec4 );\
      \
      \cf7 \strokec7 // If no advisors exist, create some sample ones\cf0 \strokec4 \
      \cf2 \strokec2 if\cf0 \strokec4  (advisorUsers.length === \cf8 \strokec8 0\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  sampleAdvisors = [\
          \{ id: \cf6 \strokec6 'advisor1'\cf0 \strokec4 , email: \cf6 \strokec6 'dr.smith@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Dr. Sarah Smith'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \},\
          \{ id: \cf6 \strokec6 'advisor2'\cf0 \strokec4 , email: \cf6 \strokec6 'prof.johnson@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Prof. Michael Johnson'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \},\
          \{ id: \cf6 \strokec6 'advisor3'\cf0 \strokec4 , email: \cf6 \strokec6 'ms.davis@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Ms. Emily Davis'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \}\
        ];\
        setAdvisors(sampleAdvisors);\
      \} \cf2 \strokec2 else\cf0 \strokec4  \{\
        setAdvisors(advisorUsers);\
      \}\
\
      setAllClubs(clubs);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading data:"\cf0 \strokec4 , error);\
      \cf7 \strokec7 // Set fallback sample advisors\cf0 \strokec4 \
      \cf2 \strokec2 const\cf0 \strokec4  sampleAdvisors = [\
        \{ id: \cf6 \strokec6 'advisor1'\cf0 \strokec4 , email: \cf6 \strokec6 'dr.smith@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Dr. Sarah Smith'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \},\
        \{ id: \cf6 \strokec6 'advisor2'\cf0 \strokec4 , email: \cf6 \strokec6 'prof.johnson@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Prof. Michael Johnson'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \},\
        \{ id: \cf6 \strokec6 'advisor3'\cf0 \strokec4 , email: \cf6 \strokec6 'ms.davis@university.edu'\cf0 \strokec4 , full_name: \cf6 \strokec6 'Ms. Emily Davis'\cf0 \strokec4 , role: \cf6 \strokec6 'teacher'\cf0 \strokec4  \}\
      ];\
      setAdvisors(sampleAdvisors);\
    \} \cf2 \strokec2 finally\cf0 \strokec4  \{\
      setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadAdvisorDetails = \cf2 \strokec2 async\cf0 \strokec4  (advisor) => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  [clubs, applications] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\
        \cf5 \strokec5 Club\cf0 \strokec4 .filter(\{ advisor_email: advisor.email \}),\
        \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ proposed_advisor_email: advisor.email \})\
      ]);\
\
      setAdvisorClubs(clubs);\
      setAdvisorApplications(applications);\
      \
      \cf7 \strokec7 // Find clubs that don't have an advisor or need a new one\cf0 \strokec4 \
      \cf2 \strokec2 const\cf0 \strokec4  unassignedClubs = allClubs.filter(club => \
        !club.advisor_email || club.advisor_email === \cf6 \strokec6 ''\cf0 \strokec4 \
      );\
      setAvailableClubs(unassignedClubs);\
      \
      setSelectedAdvisor(advisor);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading advisor details:"\cf0 \strokec4 , error);\
      setAdvisorClubs([]);\
      setAdvisorApplications([]);\
      setAvailableClubs([]);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleAssignClub = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (!selectedClub || !selectedAdvisor) \cf2 \strokec2 return\cf0 \strokec4 ;\
\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .update(selectedClub, \{ \
        advisor_email: selectedAdvisor.email,\
        advisor_status: \cf6 \strokec6 'approved'\cf0 \strokec4 \
      \});\
      \
      \cf7 \strokec7 // Reload advisor details\cf0 \strokec4 \
      \cf2 \strokec2 await\cf0 \strokec4  loadAdvisorDetails(selectedAdvisor);\
      setShowAssignModal(\cf2 \strokec2 false\cf0 \strokec4 );\
      setSelectedClub(\cf6 \strokec6 ""\cf0 \strokec4 );\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error assigning advisor to club:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getStatusColor = (status) => \{\
    \cf2 \strokec2 switch\cf0 \strokec4  (status) \{\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'approved'\cf0 \strokec4 :\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'active'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending'\cf0 \strokec4 :\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending_advisor'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-yellow-100 text-yellow-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'rejected'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-red-100 text-red-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 default\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 ;\
    \}\
  \};\
\
  \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\
    \cf2 \strokec2 return\cf0 \strokec4  (\
      <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\
        <div className=\cf6 \strokec6 "flex justify-center items-center h-64"\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"\cf0 \strokec4 ></div>\
        </div>\
      </div>\
    );\
  \}\
\
  \cf2 \strokec2 return\cf0 \strokec4  (\
    <div className=\cf6 \strokec6 "p-4 md:p-8 gradient-bg min-h-screen"\cf0 \strokec4 >\
      <div className=\cf6 \strokec6 "max-w-7xl mx-auto"\cf0 \strokec4 >\
        \{\cf7 \strokec7 /* Header */\cf0 \strokec4 \}\
        <div className=\cf6 \strokec6 "flex items-center gap-4 mb-8"\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "p-3 bg-white/70 rounded-lg"\cf0 \strokec4 >\
            <\cf5 \strokec5 GraduationCap\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-blue-600"\cf0 \strokec4  />\
          </div>\
          <div>\
            <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Advisor\cf0 \strokec4  \cf5 \strokec5 Profiles\cf0 \strokec4 </h1>\
            <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Manage\cf0 \strokec4  faculty advisors and club assignments</p>\
          </div>\
        </div>\
\
        <div className=\cf6 \strokec6 "grid lg:grid-cols-3 gap-8"\cf0 \strokec4 >\
          \{\cf7 \strokec7 /* Advisor List */\cf0 \strokec4 \}\
          <div className=\cf6 \strokec6 "lg:col-span-1"\cf0 \strokec4 >\
            <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
              <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Advisors\cf0 \strokec4  (\{filteredAdvisors.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "relative"\cf0 \strokec4 >\
                  <\cf5 \strokec5 Search\cf0 \strokec4  className=\cf6 \strokec6 "absolute left-3 top-3 h-4 w-4 text-gray-400"\cf0 \strokec4  />\
                  <\cf5 \strokec5 Input\cf0 \strokec4 \
                    placeholder=\cf6 \strokec6 "Search advisors..."\cf0 \strokec4 \
                    value=\{searchTerm\}\
                    onChange=\{(e) => setSearchTerm(e.target.value)\}\
                    className=\cf6 \strokec6 "pl-10 bg-white/70"\cf0 \strokec4 \
                  />\
                </div>\
              </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
              <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "max-h-96 overflow-y-auto"\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                  \{filteredAdvisors.map((advisor) => (\
                    <div\
                      key=\{advisor.id\}\
                      onClick=\{() => loadAdvisorDetails(advisor)\}\
                      className=\{\cf6 \strokec6 `flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors \cf0 \strokec4 $\{\
                        selectedAdvisor?.id === advisor.id \
                          ? \cf6 \strokec6 'bg-blue-100 border border-blue-200'\cf0 \strokec4  \
                          : \cf6 \strokec6 'bg-white/50 hover:bg-white/70'\cf0 \strokec4 \
                      \}\cf6 \strokec6 `\cf0 \strokec4 \}\
                    >\
                      <\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                        <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-blue-100 text-blue-700"\cf0 \strokec4 >\
                          \{(advisor.full_name || advisor.email)?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'A'\cf0 \strokec4 \}\
                        </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                      </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                      <div>\
                        <p className=\cf6 \strokec6 "font-semibold text-gray-900"\cf0 \strokec4 >\{advisor.full_name || advisor.email\}</p>\
                        <p className=\cf6 \strokec6 "text-sm text-gray-600"\cf0 \strokec4 >\{advisor.email\}</p>\
                      </div>\
                    </div>\
                  ))\}\
                </div>\
              </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
            </\cf5 \strokec5 Card\cf0 \strokec4 >\
          </div>\
\
          \{\cf7 \strokec7 /* Advisor Details */\cf0 \strokec4 \}\
          <div className=\cf6 \strokec6 "lg:col-span-2"\cf0 \strokec4 >\
            \{selectedAdvisor ? (\
              <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\
                \{\cf7 \strokec7 /* Advisor Info */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "flex items-center justify-between"\cf0 \strokec4 >\
                      <div className=\cf6 \strokec6 "flex items-center gap-4"\cf0 \strokec4 >\
                        <\cf5 \strokec5 Avatar\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16"\cf0 \strokec4 >\
                          <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-blue-100 text-blue-700 text-xl"\cf0 \strokec4 >\
                            \{(selectedAdvisor.full_name || selectedAdvisor.email)?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'A'\cf0 \strokec4 \}\
                          </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                        </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                        <div>\
                          <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\{selectedAdvisor.full_name || selectedAdvisor.email\}</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                          <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\{selectedAdvisor.email\}</p>\
                        </div>\
                      </div>\
                      <\cf5 \strokec5 Button\cf0 \strokec4 \
                        onClick=\{() => setShowAssignModal(\cf2 \strokec2 true\cf0 \strokec4 )\}\
                        className=\cf6 \strokec6 "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"\cf0 \strokec4 \
                      >\
                        <\cf5 \strokec5 UserPlus\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\
                        \cf5 \strokec5 Assign\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 \
                      </\cf5 \strokec5 Button\cf0 \strokec4 >\
                    </div>\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                </\cf5 \strokec5 Card\cf0 \strokec4 >\
\
                \{\cf7 \strokec7 /* Managed Clubs */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Managed\cf0 \strokec4  \cf5 \strokec5 Clubs\cf0 \strokec4  (\{advisorClubs.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                      \{advisorClubs.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\
                        <p className=\cf6 \strokec6 "text-center text-gray-500 py-4"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  clubs assigned</p>\
                      ) : (\
                        advisorClubs.map((club) => (\
                          <div key=\{club.id\} className=\cf6 \strokec6 "flex items-center justify-between p-4 bg-white/50 rounded-lg"\cf0 \strokec4 >\
                            <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\
                              <div className=\cf6 \strokec6 "p-2 bg-blue-50 rounded-lg"\cf0 \strokec4 >\
                                <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5 text-blue-600"\cf0 \strokec4  />\
                              </div>\
                              <div>\
                                <h4 className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >\{club.name\}</h4>\
                                <p className=\cf6 \strokec6 "text-sm text-gray-600 capitalize"\cf0 \strokec4 >\{club.category?.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}</p>\
                              </div>\
                            </div>\
                            <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getStatusColor(club.status)\}>\
                              \{club.status\}\
                            </\cf5 \strokec5 Badge\cf0 \strokec4 >\
                          </div>\
                        ))\
                      )\}\
                    </div>\
                  </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                </\cf5 \strokec5 Card\cf0 \strokec4 >\
\
                \{\cf7 \strokec7 /* Pending Applications */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Pending\cf0 \strokec4  \cf5 \strokec5 Applications\cf0 \strokec4  (\{advisorApplications.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                      \{advisorApplications.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\
                        <p className=\cf6 \strokec6 "text-center text-gray-500 py-4"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  pending applications</p>\
                      ) : (\
                        advisorApplications.map((application) => (\
                          <div key=\{application.id\} className=\cf6 \strokec6 "p-4 bg-white/50 rounded-lg"\cf0 \strokec4 >\
                            <div className=\cf6 \strokec6 "flex items-center justify-between mb-2"\cf0 \strokec4 >\
                              <h4 className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >\{application.club_name\}</h4>\
                              <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getStatusColor(application.status)\}>\
                                \{application.status?.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\
                              </\cf5 \strokec5 Badge\cf0 \strokec4 >\
                            </div>\
                            <p className=\cf6 \strokec6 "text-sm text-gray-600 mb-2"\cf0 \strokec4 >\{application.description\}</p>\
                            <div className=\cf6 \strokec6 "flex items-center text-xs text-gray-500"\cf0 \strokec4 >\
                              <\cf5 \strokec5 Calendar\cf0 \strokec4  className=\cf6 \strokec6 "w-3 h-3 mr-1"\cf0 \strokec4  />\
                              \cf5 \strokec5 Submitted\cf0 \strokec4  \{\cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (application.created_date).toLocaleDateString()\}\
                            </div>\
                          </div>\
                        ))\
                      )\}\
                    </div>\
                  </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                </\cf5 \strokec5 Card\cf0 \strokec4 >\
              </div>\
            ) : (\
              <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-12 text-center"\cf0 \strokec4 >\
                  <\cf5 \strokec5 Eye\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16 mx-auto mb-4 text-gray-300"\cf0 \strokec4  />\
                  <h3 className=\cf6 \strokec6 "text-xl font-semibold text-gray-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 Select\cf0 \strokec4  an \cf5 \strokec5 Advisor\cf0 \strokec4 </h3>\
                  <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Choose\cf0 \strokec4  an advisor \cf2 \strokec2 from\cf0 \strokec4  the list to view their profile and manage club assignments</p>\
                </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
              </\cf5 \strokec5 Card\cf0 \strokec4 >\
            )\}\
          </div>\
        </div>\
      </div>\
\
      \{\cf7 \strokec7 /* Assign Club Modal */\cf0 \strokec4 \}\
      \{showAssignModal && (\
        <\cf5 \strokec5 Dialog\cf0 \strokec4  open=\{showAssignModal\} onOpenChange=\{setShowAssignModal\}>\
          <\cf5 \strokec5 DialogContent\cf0 \strokec4 >\
            <\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
              <\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\cf5 \strokec5 Assign\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4  to \cf5 \strokec5 Advisor\cf0 \strokec4 </\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\
            </\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
            <div className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\
              <p>\cf5 \strokec5 Assign\cf0 \strokec4  a club to \{selectedAdvisor?.full_name || selectedAdvisor?.email\}</p>\
              <\cf5 \strokec5 Select\cf0 \strokec4  value=\{selectedClub\} onValueChange=\{setSelectedClub\}>\
                <\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select a club"\cf0 \strokec4  />\
                </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
                  \{availableClubs.map((club) => (\
                    <\cf5 \strokec5 SelectItem\cf0 \strokec4  key=\{club.id\} value=\{club.id\}>\
                      \{club.name\} (\{club.category?.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\})\
                    </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  ))\}\
                </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
              </\cf5 \strokec5 Select\cf0 \strokec4 >\
              \{availableClubs.length === \cf8 \strokec8 0\cf0 \strokec4  && (\
                <p className=\cf6 \strokec6 "text-sm text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 All\cf0 \strokec4  clubs currently have advisors assigned</p>\
              )\}\
            </div>\
            <\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\
              <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "outline"\cf0 \strokec4  onClick=\{() => setShowAssignModal(\cf2 \strokec2 false\cf0 \strokec4 )\}>\
                \cf5 \strokec5 Cancel\cf0 \strokec4 \
              </\cf5 \strokec5 Button\cf0 \strokec4 >\
              <\cf5 \strokec5 Button\cf0 \strokec4  onClick=\{handleAssignClub\} disabled=\{!selectedClub\}>\
                \cf5 \strokec5 Assign\cf0 \strokec4 \
              </\cf5 \strokec5 Button\cf0 \strokec4 >\
            </\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\
          </\cf5 \strokec5 DialogContent\cf0 \strokec4 >\
        </\cf5 \strokec5 Dialog\cf0 \strokec4 >\
      )\}\
    </div>\
  );\
\}\
\
}