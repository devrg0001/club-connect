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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState, useEffect \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ useLocation, useNavigate \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'react-router-dom'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/User'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Club\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Club'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 ClubMembership\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/ClubMembership'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Event\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Event'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Announcement\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '@/entities/Announcement'\cf0 \strokec4 ;\
\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Tabs\cf0 \strokec4 , \cf5 \strokec5 TabsContent\cf0 \strokec4 , \cf5 \strokec5 TabsList\cf0 \strokec4 , \cf5 \strokec5 TabsTrigger\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/tabs"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Loader2\cf0 \strokec4 , \cf5 \strokec5 Info\cf0 \strokec4 , \cf5 \strokec5 Users\cf0 \strokec4 , \cf5 \strokec5 Calendar\cf0 \strokec4 , \cf5 \strokec5 Megaphone\cf0 \strokec4 , \cf5 \strokec5 Shield\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 'lucide-react'\cf0 \strokec4 ;\
\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubHeader\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubHeader'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubAbout\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubAbout'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubMembers\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubMembers'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubEvents\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubEvents'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubAnnouncements\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubAnnouncements'\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 ClubAdmin\cf0 \strokec4  \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 '../components/club-detail/ClubAdmin'\cf0 \strokec4 ;\
\
\pard\pardeftab720\partightenfactor0
\cf7 \strokec7 // Helper function to create page URLs. This was missing and caused a runtime error.\cf0 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 const\cf0 \strokec4  createPageUrl = (pageName) => \{\
  \cf7 \strokec7 // A simple implementation for demonstration. In a real application,\cf0 \strokec4 \
  \cf7 \strokec7 // this would typically be more robust, potentially using a centralized\cf0 \strokec4 \
  \cf7 \strokec7 // route configuration or a dedicated routing utility.\cf0 \strokec4 \
  \cf2 \strokec2 return\cf0 \strokec4  \cf6 \strokec6 `/\cf0 \strokec4 $\{pageName.toLowerCase()\}\cf6 \strokec6 `\cf0 \strokec4 ;\
\};\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 ClubDetail\cf0 \strokec4 () \{\
  \cf2 \strokec2 const\cf0 \strokec4  location = useLocation();\
  \cf2 \strokec2 const\cf0 \strokec4  navigate = useNavigate();\
  \cf2 \strokec2 const\cf0 \strokec4  [club, setClub] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [user, setUser] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [memberships, setMemberships] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [events, setEvents] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [announcements, setAnnouncements] = useState([]);\
  \cf2 \strokec2 const\cf0 \strokec4  [isLoading, setIsLoading] = useState(\cf2 \strokec2 true\cf0 \strokec4 );\
  \
  \cf2 \strokec2 const\cf0 \strokec4  [isMember, setIsMember] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [isPending, setIsPending] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [isLeader, setIsLeader] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [isAdmin, setIsAdmin] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
  \cf2 \strokec2 const\cf0 \strokec4  [membershipId, setMembershipId] = useState(\cf2 \strokec2 null\cf0 \strokec4 );\
\
  \cf2 \strokec2 const\cf0 \strokec4  getClubId = () => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 URLSearchParams\cf0 \strokec4 (location.search).\cf2 \strokec2 get\cf0 \strokec4 (\cf6 \strokec6 'id'\cf0 \strokec4 );\
\
  useEffect(() => \{\
    loadData();\
  \}, [location.search]);\
\
  useEffect(() => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (user && club) \{\
      \cf7 \strokec7 // Reset flags before re-evaluating to prevent stale states\cf0 \strokec4 \
      setIsMember(\cf2 \strokec2 false\cf0 \strokec4 );\
      setIsPending(\cf2 \strokec2 false\cf0 \strokec4 );\
      setIsLeader(\cf2 \strokec2 false\cf0 \strokec4 );\
      setIsAdmin(\cf2 \strokec2 false\cf0 \strokec4 );\
      setMembershipId(\cf2 \strokec2 null\cf0 \strokec4 );\
\
      \cf2 \strokec2 if\cf0 \strokec4  (user.role === \cf6 \strokec6 'admin'\cf0 \strokec4 ) \{\
        setIsAdmin(\cf2 \strokec2 true\cf0 \strokec4 );\
        setIsLeader(\cf2 \strokec2 true\cf0 \strokec4 ); \cf7 \strokec7 // Admins have leader privileges\cf0 \strokec4 \
      \}\
      \cf2 \strokec2 const\cf0 \strokec4  userMembership = memberships.find(m => m.user_email === user.email);\
      \cf2 \strokec2 if\cf0 \strokec4  (userMembership) \{\
        setMembershipId(userMembership.id);\
        \cf2 \strokec2 if\cf0 \strokec4  (userMembership.status === \cf6 \strokec6 'approved'\cf0 \strokec4 ) \{\
          setIsMember(\cf2 \strokec2 true\cf0 \strokec4 );\
          \cf2 \strokec2 const\cf0 \strokec4  leaderRoles = [\cf6 \strokec6 'president'\cf0 \strokec4 , \cf6 \strokec6 'vice_president'\cf0 \strokec4 , \cf6 \strokec6 'officer'\cf0 \strokec4 , \cf6 \strokec6 'treasurer'\cf0 \strokec4 , \cf6 \strokec6 'secretary'\cf0 \strokec4 ];\
          \cf2 \strokec2 if\cf0 \strokec4  (leaderRoles.includes(userMembership.role)) \{\
            setIsLeader(\cf2 \strokec2 true\cf0 \strokec4 );\
          \}\
        \} \cf2 \strokec2 else\cf0 \strokec4  \cf2 \strokec2 if\cf0 \strokec4  (userMembership.status === \cf6 \strokec6 'pending'\cf0 \strokec4 ) \{\
          setIsPending(\cf2 \strokec2 true\cf0 \strokec4 );\
        \}\
      \}\
      \cf7 \strokec7 // If no membership found, isMember, isPending, isLeader (if not admin) remain false as reset above.\cf0 \strokec4 \
    \}\
  \}, [user, club, memberships]);\
