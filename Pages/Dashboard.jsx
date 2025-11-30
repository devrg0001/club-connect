{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue255;\red255\green255\blue254;\red0\green0\blue0;
\red14\green110\blue109;\red144\green1\blue18;\red19\green118\blue70;\red15\green112\blue1;\red191\green28\blue37;
}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c100000;\cssrgb\c100000\c100000\c99608;\cssrgb\c0\c0\c0;
\cssrgb\c0\c50196\c50196;\cssrgb\c63922\c8235\c8235;\cssrgb\c3529\c52549\c34510;\cssrgb\c0\c50196\c0;\cssrgb\c80392\c19216\c19216;
}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Club"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Event\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Event"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubMembership"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubApplication\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/ClubApplication"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 BudgetRequest\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/BudgetRequest"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Card\cf0 \strokec4 , \cf5 \strokec5 CardContent\cf0 \strokec4 , \cf5 \strokec5 CardHeader\cf0 \strokec4 , \cf5 \strokec5 CardTitle\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/card"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Badge\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/badge"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \
  \cf5 \strokec5 Users\cf0 \strokec4 , \
  \cf5 \strokec5 Calendar\cf0 \strokec4 , \
  \cf5 \strokec5 FileText\cf0 \strokec4 , \
  \cf5 \strokec5 DollarSign\cf0 \strokec4 , \
  \cf5 \strokec5 TrendingUp\cf0 \strokec4 ,\
  \cf5 \strokec5 Clock\cf0 \strokec4 ,\
  \cf5 \strokec5 CheckCircle\cf0 \strokec4 ,\
  \cf5 \strokec5 AlertCircle\cf0 \strokec4 ,\
  \cf5 \strokec5 Star\cf0 \strokec4 ,\
  \cf5 \strokec5 Award\cf0 \strokec4 ,\
  \cf5 \strokec5 Target\cf0 \strokec4 \
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "lucide-react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Link\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react-router-dom"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ createPageUrl \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/utils"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ format \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "date-fns"\cf0 \strokec4 ;\
\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 StatsCard\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/dashboard/StatsCard"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 QuickActions\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/dashboard/QuickActions"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 RecentActivity\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/dashboard/RecentActivity"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 UpcomingEvents\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "../components/dashboard/UpcomingEvents"\cf0 \strokec4 ;\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 Dashboard\cf0 \strokec4 () \{\
  \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [stats, setStats] = useState(\{\
    totalClubs: \cf7 \strokec7 0\cf0 \strokec4 ,\
    myClubs: \cf7 \strokec7 0\cf0 \strokec4 ,\
    upcomingEvents: \cf7 \strokec7 0\cf0 \strokec4 ,\
    pendingApplications: \cf7 \strokec7 0\cf0 \strokec4 ,\
    pendingBudgetRequests: \cf7 \strokec7 0\cf0 \strokec4 \
  \});\
  \cf2 \strokec2 const\cf0 \strokec4  [upcomingEvents, setUpcomingEvents] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [recentActivity, setRecentActivity] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\
\
  useEffect(() => \{\
    loadDashboardData();\
  \}, []);\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadDashboardData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  currentUser = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\
      setUser(currentUser);\
\
      \cf8 \strokec8 // Load stats based on user role\cf0 \strokec4 \
      \cf2 \strokec2 await\cf0 \strokec4  loadStats(currentUser);\
      \cf2 \strokec2 await\cf0 \strokec4  loadUpcomingEvents(currentUser);\
      \cf2 \strokec2 await\cf0 \strokec4  loadRecentActivity(currentUser);\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading dashboard data:"\cf0 \strokec4 , error);\
      \cf8 \strokec8 // If user is not logged in, they might be redirected by User.me() implicitly\cf0 \strokec4 \
      \cf8 \strokec8 // or we can handle it gracefully. For now, we log the error.\cf0 \strokec4 \
    \} \cf2 \strokec2 finally\cf0 \strokec4  \{\
      setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadStats = \cf2 \strokec2 async\cf0 \strokec4  (currentUser) => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  clubs = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Club\cf0 \strokec4 .list();\
      \cf2 \strokec2 const\cf0 \strokec4  events = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .list();\
      \
      \cf2 \strokec2 let\cf0 \strokec4  myClubs = \cf7 \strokec7 0\cf0 \strokec4 ;\
      \cf2 \strokec2 let\cf0 \strokec4  pendingApplications = \cf7 \strokec7 0\cf0 \strokec4 ;\
      \cf2 \strokec2 let\cf0 \strokec4  pendingBudgetRequests = \cf7 \strokec7 0\cf0 \strokec4 ;\
\
      \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  applications = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ status: \cf6 \strokec6 'pending_admin'\cf0 \strokec4  \});\
        \cf2 \strokec2 const\cf0 \strokec4  budgetRequests = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 BudgetRequest\cf0 \strokec4 .filter(\{ status: \cf6 \strokec6 'pending'\cf0 \strokec4  \});\
        pendingApplications = applications.length;\
        pendingBudgetRequests = budgetRequests.length;\
      \} \cf2 \strokec2 else\cf0 \strokec4  \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  applications = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ \
          proposed_advisor_email: currentUser.email, \
          status: \cf6 \strokec6 'pending_advisor'\cf0 \strokec4  \
        \});\
        pendingApplications = applications.length;\
      \} \cf2 \strokec2 else\cf0 \strokec4  \{ \cf8 \strokec8 // Student role or other users\cf0 \strokec4 \
        \cf2 \strokec2 const\cf0 \strokec4  memberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ \
          user_email: currentUser.email, \
          status: \cf6 \strokec6 'approved'\cf0 \strokec4  \
        \});\
        myClubs = memberships.length;\
      \}\
