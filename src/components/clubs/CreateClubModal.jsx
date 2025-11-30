import React, { useState } from "react";
import { Club } from "@/entities/Club";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { X } from "lucide-react";

export default function CreateClubModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    meeting_schedule: "",
    meeting_location: "",
    contact_email: "",
    max_members: "",
    requirements: "",
    goals: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await Club.create({
        ...formData,
        status: 'active',
        max_members: parseInt(formData.max_members) || null
      });

      onSuccess();
    } catch (error) {
      console.error("Error creating club:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Club</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Club Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Enter club name"
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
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
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Describe your club"
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="meeting_schedule">Meeting Schedule</Label>
              <Input
                id="meeting_schedule"
                value={formData.meeting_schedule}
                onChange={(e) => handleChange('meeting_schedule', e.target.value)}
                placeholder="e.g., Every Tuesday 6 PM"
              />
            </div>
            <div>
              <Label htmlFor="meeting_location">Meeting Location</Label>
              <Input
                id="meeting_location"
                value={formData.meeting_location}
                onChange={(e) => handleChange('meeting_location', e.target.value)}
                placeholder="e.g., Room 101, Student Center"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact_email">Contact Email</Label>
              <Input
                id="contact_email"
                type="email"
                value={formData.contact_email}
                onChange={(e) => handleChange('contact_email', e.target.value)}
                placeholder="club@university.edu"
              />
            </div>
            <div>
              <Label htmlFor="max_members">Max Members</Label>
              <Input
                id="max_members"
                type="number"
                value={formData.max_members}
                onChange={(e) => handleChange('max_members', e.target.value)}
                placeholder="50"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="requirements">Membership Requirements</Label>
            <Textarea
              id="requirements"
              value={formData.requirements}
              onChange={(e) => handleChange('requirements', e.target.value)}
              placeholder="Any specific requirements for joining"
              rows={2}
            />
          </div>

          <div>
            <Label htmlFor="goals">Goals & Objectives</Label>
            <Textarea
              id="goals"
              value={formData.goals}
              onChange={(e) => handleChange('goals', e.target.value)}
              placeholder="What does your club aim to achieve?"
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              {isSubmitting ? "Creating..." : "Create Club"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