\
  \cf2 \strokec2 const\cf0 \strokec4  loadData = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    setIsLoading(\cf2 \strokec2 true\cf0 \strokec4 );\
    \cf2 \strokec2 const\cf0 \strokec4  clubId = getClubId();\
    \cf2 \strokec2 if\cf0 \strokec4  (!clubId) \{\
      navigate(\cf6 \strokec6 '/Clubs'\cf0 \strokec4 ); \cf7 \strokec7 // Direct navigation for missing ID, assuming this is correct\cf0 \strokec4 \
      \cf2 \strokec2 return\cf0 \strokec4 ;\
    \}\
    \
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  [currentUser, clubData, clubMemberships, clubEvents, clubAnnouncements] = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Promise\cf0 \strokec4 .all([\
        \cf5 \strokec5 User\cf0 \strokec4 .me(),\
        \cf5 \strokec5 Club\cf0 \strokec4 .\cf2 \strokec2 get\cf0 \strokec4 (clubId),\
        \cf5 \strokec5 ClubMembership\cf0 \strokec4 .filter(\{ club_id: clubId \}),\
        \cf5 \strokec5 Event\cf0 \strokec4 .filter(\{ club_id: clubId \}),\
        \cf5 \strokec5 Announcement\cf0 \strokec4 .filter(\{ club_id: clubId \})\
      ]);\
\
      setUser(currentUser);\
      setClub(clubData);\
      setMemberships(clubMemberships);\
      setEvents(clubEvents.sort((a,b) => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.start_date) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.start_date)));\
      setAnnouncements(clubAnnouncements.sort((a,b) => \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (b.created_date) - \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 (a.created_date)));\
