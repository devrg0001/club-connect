import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Club } from "@/entities/Club";
import { ClubMembership } from "@/entities/ClubMembership";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  Users,
  Plus,
  Settings,
  Loader2
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

import ClubCard from "../components/clubs/ClubCard";
import ClubFilters from "../components/clubs/ClubFilters";
import CreateClubModal from "../components/clubs/CreateClubModal";

export default function Clubs() {
  const [user, setUser] = useState(null);
  const [clubs, setClubs] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [filteredClubs, setFilteredClubs] = useState([]);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [joinInProgress, setJoinInProgress] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterClubs();
  }, [clubs, searchTerm, selectedCategory]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Add delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 200));
      
      const currentUser = await User.me();
      setUser(currentUser);

      // Add delay between requests
      await new Promise(resolve => setTimeout(resolve, 100));

      const clubsData = await Club.filter({ status: 'active' });
      
      // Add delay before membership query
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const allMemberships = await ClubMembership.list();

      // Calculate member counts for each club
      const clubsWithMemberCounts = (clubsData || []).map(club => {
        const approvedMembers = (allMemberships || []).filter(m => m.club_id === club.id && m.status === 'approved').length;
        return { ...club, member_count: approvedMembers };
      });
      
      setClubs(clubsWithMemberCounts);
      setMemberships((allMemberships || []).filter(m => m.user_email === currentUser.email));

    } catch (error) {
      console.error("Error loading data:", error);
      // Set fallback empty arrays to prevent crashes
      setClubs([]);
      setMemberships([]);
    } finally {
      setIsLoading(false);
    }
  };

  const filterClubs = () => {
    let filtered = clubs || [];

    if (searchTerm) {
      filtered = filtered.filter(club => 
        (club.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (club.description || '').toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(club => club.category === selectedCategory);
    }

    setFilteredClubs(filtered);
  };
  
  const handleJoinClub = async (clubId) => {
    if (!user || joinInProgress) return;
    
    setJoinInProgress(true);
    try {
      // Add delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
      await ClubMembership.create({
        club_id: clubId,
        user_email: user.email,
        user_name: user.full_name || user.email,
        user_role: user.role,
        status: 'approved',
        join_date: new Date().toISOString().split('T')[0]
      });
      
      // Add delay before reloading
      await new Promise(resolve => setTimeout(resolve, 200));
      await loadData(); // Refresh all data including member counts
    } catch (error) {
      console.error("Error joining club:", error);
    } finally {
      setJoinInProgress(false);
    }
  };

  const handleLeaveClub = async (clubId) => {
    const membership = memberships.find(m => m.club_id === clubId);
    if (!membership || joinInProgress) return;
    
    setJoinInProgress(true);
    try {
      // Add delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
      await ClubMembership.delete(membership.id);
      
      // Add delay before reloading
      await new Promise(resolve => setTimeout(resolve, 200));
      await loadData(); // Refresh all data including member counts
    } catch (error) {
      console.error("Error leaving club:", error);
    } finally {
      setJoinInProgress(false);
    }
  };

  const isClubMember = (clubId) => {
    return memberships.some(membership => 
      membership.club_id === clubId && membership.status === 'approved'
    );
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 gradient-bg min-h-screen">
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-gray-500 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Clubs</h1>
            <p className="text-gray-600">Discover and join amazing student organizations</p>
          </div>
          <div className="flex items-center gap-3">
            {user?.role === 'student' && (
              <Link to={createPageUrl("NewClubApplication")}>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Club
                </Button>
              </Link>
            )}
            {user?.role === 'admin' && (
              <Button 
                onClick={() => setShowCreateModal(true)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg"
              >
                <Settings className="w-4 h-4 mr-2" />
                Manage Clubs
              </Button>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search clubs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/70 border-gray-200 focus:bg-white transition-colors"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="bg-white/70 border-gray-200 hover:bg-white"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <ClubFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        )}
        
        {/* Club Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <ClubCard
              key={club.id}
              club={club}
              isMember={isClubMember(club.id)}
              onJoin={handleJoinClub}
              onLeave={handleLeaveClub}
              joinInProgress={joinInProgress}
            />
          ))}
        </div>

        {filteredClubs.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No clubs found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Create Club Modal */}
      {showCreateModal && (
        <CreateClubModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            loadData();
          }}
        />
      )}
    </div>
  );
}
