import React, { useState } from 'react';
import { Club } from '@/entities/Club';
import { ClubMembership } from '@/entities/ClubMembership';
import { Event } from '@/entities/Event';
import { Announcement } from '@/entities/Announcement';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Trash, Edit, Plus, UserPlus } from 'lucide-react';

export default function ClubAdmin({ club, onRefresh }) {
  const [editData, setEditData] = useState({ ...club });
  const [isSaving, setIsSaving] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const navigate = useNavigate();

  const handleEditChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await Club.update(club.id, editData);
      onRefresh();
    } catch (error) {
      console.error("Failed to update club", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteClub = async () => {
    try {
      // Optional: Cascade delete related items.
      const memberships = await ClubMembership.filter({ club_id: club.id });
      for (const m of memberships) await ClubMembership.delete(m.id);

      const events = await Event.filter({ club_id: club.id });
      for (const e of events) await Event.delete(e.id);
      
      const announcements = await Announcement.filter({ club_id: club.id });
      for (const a of announcements) await Announcement.delete(a.id);

      // Delete the club itself
      await Club.delete(club.id);
      navigate(createPageUrl('Clubs'));
    } catch (error) {
      console.error("Failed to delete club:", error);
    }
  };

  const handleAddMember = async (e) => {
      e.preventDefault();
      if(!newMemberEmail) return;
      try {
          await ClubMembership.create({
              club_id: club.id,
              user_email: newMemberEmail,
              user_name: newMemberEmail.split('@')[0], // Placeholder name
              status: 'approved',
              role: 'member',
              join_date: new Date().toISOString().split('T')[0]
          });
          setNewMemberEmail("");
          onRefresh();
      } catch (error) {
          console.error("Failed to add member:", error);
      }
  }

  return (
    <div className="space-y-6">
      <Card className="club-card border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Edit Club Information</CardTitle>
          <CardDescription>Update the details for {club.name}.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="name">Club Name</Label>
              <Input id="name" value={editData.name} onChange={(e) => handleEditChange('name', e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={editData.description} onChange={(e) => handleEditChange('description', e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="image_url">Image URL</Label>
              <Input id="image_url" value={editData.image_url} onChange={(e) => handleEditChange('image_url', e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="category">Category</Label>
               <Select value={editData.category} onValueChange={(value) => handleEditChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="arts">Arts & Culture</SelectItem>
                  <SelectItem value="community_service">Community Service</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="hobby">Hobby</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save Changes'}</Button>
          </form>
        </CardContent>
      </Card>
      
      <Card className="club-card border-0 shadow-lg">
          <CardHeader>
              <CardTitle>Add New Member</CardTitle>
              <CardDescription>Manually add a member to the club.</CardDescription>
          </CardHeader>
          <CardContent>
              <form onSubmit={handleAddMember} className="flex gap-2">
                  <Input 
                    type="email" 
                    placeholder="user@example.com" 
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                  />
                  <Button type="submit"><UserPlus className="w-4 h-4 mr-2" />Add Member</Button>
              </form>
          </CardContent>
      </Card>

      <Card className="club-card border-destructive border-2 shadow-lg">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>These actions are permanent and cannot be undone.</CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive"><Trash className="w-4 h-4 mr-2" />Delete Club</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  "{club.name}" club and all of its associated data, including members, events, and announcements.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteClub}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
