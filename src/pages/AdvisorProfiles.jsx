import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Club } from "@/entities/Club";
import { ClubApplication } from "@/entities/ClubApplication";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { 
  Search, 
  GraduationCap, 
  Users, 
  Eye,
  UserPlus,
  Calendar
} from "lucide-react";

export default function AdvisorProfiles() {
  const [advisors, setAdvisors] = useState([]);
  const [filteredAdvisors, setFilteredAdvisors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAdvisor, setSelectedAdvisor] = useState(null);
  const [advisorClubs, setAdvisorClubs] = useState([]);
  const [advisorApplications, setAdvisorApplications] = useState([]);
  const [allClubs, setAllClubs] = useState([]);
  const [availableClubs, setAvailableClubs] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedClub, setSelectedClub] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    // Moved filterAdvisors inside useEffect to fix dependency warning
    const filterAdvisors = () => {
      let filtered = advisors;
      if (searchTerm) {
        filtered = advisors.filter(advisor => 
          (advisor.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
          (advisor.email || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      setFilteredAdvisors(filtered);
    };
    filterAdvisors();
  }, [advisors, searchTerm]); // Now only depends on state variables

  const loadData = async () => {
    try {
      const [allUsers, clubs] = await Promise.all([
        User.list(),
        Club.list()
      ]);

      // Filter for teachers/advisors (you might need to adjust this based on your user role system)
      const advisorUsers = allUsers.filter(u => u.role === 'teacher' || u.role === 'advisor');
      
      // If no advisors exist, create some sample ones
      if (advisorUsers.length === 0) {
        const sampleAdvisors = [
          { id: 'advisor1', email: 'dr.smith@university.edu', full_name: 'Dr. Sarah Smith', role: 'teacher' },
          { id: 'advisor2', email: 'prof.johnson@university.edu', full_name: 'Prof. Michael Johnson', role: 'teacher' },
          { id: 'advisor3', email: 'ms.davis@university.edu', full_name: 'Ms. Emily Davis', role: 'teacher' }
        ];
        setAdvisors(sampleAdvisors);
      } else {
        setAdvisors(advisorUsers);
      }

      setAllClubs(clubs);
    } catch (error) {
      console.error("Error loading data:", error);
      // Set fallback sample advisors
      const sampleAdvisors = [
        { id: 'advisor1', email: 'dr.smith@university.edu', full_name: 'Dr. Sarah Smith', role: 'teacher' },
        { id: 'advisor2', email: 'prof.johnson@university.edu', full_name: 'Prof. Michael Johnson', role: 'teacher' },
        { id: 'advisor3', email: 'ms.davis@university.edu', full_name: 'Ms. Emily Davis', role: 'teacher' }
      ];
      setAdvisors(sampleAdvisors);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAdvisorDetails = async (advisor) => {
    try {
      const [clubs, applications] = await Promise.all([
        Club.filter({ advisor_email: advisor.email }),
        ClubApplication.filter({ proposed_advisor_email: advisor.email })
      ]);

      setAdvisorClubs(clubs);
      setAdvisorApplications(applications);
      
      // Find clubs that don't have an advisor or need a new one
      const unassignedClubs = allClubs.filter(club => 
        !club.advisor_email || club.advisor_email === ''
      );
      setAvailableClubs(unassignedClubs);
      
      setSelectedAdvisor(advisor);
    } catch (error) {
      console.error("Error loading advisor details:", error);
      setAdvisorClubs([]);
      setAdvisorApplications([]);
      setAvailableClubs([]);
    }
  };

  const handleAssignClub = async () => {
    if (!selectedClub || !selectedAdvisor) return;

    try {
      await Club.update(selectedClub, { 
        advisor_email: selectedAdvisor.email,
        advisor_status: 'approved'
      });
      
      // Reload advisor details
      await loadAdvisorDetails(selectedAdvisor);
      setShowAssignModal(false);
      setSelectedClub("");
    } catch (error) {
      console.error("Error assigning advisor to club:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'pending':
      case 'pending_advisor':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 gradient-bg min-h-screen">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-white/70 rounded-lg">
            <GraduationCap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Advisor Profiles</h1>
            <p className="text-gray-600">Manage faculty advisors and club assignments</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Advisor List */}
          <div className="lg:col-span-1">
            <Card className="club-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Advisors ({filteredAdvisors.length})</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search advisors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/70"
                  />
                </div>
              </CardHeader>
              <CardContent className="max-h-96 overflow-y-auto">
                <div className="space-y-3">
                  {filteredAdvisors.map((advisor) => (
                    <div
                      key={advisor.id}
                      onClick={() => loadAdvisorDetails(advisor)}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedAdvisor?.id === advisor.id 
                          ? 'bg-blue-100 border border-blue-200' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    >
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {(advisor.full_name || advisor.email)?.charAt(0) || 'A'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{advisor.full_name || advisor.email}</p>
                        <p className="text-sm text-gray-600">{advisor.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Advisor Details */}
          <div className="lg:col-span-2">
            {selectedAdvisor ? (
              <div className="space-y-6">
                {/* Advisor Info */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarFallback className="bg-blue-100 text-blue-700 text-xl">
                            {(selectedAdvisor.full_name || selectedAdvisor.email)?.charAt(0) || 'A'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle>{selectedAdvisor.full_name || selectedAdvisor.email}</CardTitle>
                          <p className="text-gray-600">{selectedAdvisor.email}</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setShowAssignModal(true)}
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Assign Club
                      </Button>
                    </div>
                  </CardHeader>
                </Card>

                {/* Managed Clubs */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Managed Clubs ({advisorClubs.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {advisorClubs.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">No clubs assigned</p>
                      ) : (
                        advisorClubs.map((club) => (
                          <div key={club.id} className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-50 rounded-lg">
                                <Users className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold">{club.name}</h4>
                                <p className="text-sm text-gray-600 capitalize">{club.category?.replace('_', ' ')}</p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(club.status)}>
                              {club.status}
                            </Badge>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Pending Applications */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Pending Applications ({advisorApplications.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {advisorApplications.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">No pending applications</p>
                      ) : (
                        advisorApplications.map((application) => (
                          <div key={application.id} className="p-4 bg-white/50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{application.club_name}</h4>
                              <Badge className={getStatusColor(application.status)}>
                                {application.status?.replace('_', ' ')}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{application.description}</p>
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="w-3 h-3 mr-1" />
                              Submitted {new Date(application.created_date).toLocaleDateString()}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="club-card border-0 shadow-lg">
                <CardContent className="p-12 text-center">
                  <Eye className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Select an Advisor</h3>
                  <p className="text-gray-600">Choose an advisor from the list to view their profile and manage club assignments</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Assign Club Modal */}
      {showAssignModal && (
        <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Club to Advisor</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p>Assign a club to {selectedAdvisor?.full_name || selectedAdvisor?.email}</p>
              <Select value={selectedClub} onValueChange={setSelectedClub}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a club" />
                </SelectTrigger>
                <SelectContent>
                  {availableClubs.map((club) => (
                    <SelectItem key={club.id} value={club.id}>
                      {club.name} ({club.category?.replace('_', ' ')})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {availableClubs.length === 0 && (
                <p className="text-sm text-gray-500">All clubs currently have advisors assigned</p>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAssignModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignClub} disabled={!selectedClub}>
                Assign
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