\
      \cf2 \strokec2 const\cf0 \strokec4  today = \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ();\
      \cf2 \strokec2 const\cf0 \strokec4  upcomingEvents = events.filter(event => \
        \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date) > today\
      ).length;\
\
      setStats(\{\
        totalClubs: clubs.filter(club => club.status === \cf6 \strokec6 'active'\cf0 \strokec4 ).length,\
        myClubs,\
        upcomingEvents,\
        pendingApplications,\
        pendingBudgetRequests\
      \});\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading stats:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadUpcomingEvents = \cf2 \strokec2 async\cf0 \strokec4  (currentUser) => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  events = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .list();\
      \cf2 \strokec2 const\cf0 \strokec4  today = \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ();\
      \
      \cf2 \strokec2 let\cf0 \strokec4  relevantEvents = events.filter(event => \
        \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (event.start_date) > today\
      ).sort((a, b) => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.start_date) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.start_date));\
\
      \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'student'\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  memberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ \
          user_email: currentUser.email, \
          status: \cf6 \strokec6 'approved'\cf0 \strokec4  \
        \});\
        \cf2 \strokec2 const\cf0 \strokec4  myClubIds = memberships.map(m => m.club_id);\
        relevantEvents = relevantEvents.filter(event => \
          myClubIds.includes(event.club_id)\
        );\
      \}\