\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error loading club details:"\cf0 \strokec4 , error);\
      \cf7 \strokec7 // Ensure createPageUrl is defined for navigation on error\cf0 \strokec4 \
      navigate(createPageUrl(\cf6 \strokec6 "Clubs"\cf0 \strokec4 ));\
    \} \cf2 \strokec2 finally\cf0 \strokec4  \{\
      setIsLoading(\cf2 \strokec2 false\cf0 \strokec4 );\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleJoin = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (!user || !club) \cf2 \strokec2 return\cf0 \strokec4 ;\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf7 \strokec7 // For simplicity, direct approval. In a real app,\cf0 \strokec4 \
      \cf7 \strokec7 // clubs might require admin approval for joining.\cf0 \strokec4 \
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .create(\{\
        club_id: club.id,\
        user_email: user.email,\
        user_name: user.full_name || user.email, \cf7 \strokec7 // Use full_name if available\cf0 \strokec4 \
        status: \cf6 \strokec6 'approved'\cf0 \strokec4 , \cf7 \strokec7 // Or 'pending' if approval is required\cf0 \strokec4 \
        join_date: \cf2 \strokec2 new\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4 ().toISOString().split(\cf6 \strokec6 'T'\cf0 \strokec4 )[\cf8 \strokec8 0\cf0 \strokec4 ],\
      \});\
      \cf2 \strokec2 await\cf0 \strokec4  loadData(); \cf7 \strokec7 // Refresh data to reflect new membership\cf0 \strokec4 \
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 'Error joining club:'\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleLeave = \cf2 \strokec2 async\cf0 \strokec4  () => \{\
    \cf2 \strokec2 if\cf0 \strokec4  (!membershipId) \cf2 \strokec2 return\cf0 \strokec4 ; \cf7 \strokec7 // Cannot leave if not a member or pending\cf0 \strokec4 \
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 ClubMembership\cf0 \strokec4 .\cf2 \strokec2 delete\cf0 \strokec4 (membershipId);\
      \cf2 \strokec2 await\cf0 \strokec4  loadData(); \cf7 \strokec7 // Refresh data to reflect membership change\cf0 \strokec4 \
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 'Error leaving club:'\cf0 \strokec4 , error);\
    \}\
  \};\
\
  \cf2 \strokec2 if\cf0 \strokec4  (isLoading) \{\
    \cf2 \strokec2 return\cf0 \strokec4  <div className=\cf6 \strokec6 "flex justify-center items-center h-screen"\cf0 \strokec4 ><\cf5 \strokec5 Loader2\cf0 \strokec4  className=\cf6 \strokec6 "w-8 h-8 animate-spin"\cf0 \strokec4  /></div>;\
  \}\
\
  \cf2 \strokec2 if\cf0 \strokec4  (!club) \{\
    \cf2 \strokec2 return\cf0 \strokec4  <div className=\cf6 \strokec6 "text-center p-8"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4  not found.</div>;\
  \}\
\
  \cf2 \strokec2 return\cf0 \strokec4  (\
    <div className=\cf6 \strokec6 "gradient-bg min-h-screen"\cf0 \strokec4 >\
      <\cf5 \strokec5 ClubHeader\cf0 \strokec4  \
        club=\{club\}\
        isMember=\{isMember\}\
        isPending=\{isPending\}\
        isLeader=\{isLeader\}\
        onJoin=\{handleJoin\}\
        onLeave=\{handleLeave\}\
      />\
      <div className=\cf6 \strokec6 "p-4 md:p-8"\cf0 \strokec4 >\
        <\cf5 \strokec5 Tabs\cf0 \strokec4  defaultValue=\cf6 \strokec6 "about"\cf0 \strokec4  className=\cf6 \strokec6 "max-w-5xl mx-auto"\cf0 \strokec4 >\
          <\cf5 \strokec5 TabsList\cf0 \strokec4  className=\cf6 \strokec6 "grid w-full grid-cols-3 md:grid-cols-5 bg-white/70"\cf0 \strokec4 >\
            <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "about"\cf0 \strokec4 ><\cf5 \strokec5 Info\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 About\cf0 \strokec4 </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\
            <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "members"\cf0 \strokec4 ><\cf5 \strokec5 Users\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Members\cf0 \strokec4 </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\
            <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "events"\cf0 \strokec4 ><\cf5 \strokec5 Calendar\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Events\cf0 \strokec4 </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\
            <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "announcements"\cf0 \strokec4 ><\cf5 \strokec5 Megaphone\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Announcements\cf0 \strokec4 </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\
            \{isAdmin && <\cf5 \strokec5 TabsTrigger\cf0 \strokec4  value=\cf6 \strokec6 "admin"\cf0 \strokec4 ><\cf5 \strokec5 Shield\cf0 \strokec4  className=\cf6 \strokec6 "w-4 h-4 mr-2"\cf0 \strokec4  />\cf5 \strokec5 Admin\cf0 \strokec4 </\cf5 \strokec5 TabsTrigger\cf0 \strokec4 >\}\
          </\cf5 \strokec5 TabsList\cf0 \strokec4 >\
          \
          <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "about"\cf0 \strokec4  className=\cf6 \strokec6 "mt-6"\cf0 \strokec4 >\
            <\cf5 \strokec5 ClubAbout\cf0 \strokec4  club=\{club\} />\
          </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\
          <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "members"\cf0 \strokec4  className=\cf6 \strokec6 "mt-6"\cf0 \strokec4 >\
            <\cf5 \strokec5 ClubMembers\cf0 \strokec4  \
              clubId=\{club.id\} \
              isLeader=\{isLeader\}\
              onRefresh=\{loadData\}\
            />\
          </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\
          <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "events"\cf0 \strokec4  className=\cf6 \strokec6 "mt-6"\cf0 \strokec4 >\
            <\cf5 \strokec5 ClubEvents\cf0 \strokec4  \
              clubId=\{club.id\}\
              clubName=\{club.name\}\
              events=\{events\}\
              isLeader=\{isLeader\} \cf7 \strokec7 // This prop enables event creation/editing within ClubEvents\cf0 \strokec4 \
              onRefresh=\{loadData\} \cf7 \strokec7 // This function is called after an event is created/modified/deleted to refresh the list\cf0 \strokec4 \
            />\
          </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\
          <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "announcements"\cf0 \strokec4  className=\cf6 \strokec6 "mt-6"\cf0 \strokec4 >\
            <\cf5 \strokec5 ClubAnnouncements\cf0 \strokec4  \
              clubId=\{club.id\}\
              announcements=\{announcements\}\
              isLeader=\{isLeader\}\
              onRefresh=\{loadData\}\
            />\
          </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\
          \{isAdmin && (\
            <\cf5 \strokec5 TabsContent\cf0 \strokec4  value=\cf6 \strokec6 "admin"\cf0 \strokec4  className=\cf6 \strokec6 "mt-6"\cf0 \strokec4 >\
              <\cf5 \strokec5 ClubAdmin\cf0 \strokec4  club=\{club\} onRefresh=\{loadData\} />\
            </\cf5 \strokec5 TabsContent\cf0 \strokec4 >\
          )\}\
        </\cf5 \strokec5 Tabs\cf0 \strokec4 >\
      </div>\
    </div>\
  );\
\}\
\
}