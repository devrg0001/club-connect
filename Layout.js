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
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4 , useLocation \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \
  \cf5 \strokec5 Home\cf0 \strokec4 , \
  \cf5 \strokec5 Users\cf0 \strokec4 , \
  \cf5 \strokec5 Calendar\cf0 \strokec4 , \
  \cf5 \strokec5 FileText\cf0 \strokec4 , \
  \cf5 \strokec5 Menu\cf0 \strokec4 ,\
  \cf5 \strokec5 X\cf0 \strokec4 ,\
  \cf5 \strokec5 Crown\cf0 \strokec4 ,\
  \cf5 \strokec5 GraduationCap\cf0 \strokec4 ,\
  \cf5 \strokec5 UserCheck\cf0 \strokec4 ,\
  \cf5 \strokec5 LogOut\cf0 \strokec4 ,\
  \cf5 \strokec5 UserCog\cf0 \strokec4 ,\
  \cf5 \strokec5 Bot\cf0 \strokec4  \cf7 \strokec7 // New icon imported\cf0 \strokec4 \
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Avatar\cf0 \strokec4 , \cf5 \strokec5 AvatarFallback\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/avatar"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{\
  \cf5 \strokec5 DropdownMenu\cf0 \strokec4 ,\
  \cf5 \strokec5 DropdownMenuContent\cf0 \strokec4 ,\
  \cf5 \strokec5 DropdownMenuItem\cf0 \strokec4 ,\
  \cf5 \strokec5 DropdownMenuLabel\cf0 \strokec4 ,\
  \cf5 \strokec5 DropdownMenuSeparator\cf0 \strokec4 ,\
  \cf5 \strokec5 DropdownMenuTrigger\cf0 \strokec4 ,\
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/dropdown-menu"\cf0 \strokec4 ;\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 Layout\cf0 \strokec4 (\{ children, currentPageName \}) \{\
  \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [sidebarOpen, setSidebarOpen] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  location = useLocation();\
\
  useEffect(() => \{\
    loadUser();\
  \}, []);\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadUser = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\
      setUser(currentUser);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading user:"\cf0 \strokec4 , error);\
      \cf7 \strokec7 // User not logged in, they'll need to login\cf0 \strokec4 \
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleLogout = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .logout();\
      window.location.reload();\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error logging out:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleLogin = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .login();\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error logging in:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getRoleIcon = (role) => \{\
    \cf2 \strokec2 switch\cf0 \strokec4  (role) \{\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'admin'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 Crown\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-purple-600"\cf0 \strokec4  />;\
      \cf2 \strokec2 default\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  <\cf5 \strokec5 UserCheck\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-green-600"\cf0 \strokec4  />;\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getRoleLabel = (role) => \{\
    \cf2 \strokec2 switch\cf0 \strokec4  (role) \{\
      \cf2 \strokec2 case\cf0 \strokec4  \cf6 \strokec6 'admin'\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Administrator'\cf0 \strokec4 ;\
      \cf2 \strokec2 default\cf0 \strokec4 :\
        \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 'Student'\cf0 \strokec4 ;\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  getNavigationItems = () => \{\
    \cf2 \strokec2 const\cf0 \strokec4  baseItems = [\
      \{ name: \cf6 \strokec6 "Dashboard"\cf0 \strokec4 , icon: \cf5 \strokec5 Home\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "Dashboard"\cf0 \strokec4 ) \},\
      \{ name: \cf6 \strokec6 "Clubs"\cf0 \strokec4 , icon: \cf5 \strokec5 Users\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "Clubs"\cf0 \strokec4 ) \},\
      \{ name: \cf6 \strokec6 "Calendar"\cf0 \strokec4 , icon: \cf5 \strokec5 Calendar\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "Calendar"\cf0 \strokec4 ) \},\
    ];\
\
    \cf2 \strokec2 if\cf0 \strokec4  (user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\
      baseItems.push(\
        \{ name: \cf6 \strokec6 "Applications"\cf0 \strokec4 , icon: \cf5 \strokec5 FileText\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "Applications"\cf0 \strokec4 ) \},\
        \{ name: \cf6 \strokec6 "Students"\cf0 \strokec4 , icon: \cf5 \strokec5 UserCheck\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "StudentProfiles"\cf0 \strokec4 ) \},\
        \{ name: \cf6 \strokec6 "Advisors"\cf0 \strokec4 , icon: \cf5 \strokec5 GraduationCap\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "AdvisorProfiles"\cf0 \strokec4 ) \},\
        \{ name: \cf6 \strokec6 "Admin AI"\cf0 \strokec4 , icon: \cf5 \strokec5 Bot\cf0 \strokec4 , url: createPageUrl(\cf6 \strokec6 "AdminAI"\cf0 \strokec4 ) \} \cf7 \strokec7 // New AI page added\cf0 \strokec4 \
      );\
    \}\
    \
    \cf2 \strokec2 return\cf0 \strokec4  baseItems;\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  navigationItems = getNavigationItems();\
\
  \cf7 \strokec7 // If no user, show login prompt\cf0 \strokec4 \
  \cf2 \strokec2 if\cf0 \strokec4  (!user) \{\
    \cf2 \strokec2 return\cf0 \strokec4  (\
      <div className=\cf6 \strokec6 "min-h-screen gradient-bg flex items-center justify-center p-4"\cf0 \strokec4 >\
        <div className=\cf6 \strokec6 "max-w-md w-full"\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "text-center mb-8"\cf0 \strokec4 >\
            <div className=\cf6 \strokec6 "w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4"\cf0 \strokec4 >\
              <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-8 h-8 text-white"\cf0 \strokec4  />\
            </div>\
            <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900 mb-4"\cf0 \strokec4 >\cf5 \strokec5 Welcome\cf0 \strokec4  to \cf5 \strokec5 ClubHub\cf0 \strokec4 </h1>\
            <p className=\cf6 \strokec6 "text-gray-600 mb-8"\cf0 \strokec4 >\cf5 \strokec5 Please\cf0 \strokec4  sign \cf2 \strokec2 in\cf0 \strokec4  to access the student organization platform</p>\
            <\cf5 \strokec5 Button\cf0 \strokec4  \
              onClick=\{handleLogin\}\
              className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3"\cf0 \strokec4 \
            >\
              \cf5 \strokec5 Sign\cf0 \strokec4  \cf2 \strokec2 in\cf0 \strokec4  \cf2 \strokec2 with\cf0 \strokec4  \cf5 \strokec5 Google\cf0 \strokec4 \
            </\cf5 \strokec5 Button\cf0 \strokec4 >\
          </div>\
        </div>\
      </div>\
    );\
  \}\
