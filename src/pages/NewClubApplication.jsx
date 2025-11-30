import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { ClubApplication } from "@/entities/ClubApplication";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Rocket, FileText, CheckCircle } from "lucide-react";

export default function NewClubApplication() {
  const [user, setUser] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState({
    club_name: "",
    description: "",
    category: "",
    proposed_advisor_email: "",
    meeting_schedule: "",
    meeting_location: "",
    goals: "",
    initial_budget_request: 0,
    expected_members: 10
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      // Load all users to find teachers
      try {
        const allUsers = await User.list();
        const teacherUsers = allUsers.filter(u => u.role === 'teacher');
        
        // If no teachers, add some sample teachers for testing
        if (teacherUsers.length === 0) {
          setTeachers([
            { email: 'dr.smith@university.edu', full_name: 'Dr. Sarah Smith' },
            { email: 'prof.johnson@university.edu', full_name: 'Prof. Michael Johnson' },
            { email: 'ms.davis@university.edu', full_name: 'Ms. Emily Davis' }
          ]);
        } else {
          setTeachers(teacherUsers);
        }
      } catch (e) {
        console.error("Error loading teachers:", e);
        // Fallback teachers for testing
        setTeachers([
          { email: 'dr.smith@university.edu', full_name: 'Dr. Sarah Smith' },
          { email: 'prof.johnson@university.edu', full_name: 'Prof. Michael Johnson' },
          { email: 'ms.davis@university.edu', full_name: 'Ms. Emily Davis' }
        ]);
      }
    } catch (e) {
      console.error("Error loading data:", e);
      setError("Error loading page data");
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      await ClubApplication.create({
        ...formData,
        applicant_email: user.email,
        initial_budget_request: Number(formData.initial_budget_request) || 0,
        expected_members: Number(formData.expected_members) || 0,
        status: "pending_advisor"
      });
      
      setSuccess(true);
      setTimeout(() => navigate(createPageUrl('MyApplications')), 2000);
    } catch (err) {
      console.error("Application submission error:", err);
      setError("Failed to submit application. Please check your inputs and try again.");
    }
    
    setIsSubmitting(false);
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen gradient-bg">
        <Card className="w-full max-w-md text-center p-8 club-card border-0 shadow-xl">
          <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-gray-900">Application Submitted!</h2>
          <p className="text-gray-600 mb-4">Your club application has been sent for review. You will be notified of the status via email.</p>
          <p className="text-sm text-gray-500">Redirecting to track your applications...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Card className="club-card border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Rocket className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-gray-900">Propose a New Club</CardTitle>
                <p className="text-gray-600">Fill out the form below to start the application process.</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="club_name">Club Name *</Label>
                <Input 
                  id="club_name" 
                  placeholder="e.g., Quantum Computing Club" 
                  required 
                  value={formData.club_name}
                  onChange={(e) => handleChange('club_name', e.target.value)}
                  className="bg-white/70"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Club Description *</Label>
                <Textarea 
                  id="description" 
                  placeholder="What is the mission and purpose of your club?" 
                  required 
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="bg-white/70 h-24"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select 
                    required 
                    value={formData.category}
                    onValueChange={(value) => handleChange('category', value)}
                  >
                    <SelectTrigger className="bg-white/70">
                      <SelectValue placeholder="Select a category" />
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
                <div className="space-y-2">
                  <Label htmlFor="proposed_advisor_email">Proposed Faculty Advisor *</Label>
                  <Select 
                    required 
                    value={formData.proposed_advisor_email}
                    onValueChange={(value) => handleChange('proposed_advisor_email', value)}
                  >
                    <SelectTrigger className="bg-white/70">
                      <SelectValue placeholder="Select an advisor" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.map(teacher => (
                        <SelectItem key={teacher.email} value={teacher.email}>
                          {teacher.full_name || teacher.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goals">Club Goals & Objectives *</Label>
                <Textarea 
                  id="goals" 
                  placeholder="List 2-3 main goals for the club's first year." 
                  required 
                  value={formData.goals}
                  onChange={(e) => handleChange('goals', e.target.value)}
                  className="bg-white/70 h-20"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="meeting_schedule">Proposed Meeting Schedule</Label>
                  <Input 
                    id="meeting_schedule" 
                    placeholder="e.g., Every other Tuesday at 5pm" 
                    value={formData.meeting_schedule}
                    onChange={(e) => handleChange('meeting_schedule', e.target.value)}
                    className="bg-white/70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meeting_location">Proposed Meeting Location</Label>
                  <Input 
                    id="meeting_location" 
                    placeholder="e.g., Library Study Room 4" 
                    value={formData.meeting_location}
                    onChange={(e) => handleChange('meeting_location', e.target.value)}
                    className="bg-white/70"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="initial_budget_request">Initial Budget Request ($)</Label>
                  <Input 
                    id="initial_budget_request" 
                    type="number" 
                    min="0" 
                    placeholder="e.g., 250" 
                    value={formData.initial_budget_request}
                    onChange={(e) => handleChange('initial_budget_request', e.target.value)}
                    className="bg-white/70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expected_members">Expected Number of Members *</Label>
                  <Input
                    id="expected_members"
                    type="number"
                    min="5"
                    required
                    placeholder="e.g., 15"
                    value={formData.expected_members}
                    onChange={(e) => handleChange('expected_members', e.target.value)}
                    className="bg-white/70"
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700">{error}</p>
                </div>
              )}

              <div className="flex justify-end gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(createPageUrl('MyApplications'))}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
