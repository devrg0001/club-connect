import React, { useState, useEffect, useCallback } from "react";
import { User } from "@/entities/User";
import { ClubMembership } from "@/entities/ClubMembership";
import { ClubApplication } from "@/entities/ClubApplication";
import { Club } from "@/entities/Club";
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
  UserCheck, 
  Crown, 
  Shield, 
  User as UserIcon,
  Eye,
  Award,
  Calendar
} from "lucide-react";

export default function StudentProfiles() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentMemberships, setStudentMemberships] = useState([]);
  const [studentApplications, setStudentApplications] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [showPromoteModal, setShowPromoteModal] = useState(false);
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const filterStudents = useCallback(() => {
    let filtered = students;
    if (searchTerm) {
      filtered = students.filter(student => 
        (student.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.email || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredStudents(filtered);
  }, [students, searchTerm]); // Dependencies for useCallback

  useEffect(() => {
    filterStudents();
  }, [students, searchTerm, filterStudents]); // Now filterStudents is stable

  const loadData = async () => {
    try {
      const [allUsers, allClubs] = await Promise.all([
        User.list(),
        Club.list()
      ]);

      const studentUsers = allUsers.filter(u => u.role !== 'admin');
      setStudents(studentUsers);
      setClubs(allClubs);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadStudentDetails = async (student) => {
    try {
      const [memberships, applications] = await Promise.all([
        ClubMembership.filter({ user_email: student.email }),
        ClubApplication.filter({ applicant_email: student.email })
      ]);

      setStudentMemberships(memberships);
      setStudentApplications(applications);
      setSelectedStudent(student);
    } catch (error) {
      console.error("Error loading student details:", error);
    }
  };

  const handlePromoteStudent = async () => {
    if (!selectedMembership || !newRole) return;

    try {
      await ClubMembership.update(selectedMembership.id, { role: newRole });
      
      // Reload student details
      await loadStudentDetails(selectedStudent);
      setShowPromoteModal(false);
      setSelectedMembership(null);
      setNewRole("");
    } catch (error) {
      console.error("Error promoting student:", error);
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'president':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'vice_president':
      case 'treasurer':
      case 'secretary':
        return <Shield className="w-4 h-4 text-blue-500" />;
      case 'officer':
        return <Award className="w-4 h-4 text-purple-500" />;
      default:
        return <UserIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getClubName = (clubId) => {
    const club = clubs.find(c => c.id === clubId);
    return club ? club.name : 'Unknown Club';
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
            <UserCheck className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Profiles</h1>
            <p className="text-gray-600">Manage student memberships and leadership positions</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Student List */}
          <div className="lg:col-span-1">
            <Card className="club-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Students ({filteredStudents.length})</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/70"
                  />
                </div>
              </CardHeader>
              <CardContent className="max-h-96 overflow-y-auto">
                <div className="space-y-3">
                  {filteredStudents.map((student) => (
                    <div
                      key={student.id}
                      onClick={() => loadStudentDetails(student)}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                        selectedStudent?.id === student.id 
                          ? 'bg-purple-100 border border-purple-200' 
                          : 'bg-white/50 hover:bg-white/70'
                      }`}
                    >
                      <Avatar>
                        <AvatarFallback>{(student.full_name || student.email)?.charAt(0) || 'S'}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{student.full_name || student.email}</p>
                        <p className="text-sm text-gray-600">{student.email}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Student Details */}
          <div className="lg:col-span-2">
            {selectedStudent ? (
              <div className="space-y-6">
                {/* Student Info */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16">
                        <AvatarFallback className="text-xl">
                          {(selectedStudent.full_name || selectedStudent.email)?.charAt(0) || 'S'}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle>{selectedStudent.full_name || selectedStudent.email}</CardTitle>
                        <p className="text-gray-600">{selectedStudent.email}</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                {/* Club Memberships */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Club Memberships ({studentMemberships.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {studentMemberships.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">No club memberships</p>
                      ) : (
                        studentMemberships.map((membership) => (
                          <div key={membership.id} className="flex items-center justify-between p-4 bg-white/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-50 rounded-lg">
                                {getRoleIcon(membership.role)}
                              </div>
                              <div>
                                <h4 className="font-semibold">{getClubName(membership.club_id)}</h4>
                                <p className="text-sm text-gray-600 capitalize">
                                  {(membership.role || 'member').replace('_', ' ')}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getStatusColor(membership.status)}>
                                {membership.status}
                              </Badge>
                              {membership.status === 'approved' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedMembership(membership);
                                    setShowPromoteModal(true);
                                  }}
                                >
                                  <Award className="w-4 h-4 mr-1" />
                                  Promote
                                </Button>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Applications */}
                <Card className="club-card border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Applications ({studentApplications.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {studentApplications.length === 0 ? (
                        <p className="text-center text-gray-500 py-4">No applications submitted</p>
                      ) : (
                        studentApplications.map((application) => (
                          <div key={application.id} className="p-4 bg-white/50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold">{application.club_name}</h4>
                              <Badge className={getStatusColor(application.status)}>
                                {application.status.replace('_', ' ')}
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
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a Student</h3>
                  <p className="text-gray-600">Choose a student from the list to view their profile details</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Promote Modal */}
      {showPromoteModal && (
        <Dialog open={showPromoteModal} onOpenChange={setShowPromoteModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Promote Student</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p>Promote {selectedStudent?.full_name || selectedStudent?.email} in {getClubName(selectedMembership?.club_id)}</p>
              <Select value={newRole} onValueChange={setNewRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select new role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="officer">Officer</SelectItem>
                  <SelectItem value="secretary">Secretary</SelectItem>
                  <SelectItem value="treasurer">Treasurer</SelectItem>
                  <SelectItem value="vice_president">Vice President</SelectItem>
                  <SelectItem value="president">President</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowPromoteModal(false)}>
                Cancel
              </Button>
              <Button onClick={handlePromoteStudent} disabled={!newRole}>
                Promote
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

