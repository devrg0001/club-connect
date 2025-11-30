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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect, useCallback \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubMembership"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubApplication"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\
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
  \cf5 \strokec5 UserCheck\cf0 \strokec4 , \
  \cf5 \strokec5 Crown\cf0 \strokec4 , \
  \cf5 \strokec5 Shield\cf0 \strokec4 , \
  \cf5 \strokec5 User\cf0 \strokec4  as \cf5 \strokec5 UserIcon\cf0 \strokec4 ,\
  \cf5 \strokec5 Eye\cf0 \strokec4 ,\
  \cf5 \strokec5 Award\cf0 \strokec4 ,\
  \cf5 \strokec5 Calendar\cf0 \strokec4 \
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 StudentProfiles\cf0 \strokec4 () \{\
  \cf2 \strokec2 const\cf0 \strokec4  [students, setStudents] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [filteredStudents, setFilteredStudents] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [searchTerm, setSearchTerm] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [selectedStudent, setSelectedStudent] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [studentMemberships, setStudentMemberships] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [studentApplications, setStudentApplications] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [clubs, setClubs] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [showPromoteModal, setShowPromoteModal] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [selectedMembership, setSelectedMembership] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [newRole, setNewRole] = useState(\cf6 \strokec6 ""\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\
\
  useEffect(() => \{\
    loadData();\
  \}, []);\
\
  \cf2 \strokec2 const\cf0 \strokec4  filterStudents = useCallback(() => \{\
    \cf2 \strokec2 let\cf0 \strokec4  filtered = students;\
    \cf2 \strokec2 if\cf0 \strokec4  (searchTerm) \{\
      filtered = students.filter(student => \
        (student.full_name || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase()) ||\
        (student.email || \cf6 \strokec6 ''\cf0 \strokec4 ).toLowerCase().includes(searchTerm.toLowerCase())\
      );\
    \}\
    setFilteredStudents(filtered);\
  \}, [students, searchTerm]); \cf7 \strokec7 // Dependencies for useCallback\cf0 \strokec4 \
\
  useEffect(() => \{\
    filterStudents();\
  \}, [students, searchTerm, filterStudents]); \cf7 \strokec7 // Now filterStudents is stable\cf0 \strokec4 \
\
  \cf2 \strokec2 const\cf0 \strokec4  loadData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  [allUsers, allClubs] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\
        \cf5 \strokec5 User\cf0 \strokec4 .list(),\
        \cf5 \strokec5 Club\cf0 \strokec4 .list()\
      ]);\