\
  \cf2 \strokec2 return\cf0 \strokec4  (\
    <div className=\cf6 \strokec6 "min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50"\cf0 \strokec4 >\
      <style>\{\cf6 \strokec6 `\cf0 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf6 \strokec6         .gradient-bg \{\cf0 \strokec4 \
\cf6 \strokec6           background: linear-gradient(135deg, #f3f4ff 0%, #ffffff 50%, #e8ebff 100%);\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .club-card \{\cf0 \strokec4 \
\cf6 \strokec6           background: rgba(255, 255, 255, 0.7);\cf0 \strokec4 \
\cf6 \strokec6           backdrop-filter: blur(10px);\cf0 \strokec4 \
\cf6 \strokec6           border: 1px solid rgba(255, 255, 255, 0.3);\cf0 \strokec4 \
\cf6 \strokec6           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .club-card:hover \{\cf0 \strokec4 \
\cf6 \strokec6           transform: translateY(-4px);\cf0 \strokec4 \
\cf6 \strokec6           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .sidebar-glass \{\cf0 \strokec4 \
\cf6 \strokec6           background: rgba(255, 255, 255, 0.8);\cf0 \strokec4 \
\cf6 \strokec6           backdrop-filter: blur(20px);\cf0 \strokec4 \
\cf6 \strokec6           border-right: 1px solid rgba(255, 255, 255, 0.2);\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .nav-item \{\cf0 \strokec4 \
\cf6 \strokec6           transition: all 0.2s ease;\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .nav-item:hover \{\cf0 \strokec4 \
\cf6 \strokec6           background: rgba(255, 107, 107, 0.1);\cf0 \strokec4 \
\cf6 \strokec6           transform: translateX(4px);\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6         \cf0 \strokec4 \
\cf6 \strokec6         .nav-item.active \{\cf0 \strokec4 \
\cf6 \strokec6           background: linear-gradient(90deg, #ff6b6b, #ff8a95);\cf0 \strokec4 \
\cf6 \strokec6           color: white;\cf0 \strokec4 \
\cf6 \strokec6         \}\cf0 \strokec4 \
\cf6 \strokec6       `\cf0 \strokec4 \}</style>\
\
      \{\cf7 \strokec7 /* Mobile Header */\cf0 \strokec4 \}\
      <div className=\cf6 \strokec6 "lg:hidden bg-white/90 backdrop-blur-md border-b border-white/20 px-4 py-3 sticky top-0 z-50"\cf0 \strokec4 >\
        <div className=\cf6 \strokec6 "flex items-center justify-between"\cf0 \strokec4 >\
          <\cf5 \strokec5 Button\cf0 \strokec4 \
            variant=\cf6 \strokec6 "ghost"\cf0 \strokec4 \
            size=\cf6 \strokec6 "icon"\cf0 \strokec4 \
            onClick=\{() => setSidebarOpen(\cf2 \strokec2 true\cf0 \strokec4 )\}\
            className=\cf6 \strokec6 "hover:bg-coral/10"\cf0 \strokec4 \
          >\
            <\cf5 \strokec5 Menu\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5"\cf0 \strokec4  />\
          </\cf5 \strokec5 Button\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\
            <div className=\cf6 \strokec6 "w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"\cf0 \strokec4 >\
              <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 text-white"\cf0 \strokec4  />\
            </div>\
            <span className=\cf6 \strokec6 "font-semibold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 ClubHub\cf0 \strokec4 </span>\
          </div>\
          \{user && (\
            <\cf5 \strokec5 DropdownMenu\cf0 \strokec4 >\
              <\cf5 \strokec5 DropdownMenuTrigger\cf0 \strokec4  asChild>\
                <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "ghost"\cf0 \strokec4  className=\cf6 \strokec6 "relative h-8 w-8 rounded-full"\cf0 \strokec4 >\
                  <\cf5 \strokec5 Avatar\cf0 \strokec4  className=\cf6 \strokec6 "h-8 w-8"\cf0 \strokec4 >\
                    <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs"\cf0 \strokec4 >\
                      \{user.full_name?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || user.email?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'U'\cf0 \strokec4 \}\
                    </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                  </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                </\cf5 \strokec5 Button\cf0 \strokec4 >\
              </\cf5 \strokec5 DropdownMenuTrigger\cf0 \strokec4 >\
              <\cf5 \strokec5 DropdownMenuContent\cf0 \strokec4  align=\cf6 \strokec6 "end"\cf0 \strokec4 >\
                <\cf5 \strokec5 DropdownMenuLabel\cf0 \strokec4 >\
                  <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\
                    \{getRoleIcon(user.role)\}\
                    \{getRoleLabel(user.role)\}\
                  </div>\
                </\cf5 \strokec5 DropdownMenuLabel\cf0 \strokec4 >\
                <\cf5 \strokec5 DropdownMenuSeparator\cf0 \strokec4  />\
                <\cf5 \strokec5 DropdownMenuItem\cf0 \strokec4  onClick=\{handleLogout\}>\
                  <\cf5 \strokec5 LogOut\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\
                  \cf5 \strokec5 Sign\cf0 \strokec4  \cf5 \strokec5 Out\cf0 \strokec4 \
                </\cf5 \strokec5 DropdownMenuItem\cf0 \strokec4 >\
              </\cf5 \strokec5 DropdownMenuContent\cf0 \strokec4 >\
            </\cf5 \strokec5 DropdownMenu\cf0 \strokec4 >\
          )\}\
        </div>\
      </div>\
