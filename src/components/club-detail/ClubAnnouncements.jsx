import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Plus } from 'lucide-react';
import { Announcement } from '@/entities/Announcement';
import { User } from '@/entities/User';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function CreateAnnouncementForm({ clubId, onAnnouncementPosted }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    
    setIsSubmitting(true);
    try {
      // Add delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const user = await User.me();
      await Announcement.create({
        club_id: clubId,
        title: title.trim(),
        content: content.trim(),
        author_name: user.full_name || user.email,
      });
      setTitle('');
      setContent('');
      onAnnouncementPosted();
    } catch (error) {
      console.error("Error creating announcement:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white/50 rounded-lg border border-gray-100 space-y-4 mb-6">
      <div>
        <Label htmlFor="announcement-title">Title</Label>
        <Input 
          id="announcement-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Announcement Title"
          required
        />
      </div>
      <div>
        <Label htmlFor="announcement-content">Content</Label>
        <Textarea 
          id="announcement-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your announcement here..."
          required
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Posting...' : 'Post Announcement'}
        </Button>
      </div>
    </form>
  );
}

export default function ClubAnnouncements({ announcements = [], isLeader, clubId, onRefresh }) {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleAnnouncementPosted = () => {
    setShowCreateForm(false);
    if (onRefresh) {
      // Add delay before refresh to prevent rate limiting
      setTimeout(() => {
        onRefresh();
      }, 200);
    }
  };

  return (
    <Card className="club-card border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Announcements</CardTitle>
        {isLeader && (
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            <Plus className="w-4 h-4 mr-2" />
            New Announcement
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isLeader && showCreateForm && (
          <CreateAnnouncementForm 
            clubId={clubId} 
            onAnnouncementPosted={handleAnnouncementPosted} 
          />
        )}
        <div className="space-y-4">
          {!announcements || announcements.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No announcements yet</p>
          ) : (
            announcements.map((announcement) => (
              <div key={announcement.id} className="p-4 bg-white/50 rounded-lg border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-2">{announcement.title}</h4>
                <p className="text-gray-600 whitespace-pre-wrap mb-3">{announcement.content}</p>
                <p className="text-sm text-gray-500">
                  By {announcement.author_name} • {format(new Date(announcement.created_date), 'MMM d, yyyy')}
                </p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