\
      \cf2 \strokec2 const\cf0 \strokec4  studentUsers = allUsers.filter(u => u.role !== \cf6 \strokec6 'admin'\cf0 \strokec4 );\
      setStudents(studentUsers);\
      setClubs(allClubs);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading data:"\cf0 \strokec4 , error);\
    \} \cf2 \strokec2 finally\cf0 \strokec4  \{\
      setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadStudentDetails = \cf2 \strokec2 async\cf0 \strokec4  (student) => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  [memberships, applications] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\
        \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ user_email: student.email \}),\
        \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ applicant_email: student.email \})\
      ]);\
\
      setStudentMemberships(memberships);\
      setStudentApplications(applications);\
      setSelectedStudent(student);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading student details:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handlePromoteStudent = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (!selectedMembership || !newRole) \cf2 \strokec2 return\cf0 \strokec4 ;\
\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .update(selectedMembership.id, \{ role: newRole \});\
      \
      \cf7 \strokec7 // Reload student details\cf0 \strokec4 \
      \cf2 \strokec2 await\cf0 \strokec4  loadStudentDetails(selectedStudent);\
      setShowPromoteModal(\cf2 \strokec2 false\cf0 \strokec4 );\
      setSelectedMembership(\cf2 \strokec2 null\cf0 \strokec4 );\
      setNewRole(\cf6 \strokec6 ""\cf0 \strokec4 );\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error promoting student:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getRoleIcon = (role) => \{\
    \cf2 \strokec2 switch\cf0 \strokec4  (role) \{\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'president'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Crown\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-yellow-500"\cf0 \strokec4  />;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'vice_president'\cf0 \strokec4 :\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'treasurer'\cf0 \strokec4 :\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'secretary'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Shield\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-blue-500"\cf0 \strokec4  />;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'officer'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Award\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-purple-500"\cf0 \strokec4  />;\
      \cf2 \strokec2 default\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 UserIcon\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-gray-500"\cf0 \strokec4  />;\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getStatusColor = (status) => \{\
    \cf2 \strokec2 switch\cf0 \strokec4  (status) \{\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'approved'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-green-100 text-green-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'pending'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-yellow-100 text-yellow-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'rejected'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-red-100 text-red-800'\cf0 \strokec4 ;\
      \cf2 \strokec2 default\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'bg-gray-100 text-gray-800'\cf0 \strokec4 ;\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getClubName = (clubId) => \{\
    \cf2 \strokec2 const\cf0 \strokec4  club = clubs.find(c => c.id === clubId);\
    \cf2 \strokec2 return\cf0 \strokec4  club ? club.name : \cf6 \strokec6 'Unknown Club'\cf0 \strokec4 ;\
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
            <\cf5 \strokec5 UserCheck\cf0 \strokec4  className=\cf6 \strokec6 "w-6 h-6 text-green-600"\cf0 \strokec4  />\
          </div>\
          <div>\
            <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 Student\cf0 \strokec4  \cf5 \strokec5 Profiles\cf0 \strokec4 </h1>\
            <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Manage\cf0 \strokec4  student memberships and leadership positions</p>\
          </div>\
        </div>\
