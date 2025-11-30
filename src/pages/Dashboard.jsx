import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Club } from "@/entities/Club";
import { Event } from "@/entities/Event";
import { ClubMembership } from "@/entities/ClubMembership";
import { ClubApplication } from "@/entities/ClubApplication";
import { BudgetRequest } from "@/entities/BudgetRequest";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  Award,
  Target
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";

import StatsCard from "../components/dashboard/StatsCard";
import QuickActions from "../components/dashboard/QuickActions";
import RecentActivity from "../components/dashboard/RecentActivity";
import UpcomingEvents from "../components/dashboard/UpcomingEvents";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalClubs: 0,
    myClubs: 0,
    upcomingEvents: 0,
    pendingApplications: 0,
    pendingBudgetRequests: 0
  });
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      // Load stats based on user role
      await loadStats(currentUser);
      await loadUpcomingEvents(currentUser);
      await loadRecentActivity(currentUser);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
      // If user is not logged in, they might be redirected by User.me() implicitly
      // or we can handle it gracefully. For now, we log the error.
    } finally {
      setIsLoading(false);
    }
  };

  const loadStats = async (currentUser) => {
    try {
      const clubs = await Club.list();
      const events = await Event.list();
      
      let myClubs = 0;
      let pendingApplications = 0;
      let pendingBudgetRequests = 0;

      if (currentUser.role === 'admin') {
        const applications = await ClubApplication.filter({ status: 'pending_admin' });
        const budgetRequests = await BudgetRequest.filter({ status: 'pending' });
        pendingApplications = applications.length;
        pendingBudgetRequests = budgetRequests.length;
      } else if (currentUser.role === 'teacher') {
        const applications = await ClubApplication.filter({ 
          proposed_advisor_email: currentUser.email, 
          status: 'pending_advisor' 
        });
        pendingApplications = applications.length;
      } else { // Student role or other users
        const memberships = await ClubMembership.filter({ 
          user_email: currentUser.email, 
          status: 'approved' 
        });
        myClubs = memberships.length;
      }

      const today = new Date();
      const upcomingEvents = events.filter(event => 
        new Date(event.start_date) > today
      ).length;

      setStats({
        totalClubs: clubs.filter(club => club.status === 'active').length,
        myClubs,
        upcomingEvents,
        pendingApplications,
        pendingBudgetRequests
      });
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const loadUpcomingEvents = async (currentUser) => {
    try {
      const events = await Event.list();
      const today = new Date();
      
      let relevantEvents = events.filter(event => 
        new Date(event.start_date) > today
      ).sort((a, b) => new Date(a.start_date) - new Date(b.start_date));

      if (currentUser.role === 'student') {
        const memberships = await ClubMembership.filter({ 
          user_email: currentUser.email, 
          status: 'approved' 
        });
        const myClubIds = memberships.map(m => m.club_id);
        relevantEvents = relevantEvents.filter(event => 
          myClubIds.includes(event.club_id)
        );
      }

      setUpcomingEvents(relevantEvents.slice(0, 5));
    } catch (error) {
      console.error("Error loading upcoming events:", error);
    }
  };

  const loadRecentActivity = async (currentUser) => {
    try {
      const activities = [];
      
      if (currentUser.role === 'admin') {
        const recentApplications = await ClubApplication.list('-created_date', 3);
        const recentBudgetRequests = await BudgetRequest.list('-created_date', 3);
        
        recentApplications.forEach(app => {
          activities.push({
            type: 'application',
            title: `New club application: ${app.club_name}`,
            time: app.created_date,
            status: app.status,
            icon: FileText
          });
        });

        recentBudgetRequests.forEach(req => {
          activities.push({
            type: 'budget',
            title: `Budget request: $${req.requested_amount}`,
            time: req.created_date,
            status: req.status,
            icon: DollarSign
          });
        });
      } else if (currentUser.role === 'teacher') {
        const applications = await ClubApplication.filter({ 
          proposed_advisor_email: currentUser.email 
        });
        
        applications.forEach(app => {
          activities.push({
            type: 'advisor_request',
            title: `Advisor request for ${app.club_name}`,
            time: app.created_date,
            status: app.status,
            icon: Award
          });
        });
      } else { // Student role or other users
        const memberships = await ClubMembership.filter({ 
          user_email: currentUser.email 
        });
        
        memberships.forEach(membership => {
          activities.push({
            type: 'membership',
            title: `Membership application`,
            time: membership.created_date,
            status: membership.status,
            icon: Users
          });
        });
      }

      // Sort by time and take most recent
      activities.sort((a, b) => new Date(b.time) - new Date(a.time));
      setRecentActivity(activities.slice(0, 5));
    } catch (error) {
      console.error("Error loading recent activity:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const getStatsForRole = () => {
    if (user.role === 'admin') {
      return [
        { title: "Total Clubs", value: stats.totalClubs, icon: Users, color: "bg-blue-500", trend: "+12%" },
        { title: "Pending Applications", value: stats.pendingApplications, icon: FileText, color: "bg-orange-500", trend: "+3%" },
        { title: "Budget Requests", value: stats.pendingBudgetRequests, icon: DollarSign, color: "bg-green-500", trend: "+5%" },
        { title: "Upcoming Events", value: stats.upcomingEvents, icon: Calendar, color: "bg-purple-500", trend: "+8%" }
      ];
    } else if (user.role === 'teacher') {
      return [
        { title: "Total Clubs", value: stats.totalClubs, icon: Users, color: "bg-blue-500", trend: "+12%" },
        { title: "Advisor Requests", value: stats.pendingApplications, icon: Award, color: "bg-orange-500", trend: "+2%" },
        { title: "Upcoming Events", value: stats.upcomingEvents, icon: Calendar, color: "bg-purple-500", trend: "+8%" },
        { title: "Active Students", value: "142", icon: Target, color: "bg-green-500", trend: "+15%" }
      ];
    } else { // Student role or default
      return [
        { title: "My Clubs", value: stats.myClubs, icon: Users, color: "bg-blue-500", trend: "+1%" },
        { title: "Upcoming Events", value: stats.upcomingEvents, icon: Calendar, color: "bg-purple-500", trend: "+3%" },
        { title: "Total Clubs", value: stats.totalClubs, icon: Star, color: "bg-orange-500", trend: "+12%" },
        { title: "My Contributions", value: "24h", icon: TrendingUp, color: "bg-green-500", trend: "+5h" }
      ];
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.full_name?.split(' ')[0] || user?.email?.split('@')[0]}!
              </h1>
              <p className="text-gray-600">
                {user?.role === 'admin' && "Manage your student organizations and oversee all club activities."}
                {user?.role === 'teacher' && "Review advisor requests and stay updated on club activities."}
                {user?.role === 'student' && "Stay connected with your clubs and discover new opportunities."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-white/70 text-gray-700">
                {user?.role === 'admin' && "Super Admin"}
                {user?.role === 'teacher' && "Teacher"}
                {user?.role === 'student' && "Student"}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {getStatsForRole().map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Quick Actions */}
        <QuickActions userRole={user?.role} />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <RecentActivity activities={recentActivity} userRole={user?.role} />
          </div>

          {/* Upcoming Events */}
          <div>
            <UpcomingEvents events={upcomingEvents} />
          </div>
        </div>
      </div>
    </div>
  );
}