\
      setUpcomingEvents(relevantEvents.slice(\cf7 \strokec7 0\cf0 \strokec4 , \cf7 \strokec7 5\cf0 \strokec4 ));\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading upcoming events:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadRecentActivity = \cf2 \strokec2 async\cf0 \strokec4  (currentUser) => \{\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  activities = [];\
      \
      \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  recentApplications = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .list(\cf6 \strokec6 '-created_date'\cf0 \strokec4 , \cf7 \strokec7 3\cf0 \strokec4 );\
        \cf2 \strokec2 const\cf0 \strokec4  recentBudgetRequests = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 BudgetRequest\cf0 \strokec4 .list(\cf6 \strokec6 '-created_date'\cf0 \strokec4 , \cf7 \strokec7 3\cf0 \strokec4 );\
        \
        recentApplications.forEach(app => \{\
          activities.push(\{\
            type: \cf6 \strokec6 'application'\cf0 \strokec4 ,\
            title: \cf6 \strokec6 `New club application: \cf0 \strokec4 $\{app.club_name\}\cf6 \strokec6 `\cf0 \strokec4 ,\
            time: app.created_date,\
            status: app.status,\
            icon: \cf5 \strokec5 FileText\cf0 \strokec4 \
          \});\
        \});\
\
        recentBudgetRequests.forEach(req => \{\
          activities.push(\{\
            type: \cf6 \strokec6 'budget'\cf0 \strokec4 ,\
            title: \cf6 \strokec6 `Budget request: \cf9 \strokec9 $\cf0 \strokec4 $\{req.requested_amount\}\cf6 \strokec6 `\cf0 \strokec4 ,\
            time: req.created_date,\
            status: req.status,\
            icon: \cf5 \strokec5 DollarSign\cf0 \strokec4 \
          \});\
        \});\
      \} \cf2 \strokec2 else\cf0 \strokec4  \cf2 \strokec2 if\cf0 \strokec4  (currentUser.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) \{\
        \cf2 \strokec2 const\cf0 \strokec4  applications = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubApplication\cf0 \strokec4 .filter(\{ \
          proposed_advisor_email: currentUser.email \
        \});\
        \
        applications.forEach(app => \{\
          activities.push(\{\
            type: \cf6 \strokec6 'advisor_request'\cf0 \strokec4 ,\
            title: \cf6 \strokec6 `Advisor request for \cf0 \strokec4 $\{app.club_name\}\cf6 \strokec6 `\cf0 \strokec4 ,\
            time: app.created_date,\
            status: app.status,\
            icon: \cf5 \strokec5 Award\cf0 \strokec4 \
          \});\
        \});\
      \} \cf2 \strokec2 else\cf0 \strokec4  \{ \cf8 \strokec8 // Student role or other users\cf0 \strokec4 \
        \cf2 \strokec2 const\cf0 \strokec4  memberships = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ \
          user_email: currentUser.email \
        \});\
        \
        memberships.forEach(membership => \{\
          activities.push(\{\
            type: \cf6 \strokec6 'membership'\cf0 \strokec4 ,\
            title: \cf6 \strokec6 `Membership application`\cf0 \strokec4 ,\
            time: membership.created_date,\
            status: membership.status,\
            icon: \cf5 \strokec5 Users\cf0 \strokec4 \
          \});\
        \});\
      \}\
\
      \cf8 \strokec8 // Sort by time and take most recent\cf0 \strokec4 \
      activities.sort((a, b) => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.time) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.time));\
      setRecentActivity(activities.slice(\cf7 \strokec7 0\cf0 \strokec4 , \cf7 \strokec7 5\cf0 \strokec4 ));\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading recent activity:"\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\
    \cf2 \strokec2 return\cf0 \strokec4  (\
      <div className=\cf6 \strokec6 "p-8 space-y-6"\cf0 \strokec4 >\
        <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"\cf0 \strokec4 >\
          \{[...\cf5 \strokec5 Array\cf0 \strokec4 (\cf7 \strokec7 4\cf0 \strokec4 )].map((_, i) => (\
            <\cf5 \strokec5 Card\cf0 \strokec4  key=\{i\} className=\cf6 \strokec6 "animate-pulse"\cf0 \strokec4 >\
              <\cf5 \strokec5 CardContent\cf0 \strokec4  className=\cf6 \strokec6 "p-6"\cf0 \strokec4 >\
                <div className=\cf6 \strokec6 "h-4 bg-gray-200 rounded w-3/4 mb-2"\cf0 \strokec4 ></div>\
                <div className=\cf6 \strokec6 "h-8 bg-gray-200 rounded w-1/2"\cf0 \strokec4 ></div>\
              </\cf5 \strokec5 CardContent\cf0 \strokec4 >\
            </\cf5 \strokec5 Card\cf0 \strokec4 >\
          ))\}\
        </div>\
      </div>\
    );\
  \}\