\
      <div className=\cf6 \strokec6 "flex"\cf0 \strokec4 >\
        \{\cf7 \strokec7 /* Sidebar */\cf0 \strokec4 \}\
        <div className=\{\cf6 \strokec6 `fixed inset-y-0 left-0 z-50 w-64 sidebar-glass transform \cf0 \strokec4 $\{sidebarOpen ? \cf6 \strokec6 'translate-x-0'\cf0 \strokec4  : \cf6 \strokec6 '-translate-x-full'\cf0 \strokec4 \}\cf6 \strokec6  lg:translate-x-0 transition-transform duration-300 lg:static lg:inset-0`\cf0 \strokec4 \}>\
          <div className=\cf6 \strokec6 "flex flex-col h-full"\cf0 \strokec4 >\
            \{\cf7 \strokec7 /* Header */\cf0 \strokec4 \}\
            <div className=\cf6 \strokec6 "p-6 border-b border-white/20"\cf0 \strokec4 >\
              <div className=\cf6 \strokec6 "flex items-center justify-between"\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "flex items-center gap-3"\cf0 \strokec4 >\
                  <div className=\cf6 \strokec6 "w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg"\cf0 \strokec4 >\
                    <\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-5 h-5 text-white"\cf0 \strokec4  />\
                  </div>\
                  <div>\
                    <h1 className=\cf6 \strokec6 "text-xl font-bold text-gray-900"\cf0 \strokec4 >\cf5 \strokec5 ClubHub\cf0 \strokec4 </h1>\
                    <p className=\cf6 \strokec6 "text-xs text-gray-500"\cf0 \strokec4 >\cf5 \strokec5 Student\cf0 \strokec4  \cf5 \strokec5 Organizations\cf0 \strokec4 </p>\
                  </div>\
                </div>\
                <\cf5 \strokec5 Button\cf0 \strokec4 \
                  variant=\cf6 \strokec6 "ghost"\cf0 \strokec4 \
                  size=\cf6 \strokec6 "icon"\cf0 \strokec4 \
                  onClick=\{() => setSidebarOpen(\cf2 \strokec2 false\cf0 \strokec4 )\}\
                  className=\cf6 \strokec6 "lg:hidden"\cf0 \strokec4 \
                >\
                  <\cf5 \strokec5 X\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\
                </\cf5 \strokec5 Button\cf0 \strokec4 >\
              </div>\
            </div>\
\
            \{\cf7 \strokec7 /* Navigation */\cf0 \strokec4 \}\
            <div className=\cf6 \strokec6 "flex-1 py-6 px-4"\cf0 \strokec4 >\
              <nav className=\cf6 \strokec6 "space-y-2"\cf0 \strokec4 >\
                \{navigationItems.map((item) => (\
                  <\cf5 \strokec5 Link\cf0 \strokec4 \
                    key=\{item.name\}\
                    to=\{item.url\}\
                    className=\{\cf6 \strokec6 `nav-item flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all \cf0 \strokec4 $\{\
                      location.pathname === item.url\
                        ? \cf6 \strokec6 'active text-white shadow-lg'\cf0 \strokec4 \
                        : \cf6 \strokec6 'text-gray-700 hover:text-gray-900'\cf0 \strokec4 \
                    \}\cf6 \strokec6 `\cf0 \strokec4 \}\
                    onClick=\{() => setSidebarOpen(\cf2 \strokec2 false\cf0 \strokec4 )\}\
                  >\
                    <item.icon className=\cf6 \strokec6 "w-5 h-5"\cf0 \strokec4  />\
                    \{item.name\}\
                  </\cf5 \strokec5 Link\cf0 \strokec4 >\
                ))\}\
              </nav>\
            </div>\
\
            \{\cf7 \strokec7 /* User Profile */\cf0 \strokec4 \}\
            \{user && (\
              <div className=\cf6 \strokec6 "p-4 border-t border-white/20"\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "flex items-center gap-3 p-3 rounded-xl bg-white/50"\cf0 \strokec4 >\
                  <\cf5 \strokec5 Avatar\cf0 \strokec4  className=\cf6 \strokec6 "h-10 w-10"\cf0 \strokec4 >\
                    <\cf5 \strokec5 AvatarFallback\cf0 \strokec4  className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 text-white"\cf0 \strokec4 >\
                      \{user.full_name?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || user.email?.charAt(\cf8 \strokec8 0\cf0 \strokec4 ) || \cf6 \strokec6 'U'\cf0 \strokec4 \}\
                    </\cf5 \strokec5 AvatarFallback\cf0 \strokec4 >\
                  </\cf5 \strokec5 Avatar\cf0 \strokec4 >\
                  <div className=\cf6 \strokec6 "flex-1 min-w-0"\cf0 \strokec4 >\
                    <p className=\cf6 \strokec6 "text-sm font-medium text-gray-900 truncate"\cf0 \strokec4 >\
                      \{user.full_name || user.email\}\
                    </p>\
                    <div className=\cf6 \strokec6 "flex items-center gap-1 mt-1"\cf0 \strokec4 >\
                      \{getRoleIcon(user.role)\}\
                      <span className=\cf6 \strokec6 "text-xs text-gray-500"\cf0 \strokec4 >\{getRoleLabel(user.role)\}</span>\
                    </div>\
                  </div>\
                  <\cf5 \strokec5 DropdownMenu\cf0 \strokec4 >\
                    <\cf5 \strokec5 DropdownMenuTrigger\cf0 \strokec4  asChild>\
                      <\cf5 \strokec5 Button\cf0 \strokec4  variant=\cf6 \strokec6 "ghost"\cf0 \strokec4  size=\cf6 \strokec6 "icon"\cf0 \strokec4  className=\cf6 \strokec6 "h-8 w-8"\cf0 \strokec4 >\
                        <\cf5 \strokec5 UserCog\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4"\cf0 \strokec4  />\
                      </\cf5 \strokec5 Button\cf0 \strokec4 >\
                    </\cf5 \strokec5 DropdownMenuTrigger\cf0 \strokec4 >\
                    <\cf5 \strokec5 DropdownMenuContent\cf0 \strokec4  align=\cf6 \strokec6 "end"\cf0 \strokec4 >\
                      <\cf5 \strokec5 DropdownMenuItem\cf0 \strokec4  onClick=\{handleLogout\}>\
                        <\cf5 \strokec5 LogOut\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\
                        \cf5 \strokec5 Sign\cf0 \strokec4  \cf5 \strokec5 Out\cf0 \strokec4 \
                      </\cf5 \strokec5 DropdownMenuItem\cf0 \strokec4 >\
                    </\cf5 \strokec5 DropdownMenuContent\cf0 \strokec4 >\
                  </\cf5 \strokec5 DropdownMenu\cf0 \strokec4 >\
                </div>\
              </div>\
            )\}\
          </div>\
        </div>\
\
        \{\cf7 \strokec7 /* Main Content */\cf0 \strokec4 \}\
        <div className=\cf6 \strokec6 "flex-1 lg:ml-0"\cf0 \strokec4 >\
          <main className=\cf6 \strokec6 "min-h-screen"\cf0 \strokec4 >\
            \{children\}\
          </main>\
        </div>\
      </div>\
\
      \{\cf7 \strokec7 /* Mobile Sidebar Overlay */\cf0 \strokec4 \}\
      \{sidebarOpen && (\
        <div \
          className=\cf6 \strokec6 "fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"\cf0 \strokec4 \
          onClick=\{() => setSidebarOpen(\cf2 \strokec2 false\cf0 \strokec4 )\}\
        />\
      )\}\
    </div>\
  );\
\}\
\
}