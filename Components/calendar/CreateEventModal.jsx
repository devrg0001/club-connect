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
\outl0\strokewidth0 \strokec2 import\cf0 \strokec4  \cf5 \strokec5 React\cf0 \strokec4 , \{ useState \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "react"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Event\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/Event"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 User\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/entities/User"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Button\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/button"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Input\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/input"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Label\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/label"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Textarea\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/textarea"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{ \cf5 \strokec5 Select\cf0 \strokec4 , \cf5 \strokec5 SelectContent\cf0 \strokec4 , \cf5 \strokec5 SelectItem\cf0 \strokec4 , \cf5 \strokec5 SelectTrigger\cf0 \strokec4 , \cf5 \strokec5 SelectValue\cf0 \strokec4  \} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/select"\cf0 \strokec4 ;\
\cf2 \strokec2 import\cf0 \strokec4  \{\
  \cf5 \strokec5 Dialog\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogContent\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogHeader\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogTitle\cf0 \strokec4 ,\
  \cf5 \strokec5 DialogFooter\cf0 \strokec4 ,\
\} \cf2 \strokec2 from\cf0 \strokec4  \cf6 \strokec6 "@/components/ui/dialog"\cf0 \strokec4 ;\
\
\cf2 \strokec2 export\cf0 \strokec4  \cf2 \strokec2 default\cf0 \strokec4  \cf2 \strokec2 function\cf0 \strokec4  \cf5 \strokec5 CreateEventModal\cf0 \strokec4 (\{ onClose, onSuccess, clubs, defaultClubId \}) \{\
  \cf2 \strokec2 const\cf0 \strokec4  [formData, setFormData] = useState(\{\
    title: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    description: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    club_id: defaultClubId || \cf6 \strokec6 ""\cf0 \strokec4 ,\
    start_date: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    end_date: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    location: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    event_type: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    max_attendees: \cf6 \strokec6 ""\cf0 \strokec4 ,\
    registration_required: \cf2 \strokec2 false\cf0 \strokec4 ,\
    registration_deadline: \cf6 \strokec6 ""\cf0 \strokec4 \
  \});\
  \cf2 \strokec2 const\cf0 \strokec4  [isSubmitting, setIsSubmitting] = useState(\cf2 \strokec2 false\cf0 \strokec4 );\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleSubmit = \cf2 \strokec2 async\cf0 \strokec4  (e) => \{\
    e.preventDefault();\
    setIsSubmitting(\cf2 \strokec2 true\cf0 \strokec4 );\
\
    \cf2 \strokec2 try\cf0 \strokec4  \{\
      \cf2 \strokec2 const\cf0 \strokec4  user = \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 User\cf0 \strokec4 .me();\
      \
      \cf2 \strokec2 await\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 .create(\{\
        ...formData,\
        max_attendees: parseInt(formData.max_attendees) || \cf2 \strokec2 null\cf0 \strokec4 ,\
        contact_person: user.id\
      \});\
\
      onSuccess();\
    \} \cf2 \strokec2 catch\cf0 \strokec4  (error) \{\
      console.error(\cf6 \strokec6 "Error creating event:"\cf0 \strokec4 , error);\
    \} \cf2 \strokec2 finally\cf0 \strokec4  \{\
      setIsSubmitting(\cf2 \strokec2 false\cf0 \strokec4 );\
    \}\
  \};\
\
  \cf2 \strokec2 const\cf0 \strokec4  handleChange = (field, value) => \{\
    setFormData(prev => (\{\
      ...prev,\
      [field]: value\
    \}));\
  \};\
\
  \cf2 \strokec2 return\cf0 \strokec4  (\
    <\cf5 \strokec5 Dialog\cf0 \strokec4  open=\{\cf2 \strokec2 true\cf0 \strokec4 \} onOpenChange=\{onClose\}>\
      <\cf5 \strokec5 DialogContent\cf0 \strokec4  className=\cf6 \strokec6 "max-w-2xl"\cf0 \strokec4 >\
        <\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
          <\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\cf5 \strokec5 Create\cf0 \strokec4  \cf5 \strokec5 New\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 </\cf5 \strokec5 DialogTitle\cf0 \strokec4 >\
        </\cf5 \strokec5 DialogHeader\cf0 \strokec4 >\
        \
        <form onSubmit=\{handleSubmit\} className=\cf6 \strokec6 "space-y-4"\cf0 \strokec4 >\
          <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "title"\cf0 \strokec4 >\cf5 \strokec5 Event\cf0 \strokec4  \cf5 \strokec5 Title\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Input\cf0 \strokec4 \
                id=\cf6 \strokec6 "title"\cf0 \strokec4 \
                value=\{formData.title\}\
                onChange=\{(e) => handleChange(\cf6 \strokec6 'title'\cf0 \strokec4 , e.target.value)\}\
                placeholder=\cf6 \strokec6 "Enter event title"\cf0 \strokec4 \
                required\
              />\
            </div>\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "event_type"\cf0 \strokec4 >\cf5 \strokec5 Event\cf0 \strokec4  \cf5 \strokec5 Type\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Select\cf0 \strokec4  value=\{formData.event_type\} onValueChange=\{(value) => handleChange(\cf6 \strokec6 'event_type'\cf0 \strokec4 , value)\}>\
                <\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select event type"\cf0 \strokec4  />\
                </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "meeting"\cf0 \strokec4 >\cf5 \strokec5 Meeting\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "workshop"\cf0 \strokec4 >\cf5 \strokec5 Workshop\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "social"\cf0 \strokec4 >\cf5 \strokec5 Social\cf0 \strokec4  \cf5 \strokec5 Event\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "fundraiser"\cf0 \strokec4 >\cf5 \strokec5 Fundraiser\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "competition"\cf0 \strokec4 >\cf5 \strokec5 Competition\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "conference"\cf0 \strokec4 >\cf5 \strokec5 Conference\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  value=\cf6 \strokec6 "other"\cf0 \strokec4 >\cf5 \strokec5 Other\cf0 \strokec4 </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
              </\cf5 \strokec5 Select\cf0 \strokec4 >\
            </div>\
          </div>\
\
          <div>\
            <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "description"\cf0 \strokec4 >\cf5 \strokec5 Description\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
            <\cf5 \strokec5 Textarea\cf0 \strokec4 \
              id=\cf6 \strokec6 "description"\cf0 \strokec4 \
              value=\{formData.description\}\
              onChange=\{(e) => handleChange(\cf6 \strokec6 'description'\cf0 \strokec4 , e.target.value)\}\
              placeholder=\cf6 \strokec6 "Describe your event"\cf0 \strokec4 \
              rows=\{\cf7 \strokec7 3\cf0 \strokec4 \}\
              required\
            />\
          </div>\
\
          <div>\
            <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "club_id"\cf0 \strokec4 >\cf5 \strokec5 Club\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
            <\cf5 \strokec5 Select\cf0 \strokec4  value=\{formData.club_id\} onValueChange=\{(value) => handleChange(\cf6 \strokec6 'club_id'\cf0 \strokec4 , value)\} disabled=\{!!defaultClubId\}>\
              <\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
                <\cf5 \strokec5 SelectValue\cf0 \strokec4  placeholder=\cf6 \strokec6 "Select club"\cf0 \strokec4  />\
              </\cf5 \strokec5 SelectTrigger\cf0 \strokec4 >\
              <\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
                \{clubs.map((club) => (\
                  <\cf5 \strokec5 SelectItem\cf0 \strokec4  key=\{club.id\} value=\{club.id\}>\
                    \{club.name\}\
                  </\cf5 \strokec5 SelectItem\cf0 \strokec4 >\
                ))\}\
              </\cf5 \strokec5 SelectContent\cf0 \strokec4 >\
            </\cf5 \strokec5 Select\cf0 \strokec4 >\
          </div>\
\
          <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "start_date"\cf0 \strokec4 >\cf5 \strokec5 Start\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4  & \cf5 \strokec5 Time\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Input\cf0 \strokec4 \
                id=\cf6 \strokec6 "start_date"\cf0 \strokec4 \
                type=\cf6 \strokec6 "datetime-local"\cf0 \strokec4 \
                value=\{formData.start_date\}\
                onChange=\{(e) => handleChange(\cf6 \strokec6 'start_date'\cf0 \strokec4 , e.target.value)\}\
                required\
              />\
            </div>\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "end_date"\cf0 \strokec4 >\cf5 \strokec5 End\cf0 \strokec4  \cf5 \strokec5 Date\cf0 \strokec4  & \cf5 \strokec5 Time\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Input\cf0 \strokec4 \
                id=\cf6 \strokec6 "end_date"\cf0 \strokec4 \
                type=\cf6 \strokec6 "datetime-local"\cf0 \strokec4 \
                value=\{formData.end_date\}\
                onChange=\{(e) => handleChange(\cf6 \strokec6 'end_date'\cf0 \strokec4 , e.target.value)\}\
              />\
            </div>\
          </div>\
\
          <div className=\cf6 \strokec6 "grid grid-cols-1 md:grid-cols-2 gap-4"\cf0 \strokec4 >\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "location"\cf0 \strokec4 >\cf5 \strokec5 Location\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Input\cf0 \strokec4 \
                id=\cf6 \strokec6 "location"\cf0 \strokec4 \
                value=\{formData.location\}\
                onChange=\{(e) => handleChange(\cf6 \strokec6 'location'\cf0 \strokec4 , e.target.value)\}\
                placeholder=\cf6 \strokec6 "Event location"\cf0 \strokec4 \
                required\
              />\
            </div>\
            <div>\
              <\cf5 \strokec5 Label\cf0 \strokec4  htmlFor=\cf6 \strokec6 "max_attendees"\cf0 \strokec4 >\cf5 \strokec5 Max\cf0 \strokec4  \cf5 \strokec5 Attendees\cf0 \strokec4 </\cf5 \strokec5 Label\cf0 \strokec4 >\
              <\cf5 \strokec5 Input\cf0 \strokec4 \
                id=\cf6 \strokec6 "max_attendees"\cf0 \strokec4 \
                type=\cf6 \strokec6 "number"\cf0 \strokec4 \
                value=\{formData.max_attendees\}\
                onChange=\{(e) => handleChange(\cf6 \strokec6 'max_attendees'\cf0 \strokec4 , e.target.value)\}\
                placeholder=\cf6 \strokec6 "Leave blank for unlimited"\cf0 \strokec4 \
              />\
            </div>\
          </div>\
\
          <\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\
            <\cf5 \strokec5 Button\cf0 \strokec4  type=\cf6 \strokec6 "button"\cf0 \strokec4  variant=\cf6 \strokec6 "outline"\cf0 \strokec4  onClick=\{onClose\}>\
              \cf5 \strokec5 Cancel\cf0 \strokec4 \
            </\cf5 \strokec5 Button\cf0 \strokec4 >\
            <\cf5 \strokec5 Button\cf0 \strokec4  \
              type=\cf6 \strokec6 "submit"\cf0 \strokec4  \
              disabled=\{isSubmitting\}\
              className=\cf6 \strokec6 "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"\cf0 \strokec4 \
            >\
              \{isSubmitting ? \cf6 \strokec6 "Creating..."\cf0 \strokec4  : \cf6 \strokec6 "Create Event"\cf0 \strokec4 \}\
            </\cf5 \strokec5 Button\cf0 \strokec4 >\
          </\cf5 \strokec5 DialogFooter\cf0 \strokec4 >\
        </form>\
      </\cf5 \strokec5 DialogContent\cf0 \strokec4 >\
    </\cf5 \strokec5 Dialog\cf0 \strokec4 >\
  );\
\}\
\
}