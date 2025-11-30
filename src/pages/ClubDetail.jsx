import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { User } from '@/entities/User';
import { Club } from '@/entities/Club';
import { ClubMembership } from '@/entities/ClubMembership';
import { Event } from '@/entities/Event';
import { Announcement } from '@/entities/Announcement';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Info, Users, Calendar, Megaphone, Shield } from 'lucide-react';

import ClubHeader from '../components/club-detail/ClubHeader';
import ClubAbout from '../components/club-detail/ClubAbout';
import ClubMembers from '../components/club-detail/ClubMembers';
import ClubEvents from '../components/club-detail/ClubEvents';
import ClubAnnouncements from '../components/club-detail/ClubAnnouncements';
import ClubAdmin from '../components/club-detail/ClubAdmin';

// Helper function to create page URLs. This was missing and caused a runtime error.
const createPageUrl = (pageName) => {
  // A simple implementation for demonstration. In a real application,
  // this would typically be more robust, potentially using a centralized
  // route configuration or a dedicated routing utility.
  return `/${pageName.toLowerCase()}`;
};

export default function ClubDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [user, setUser] = useState(null);
  const [memberships, setMemberships] = useState([]);
  const [events, setEvents] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isMember, setIsMember] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [isLeader, setIsLeader] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [membershipId, setMembershipId] = useState(null);

  const getClubId = () => new URLSearchParams(location.search).get('id');

  useEffect(() => {
    loadData();
  }, [location.search]);

  useEffect(() => {
    if (user && club) {
      // Reset flags before re-evaluating to prevent stale states
      setIsMember(false);
      setIsPending(false);
      setIsLeader(false);
      setIsAdmin(false);
      setMembershipId(null);

      if (user.role === 'admin') {
        setIsAdmin(true);
        setIsLeader(true); // Admins have leader privileges
      }
      const userMembership = memberships.find(m => m.user_email === user.email);
      if (userMembership) {
        setMembershipId(userMembership.id);
        if (userMembership.status === 'approved') {
          setIsMember(true);
          const leaderRoles = ['president', 'vice_president', 'officer', 'treasurer', 'secretary'];
          if (leaderRoles.includes(userMembership.role)) {
            setIsLeader(true);
          }
        } else if (userMembership.status === 'pending') {
          setIsPending(true);
        }
      }
      // If no membership found, isMember, isPending, isLeader (if not admin) remain false as reset above.
    }
  }, [user, club, memberships]);

  const loadData = async () => {
    setIsLoading(true);
    const clubId = getClubId();
    if (!clubId) {
      navigate('/Clubs'); // Direct navigation for missing ID, assuming this is correct
      return;
    }
    
    try {
      const [currentUser, clubData, clubMemberships, clubEvents, clubAnnouncements] = await Promise.all([
        User.me(),
        Club.get(clubId),
        ClubMembership.filter({ club_id: clubId }),
        Event.filter({ club_id: clubId }),
        Announcement.filter({ club_id: clubId })
      ]);

      setUser(currentUser);
      setClub(clubData);
      setMemberships(clubMemberships);
      setEvents(clubEvents.sort((a,b) => new Date(b.start_date) - new Date(a.start_date)));
      setAnnouncements(clubAnnouncements.sort((a,b) => new Date(b.created_date) - new Date(a.created_date)));

    } catch (error) {
      console.error("Error loading club details:", error);
      // Ensure createPageUrl is defined for navigation on error
      navigate(createPageUrl("Clubs"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!user || !club) return;
    try {
      // For simplicity, direct approval. In a real app,
      // clubs might require admin approval for joining.
      await ClubMembership.create({
        club_id: club.id,
        user_email: user.email,
        user_name: user.full_name || user.email, // Use full_name if available
        status: 'approved', // Or 'pending' if approval is required
        join_date: new Date().toISOString().split('T')[0],
      });
      await loadData(); // Refresh data to reflect new membership
    } catch (error) {
      console.error('Error joining club:', error);
    }
  };

  const handleLeave = async () => {
    if (!membershipId) return; // Cannot leave if not a member or pending
    try {
      await ClubMembership.delete(membershipId);
      await loadData(); // Refresh data to reflect membership change
    } catch (error) {
      console.error('Error leaving club:', error);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>;
  }

  if (!club) {
    return <div className="text-center p-8">Club not found.</div>;
  }

  return (
    <div className="gradient-bg min-h-screen">
      <ClubHeader 
        club={club}
        isMember={isMember}
        isPending={isPending}
        isLeader={isLeader}
        onJoin={handleJoin}
        onLeave={handleLeave}
      />
      <div className="p-4 md:p-8">
        <Tabs defaultValue="about" className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 bg-white/70">
            <TabsTrigger value="about"><Info className="w-4 h-4 mr-2" />About</TabsTrigger>
            <TabsTrigger value="members"><Users className="w-4 h-4 mr-2" />Members</TabsTrigger>
            <TabsTrigger value="events"><Calendar className="w-4 h-4 mr-2" />Events</TabsTrigger>
            <TabsTrigger value="announcements"><Megaphone className="w-4 h-4 mr-2" />Announcements</TabsTrigger>
            {isAdmin && <TabsTrigger value="admin"><Shield className="w-4 h-4 mr-2" />Admin</TabsTrigger>}
          </TabsList>
          
          <TabsContent value="about" className="mt-6">
            <ClubAbout club={club} />
          </TabsContent>
          <TabsContent value="members" className="mt-6">
            <ClubMembers 
              clubId={club.id} 
              isLeader={isLeader}
              onRefresh={loadData}
            />
          </TabsContent>
          <TabsContent value="events" className="mt-6">
            <ClubEvents 
              clubId={club.id}
              clubName={club.name}
              events={events}
              isLeader={isLeader} // This prop enables event creation/editing within ClubEvents
              onRefresh={loadData} // This function is called after an event is created/modified/deleted to refresh the list
            />
          </TabsContent>
          <TabsContent value="announcements" className="mt-6">
            <ClubAnnouncements 
              clubId={club.id}
              announcements={announcements}
              isLeader={isLeader}
              onRefresh={loadData}
            />
          </TabsContent>
          {isAdmin && (
            <TabsContent value="admin" className="mt-6">
              <ClubAdmin club={club} onRefresh={loadData} />
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}