\
        <div className=\cf6 \strokec6 "grid lg:grid-cols-3 gap-8"\cf0 \strokec4 >\
          \{\cf7 \strokec7 /* Student List */\cf0 \strokec4 \}\
          <div className=\cf6 \strokec6 "lg:col-span-1"\cf0 \strokec4 >\
            <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
              <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Students\cf0 \strokec4  (\{filteredStudents.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "relative"\cf0 \strokec4 >\
                  <\cf5 \strokec5 Search\cf0 \strokec4  className=\cf6 \strokec6 "absolute left-3 top-3 h-4 w-4 text-gray-400"\cf0 \strokec4  />\
                  <\cf5 \strokec5 Input\cf0 \strokec4 \
                    placeholder=\cf6 \strokec6 "Search students..."\cf0 \strokec4 \
                    value=\{searchTerm\}\
                    onChange=\{(e) => setSearchTerm(e.target.value)\}\
                    className=\cf6 \strokec6 "pl-10 bg-white/70"\cf0 \strokec4 \
                  />\
                </div>\
              </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
              <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "max-h-96 overflow-y-auto"\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                  \{filteredStudents.map((student) => (\
                    <div\
                      key=\{student.id\}\
                      onClick=\{() => loadStudentDetails(student)\}\
                      className=\{\cf6 \strokec6 `flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors \cf0 \strokec4 $\{\
                        selectedStudent?.id === student.id \
                          ? \cf6 \strokec6 'bg-purple-100 border border-purple-200'\cf0 \strokec4  \
                          : \cf6 \strokec6 'bg-white/50 hover:bg-white/70'\cf0 \strokec4 \
                      \}\cf6 \strokec6 `\cf0 \strokec4 \}\
                    >\
                      <\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                        <\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\{(student.full_name || student.email)?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'S'\cf0 \strokec4 \}</\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                      </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                      <div>\
                        <p className=\cf6 \strokec6 "font-semibold text-gray-900"\cf0 \strokec4 >\{student.full_name || student.email\}</p>\
                        <p className=\cf6 \strokec6 "text-sm text-gray-600"\cf0 \strokec4 >\{student.email\}</p>\
                      </div>\
                    </div>\
                  ))\}\
                </div>\
              </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
            </\cf5 \strokec5 Card\cf0 \strokec4 >\
          </div>\
\
          \{\cf7 \strokec7 /* Student Details */\cf0 \strokec4 \}\
          <div className=\cf6 \strokec6 "lg:col-span-2"\cf0 \strokec4 >\
            \{selectedStudent ? (\
              <div className=\cf6 \strokec6 "space-y-6"\cf0 \strokec4 >\
                \{\cf7 \strokec7 /* Student Info */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "flex items-center gap-4"\cf0 \strokec4 >\
                      <\cf5 \strokec5 Avatar\cf0 \strokec4  className=\cf6 \strokec6 "w-16 h-16"\cf0 \strokec4 >\
                        <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "text-xl"\cf0 \strokec4 >\
                          \{(selectedStudent.full_name || selectedStudent.email)?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'S'\cf0 \strokec4 \}\
                        </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                      </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                      <div>\
                        <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\{selectedStudent.full_name || selectedStudent.email\}</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                        <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\{selectedStudent.email\}</p>\
                      </div>\
                    </div>\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                </\cf5 \strokec5 Card\cf0 \strokec4 >\
\
                \{\cf7 \strokec7 /* Club Memberships */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  \cf5 \strokec5 Memberships\cf0 \strokec4  (\{studentMemberships.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                      \{studentMemberships.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\
                        <p className=\cf6 \strokec6 "text-center text-gray-500 py-4"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  club memberships</p>\
                      ) : (\
                        studentMemberships.map((membership) => (\
                          <div key=\{membership.id\} className=\cf6 \strokec6 "flex items-center justify-between p-4 bg-white/50 rounded-lg"\cf0 \strokec4 >\
                            <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\
                              <div className=\cf6 \strokec6 "p-2 bg-blue-50 rounded-lg"\cf0 \strokec4 >\
                                \{getRoleIcon(membership.role)\}\
                              </div>\
                              <div>\
                                <h4 className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >\{getClubName(membership.club_id)\}</h4>\
                                <p className=\cf6 \strokec6 "text-sm text-gray-600 capitalize"\cf0 \strokec4 >\
                                  \{(membership.role || \cf6 \strokec6 'member'\cf0 \strokec4 ).replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\
                                </p>\
                              </div>\
                            </div>\
                            <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\
                              <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getStatusColor(membership.status)\}>\
                                \{membership.status\}\
                              </\cf5 \strokec5 Badge\cf0 \strokec4 >\
                              \{membership.status === \cf6 \strokec6 'approved'\cf0 \strokec4  && (\
                                <\cf5 \strokec5 Button\cf0 \strokec4 \
                                  size=\cf6 \strokec6 "sm"\cf0 \strokec4 \
                                  variant=\cf6 \strokec6 "outline"\cf0 \strokec4 \
                                  onClick=\{() => \{\
                                    setSelectedMembership(membership);\
                                    setShowPromoteModal(\cf2 \strokec2 true\cf0 \strokec4 );\
                                  \}\}\
                                >\
                                  <\cf5 \strokec5 Award\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-1"\cf0 \strokec4  />\
                                  \cf5 \strokec5 Promote\cf0 \strokec4 \
                                </\cf5 \strokec5 Button\cf0 \strokec4 >\
                              )\}\
                            </div>\
                          </div>\
                        ))\
                      )\}\
                    </div>\
                  </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                </\cf5 \strokec5 Card\cf0 \strokec4 >\
\
                \{\cf7 \strokec7 /* Applications */\cf0 \strokec4 \}\
                <\cf5 \strokec5 Card\cf0 \strokec4  className=\cf6 \strokec6 "club-card border-0 shadow-lg"\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                    <\cf5 \strokec5 CardTitle\cf0 \strokec4 >\cf5 \strokec5 Applications\cf0 \strokec4  (\{studentApplications.length\})</\cf5 \strokec5 CardTitle\cf0 \strokec4 >\
                  </\cf5 \strokec5 CardHeader\cf0 \strokec4 >\
                  <\cf5 \strokec5 CardContent\cf0 \strokec4 >\
                    <div className=\cf6 \strokec6 "space-y-3"\cf0 \strokec4 >\
                      \{studentApplications.length === \cf8 \strokec8 0\cf0 \strokec4  ? (\
                        <p className=\cf6 \strokec6 "text-center text-gray-500 py-4"\cf0 \strokec4 >\cf5 \strokec5 No\cf0 \strokec4  applications submitted</p>\
                      ) : (\
                        studentApplications.map((application) => (\
                          <div key=\{application.id\} className=\cf6 \strokec6 "p-4 bg-white/50 rounded-lg"\cf0 \strokec4 >\
                            <div className=\cf6 \strokec6 "flex items-center justify-between mb-2"\cf0 \strokec4 >\
                              <h4 className=\cf6 \strokec6 "font-semibold"\cf0 \strokec4 >\{application.club_name\}</h4>\
                              <\cf5 \strokec5 Badge\cf0 \strokec4  className=\{getStatusColor(application.status)\}>\
                                \{application.status.replace(\cf6 \strokec6 '_'\cf0 \strokec4 , \cf6 \strokec6 ' '\cf0 \strokec4 )\}\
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
                  <h3 className=\cf6 \strokec6 "text-xl font-semibold text-gray-900 mb-2"\cf0 \strokec4 >\cf5 \strokec5 Select\cf0 \strokec4  a \cf5 \strokec5 Student\cf0 \strokec4 </h3>\
                  <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\cf5 \strokec5 Choose\cf0 \strokec4  a student \cf2 \strokec2 from\cf0 \strokec4  the list to view their profile details</p>\
                </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
              </\cf5 \strokec5 Card\cf0 \strokec4 >\
            )\}\
          </div>\
        </div>\
      </div>\
\
      \{\cf7 \strokec7 /* Promote Modal */\cf0 \strokec4 \}\
      \{showPromoteModal && (\
        <\cf5 \strokec5 Dialog\cf0 \strokec4  open=\{showPromoteModal\} onOpenChange=\{setShowPromoteModal\}>\
          <\cf5 \strokec5 DialogContent\cf0 \strokec4 >\
            <\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
              <\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\cf5 \strokec5 Promote\cf0 \strokec4  \cf5 \strokec5 Student\cf0 \strokec4 </\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\
            </\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
            <div className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\
              <p>\cf5 \strokec5 Promote\cf0 \strokec4  \{selectedStudent?.full_name || selectedStudent?.email\} \cf2 \strokec2 in\cf0 \strokec4  \{getClubName(selectedMembership?.club_id)\}</p>\
              <\cf5 \strokec5 Select\cf0 \strokec4  value=\{newRole\} onValueChange=\{setNewRole\}>\
                <\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select new role"\cf0 \strokec4  />\
                </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "member"\cf0 \strokec4 >\cf5 \strokec5 Member\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "officer"\cf0 \strokec4 >\cf5 \strokec5 Officer\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "secretary"\cf0 \strokec4 >\cf5 \strokec5 Secretary\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "treasurer"\cf0 \strokec4 >\cf5 \strokec5 Treasurer\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "vice_president"\cf0 \strokec4 >\cf5 \strokec5 Vice\cf0 \strokec4  \cf5 \strokec5 President\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "president"\cf0 \strokec4 >\cf5 \strokec5 President\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
              </\cf5 \strokec5 Select\cf0 \strokec4 >\
            </div>\
            <\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\
              <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "outline"\cf0 \strokec4  onClick=\{() => setShowPromoteModal(\cf2 \strokec2 false\cf0 \strokec4 )\}>\
                \cf5 \strokec5 Cancel\cf0 \strokec4 \
              </\cf5 \strokec5 Button\cf0 \strokec4 >\
              <\cf5 \strokec5 Button\cf0 \strokec4  onClick=\{handlePromoteStudent\} disabled=\{!newRole\}>\
                \cf5 \strokec5 Promote\cf0 \strokec4 \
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