\
  \cf2 \strokec2 const\cf0 \strokec4  getStatsForRole = () => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (user.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\
      \cf2 \strokec2 return\cf0 \strokec4  [\
        \{ title: \cf6 \strokec6 "Total Clubs"\cf0 \strokec4 , value: stats.totalClubs, icon: \cf5 \strokec5 Users\cf0 \strokec4 , color: \cf6 \strokec6 "bg-blue-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+12%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Pending Applications"\cf0 \strokec4 , value: stats.pendingApplications, icon: \cf5 \strokec5 FileText\cf0 \strokec4 , color: \cf6 \strokec6 "bg-orange-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+3%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Budget Requests"\cf0 \strokec4 , value: stats.pendingBudgetRequests, icon: \cf5 \strokec5 DollarSign\cf0 \strokec4 , color: \cf6 \strokec6 "bg-green-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+5%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Upcoming Events"\cf0 \strokec4 , value: stats.upcomingEvents, icon: \cf5 \strokec5 Calendar\cf0 \strokec4 , color: \cf6 \strokec6 "bg-purple-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+8%"\cf0 \strokec4  \}\
      ];\
    \} \cf2 \strokec2 else\cf0 \strokec4  \cf2 \strokec2 if\cf0 \strokec4  (user.role === \cf6 \strokec6 'teacher'\cf0 \strokec4 ) \{\
      \cf2 \strokec2 return\cf0 \strokec4  [\
        \{ title: \cf6 \strokec6 "Total Clubs"\cf0 \strokec4 , value: stats.totalClubs, icon: \cf5 \strokec5 Users\cf0 \strokec4 , color: \cf6 \strokec6 "bg-blue-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+12%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Advisor Requests"\cf0 \strokec4 , value: stats.pendingApplications, icon: \cf5 \strokec5 Award\cf0 \strokec4 , color: \cf6 \strokec6 "bg-orange-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+2%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Upcoming Events"\cf0 \strokec4 , value: stats.upcomingEvents, icon: \cf5 \strokec5 Calendar\cf0 \strokec4 , color: \cf6 \strokec6 "bg-purple-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+8%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Active Students"\cf0 \strokec4 , value: \cf6 \strokec6 "142"\cf0 \strokec4 , icon: \cf5 \strokec5 Target\cf0 \strokec4 , color: \cf6 \strokec6 "bg-green-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+15%"\cf0 \strokec4  \}\
      ];\
    \} \cf2 \strokec2 else\cf0 \strokec4  \{ \cf8 \strokec8 // Student role or default\cf0 \strokec4 \
      \cf2 \strokec2 return\cf0 \strokec4  [\
        \{ title: \cf6 \strokec6 "My Clubs"\cf0 \strokec4 , value: stats.myClubs, icon: \cf5 \strokec5 Users\cf0 \strokec4 , color: \cf6 \strokec6 "bg-blue-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+1%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Upcoming Events"\cf0 \strokec4 , value: stats.upcomingEvents, icon: \cf5 \strokec5 Calendar\cf0 \strokec4 , color: \cf6 \strokec6 "bg-purple-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+3%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "Total Clubs"\cf0 \strokec4 , value: stats.totalClubs, icon: \cf5 \strokec5 Star\cf0 \strokec4 , color: \cf6 \strokec6 "bg-orange-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+12%"\cf0 \strokec4  \},\
        \{ title: \cf6 \strokec6 "My Contributions"\cf0 \strokec4 , value: \cf6 \strokec6 "24h"\cf0 \strokec4 , icon: \cf5 \strokec5 TrendingUp\cf0 \strokec4 , color: \cf6 \strokec6 "bg-green-500"\cf0 \strokec4 , trend: \cf6 \strokec6 "+5h"\cf0 \strokec4  \}\
      ];\
    \}\
  \};\
\
  \cf2 \strokec2 return\cf0 \strokec4  (\
    <div className=\cf6 \strokec6 "p-4 md:p-8 space-y-8 gradient-bg min-h-screen"\cf0 \strokec4 >\
      <div className=\cf6 \strokec6 "max-w-7xl mx-auto"\cf0 \strokec4 >\
        \{\cf8 \strokec8 /* Header */\cf0 \strokec4 \}\
        <div className=\cf6 \strokec6 "mb-8"\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "flex items-center justify-between"\cf0 \strokec4 >\
            <div>\
              <h1 className=\cf6 \strokec6 "text-3xl font-bold text-gray-900 mb-2"\cf0 \strokec4 >\
                \cf5 \strokec5 Welcome\cf0 \strokec4  back, \{user?.full_name?.split(\cf6 \strokec6 ' '\cf0 \strokec4 )[\cf7 \strokec7 0\cf0 \strokec4 ] || user?.email?.split(\cf6 \strokec6 '@'\cf0 \strokec4 )[\cf7 \strokec7 0\cf0 \strokec4 ]\}!\
              </h1>\
              <p className=\cf6 \strokec6 "text-gray-600"\cf0 \strokec4 >\
                \{user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  && \cf6 \strokec6 "Manage your student organizations and oversee all club activities."\cf0 \strokec4 \}\
                \{user?.role === \cf6 \strokec6 'teacher'\cf0 \strokec4  && \cf6 \strokec6 "Review advisor requests and stay updated on club activities."\cf0 \strokec4 \}\
                \{user?.role === \cf6 \strokec6 'student'\cf0 \strokec4  && \cf6 \strokec6 "Stay connected with your clubs and discover new opportunities."\cf0 \strokec4 \}\
              </p>\
            </div>\
            <div className=\cf6 \strokec6 "flex items-center gap-2"\cf0 \strokec4 >\
              <\cf5 \strokec5 Badge\cf0 \strokec4  variant=\cf6 \strokec6 "secondary"\cf0 \strokec4  className=\cf6 \strokec6 "bg-white/70 text-gray-700"\cf0 \strokec4 >\
                \{user?.role === \cf6 \strokec6 'admin'\cf0 \strokec4  && \cf6 \strokec6 "Super Admin"\cf0 \strokec4 \}\
                \{user?.role === \cf6 \strokec6 'teacher'\cf0 \strokec4  && \cf6 \strokec6 "Teacher"\cf0 \strokec4 \}\
                \{user?.role === \cf6 \strokec6 'student'\cf0 \strokec4  && \cf6 \strokec6 "Student"\cf0 \strokec4 \}\
              </\cf5 \strokec5 Badge\cf0 \strokec4 >\
            </div>\
          </div>\
        </div>\
\
        \{\cf8 \strokec8 /* Stats Cards */\cf0 \strokec4 \}\
        <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"\cf0 \strokec4 >\
          \{getStatsForRole().map((stat, index) => (\
            <\cf5 \strokec5 StatsCard\cf0 \strokec4  key=\{index\} \{...stat\} />\
          ))\}\
        </div>\
\
        \{\cf8 \strokec8 /* Quick Actions */\cf0 \strokec4 \}\
        <\cf5 \strokec5 QuickActions\cf0 \strokec4  userRole=\{user?.role\} />\
\
        \{\cf8 \strokec8 /* Main Content Grid */\cf0 \strokec4 \}\
        <div className=\cf6 \strokec6 "grid lg:grid-cols-3 gap-8"\cf0 \strokec4 >\
          \{\cf8 \strokec8 /* Recent Activity */\cf0 \strokec4 \}\
          <div className=\cf6 \strokec6 "lg:col-span-2"\cf0 \strokec4 >\
            <\cf5 \strokec5 RecentActivity\cf0 \strokec4  activities=\{recentActivity\} userRole=\{user?.role\} />\
          </div>\
\
          \{\cf8 \strokec8 /* Upcoming Events */\cf0 \strokec4 \}\
          <div>\
            <\cf5 \strokec5 UpcomingEvents\cf0 \strokec4  events=\{upcomingEvents\} />\
          </div>\
        </div>\
      </div>\
    </div>\
  );\
\}\
\
}