import React, { useState, useEffect, useRef } from 'react';
import { Bot, User as UserIcon, Send, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import ReactMarkdown from 'react-markdown';
import { InvokeLLM } from '@/integrations/Core';
import { Club } from '@/entities/Club';
import { Announcement } from '@/entities/Announcement';
import { Event } from '@/entities/Event';

export default function AdminAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages([
      { sender: 'ai', text: "Hello! I'm your AI assistant for ClubHub. I can help you manage the entire platform with natural language commands.\n\n**Here are some examples:**\n* _\"Create a new club called 'Debate Society' in the academic category\"_\n* _\"Update the Chess Club's meeting time to 6 PM and room to 101\"_\n* _\"Create a debate competition event for September 7th at 2 PM\"_\n* _\"Make an announcement for all students about the upcoming talent show\"_\n* _\"Find all clubs that need advisors\"_\n\nJust describe what you want to do and I'll handle the rest!" }
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseSchema = {
        type: 'object',
        properties: {
          actions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                action: { 
                  type: 'string', 
                  enum: ['CREATE_CLUB', 'UPDATE_CLUB', 'CREATE_ANNOUNCEMENT', 'CREATE_EVENT', 'FIND_CLUBS', 'ANSWER_QUESTION'] 
                },
                parameters: { type: 'object' }
              }
            }
          },
          summary: { type: 'string', description: 'A comprehensive summary of all actions being taken' }
        },
        required: ['actions', 'summary']
      };

      const prompt = `
        You are an AI assistant for managing ClubHub, a student organization platform. Analyze this request: "${input}"
        
        Break down the request into specific actions. You can perform multiple actions in sequence.

        Available Actions:
        1. CREATE_CLUB: Creates a new club
           Parameters: {name: string, description: string, category: string}
           Categories: academic, sports, arts, community_service, professional, cultural, hobby, technology

        2. UPDATE_CLUB: Updates an existing club's details
           Parameters: {club_name: string, updates: object}
           Updates can include: meeting_schedule, meeting_location, contact_email, description, etc.

        3. CREATE_ANNOUNCEMENT: Creates an announcement for a club
           Parameters: {club_name: string, title: string, content: string}

        4. CREATE_EVENT: Creates an event for a club
           Parameters: {club_name: string, title: string, description: string, start_date: string (ISO format), location: string, event_type: string}
           Event types: meeting, workshop, social, fundraiser, competition, community_service

        5. FIND_CLUBS: Searches for clubs
           Parameters: {category?: string, name?: string, status?: string}

        6. ANSWER_QUESTION: Provides information or answers questions

        Parse dates carefully - if user says "September 7th at 2 PM", convert to proper ISO datetime format.
        
        Respond with JSON matching the schema above.
      `;

      const llmResponse = await InvokeLLM({
        prompt: prompt,
        response_json_schema: responseSchema,
      });

      await executeActions(llmResponse);

    } catch (error) {
      console.error('Error processing AI request:', error);
      const errorMessage = { sender: 'ai', text: "Sorry, I encountered an error. Please try rephrasing your request." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const executeActions = async (response) => {
    const { actions, summary } = response;
    let resultMessage = summary;
    const results = [];

    try {
      for (const actionItem of actions) {
        const { action, parameters } = actionItem;
        
        switch (action) {
          case 'CREATE_CLUB':
            await Club.create({
              name: parameters.name,
              description: parameters.description,
              category: parameters.category,
              status: 'active'
            });
            results.push(`✅ Created club: ${parameters.name}`);
            break;

          case 'UPDATE_CLUB':
            const clubsToUpdate = await Club.filter({ name: parameters.club_name });
            if (clubsToUpdate.length > 0) {
              await Club.update(clubsToUpdate[0].id, parameters.updates);
              results.push(`✅ Updated ${parameters.club_name}`);
            } else {
              results.push(`❌ Could not find club: ${parameters.club_name}`);
            }
            break;

          case 'CREATE_ANNOUNCEMENT':
            const clubsForAnnouncement = await Club.filter({ name: parameters.club_name });
            if (clubsForAnnouncement.length > 0) {
              await Announcement.create({
                club_id: clubsForAnnouncement[0].id,
                title: parameters.title,
                content: parameters.content,
                author_name: 'Admin'
              });
              results.push(`✅ Posted announcement for ${parameters.club_name}`);
            } else {
              results.push(`❌ Could not find club: ${parameters.club_name}`);
            }
            break;

          case 'CREATE_EVENT':
            const clubsForEvent = await Club.filter({ name: parameters.club_name });
            if (clubsForEvent.length > 0) {
              await Event.create({
                club_id: clubsForEvent[0].id,
                title: parameters.title,
                description: parameters.description || parameters.title,
                start_date: parameters.start_date,
                location: parameters.location,
                event_type: parameters.event_type || 'meeting'
              });
              results.push(`✅ Created event: ${parameters.title}`);
            } else {
              results.push(`❌ Could not find club: ${parameters.club_name}`);
            }
            break;
        
          case 'FIND_CLUBS':
            const filter = {};
            if (parameters.category) filter.category = parameters.category;
            if (parameters.name) filter.name = parameters.name;
            if (parameters.status) filter.status = parameters.status;
            
            const foundClubs = await Club.filter(filter);
            if (foundClubs.length > 0) {
              const clubList = foundClubs.map(c => `- **${c.name}** (${c.category}) - ${c.status}`).join('\n');
              results.push(`Found ${foundClubs.length} clubs:\n${clubList}`);
            } else {
              results.push("No clubs found matching your criteria.");
            }
            break;

          case 'ANSWER_QUESTION':
            // The summary contains the answer
            break;
            
          default:
            results.push("Unknown action requested.");
        }
      }
      
      if (results.length > 0) {
        resultMessage += "\n\n**Results:**\n" + results.join('\n');
      }

    } catch (e) {
      console.error("Error executing actions:", e);
      resultMessage += `\n\n❌ An error occurred: ${e.message}`;
    }

    const aiResponseMessage = { sender: 'ai', text: resultMessage };
    setMessages(prev => [...prev, aiResponseMessage]);
  };

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <Card className="club-card border-0 shadow-xl h-[calc(100vh-8rem)] flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Bot className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <CardTitle>Admin AI Assistant</CardTitle>
                <p className="text-gray-600">Describe changes in natural language and I'll implement them across the platform.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto pr-8">
            <div className="space-y-6">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                  {msg.sender === 'ai' && (
                    <Avatar>
                      <AvatarFallback className="bg-purple-200">
                        <Bot className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`max-w-lg p-4 rounded-xl ${msg.sender === 'ai' ? 'bg-gray-100' : 'bg-purple-500 text-white'}`}>
                    <ReactMarkdown className="prose prose-sm max-w-none">
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                   {msg.sender === 'user' && (
                    <Avatar>
                      <AvatarFallback>
                        <UserIcon className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3">
                   <Avatar>
                      <AvatarFallback className="bg-purple-200">
                        <Bot className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                  <div className="p-4 rounded-xl bg-gray-100">
                    <Loader2 className="w-5 h-5 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </CardContent>
          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSendMessage()}
                placeholder="Describe a change or ask a question..."
                disabled={isLoading}
              />
              <Button onClick={handleSendMessage} disabled={isLoading}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
