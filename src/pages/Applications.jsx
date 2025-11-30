import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { ClubApplication } from "@/entities/ClubApplication";
import { BudgetRequest } from "@/entities/BudgetRequest";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, DollarSign, UserCheck, ShieldCheck } from "lucide-react";
import ApplicationList from "../components/applications/ApplicationList";
import BudgetRequestList from "../components/applications/BudgetRequestList";

export default function Applications() {
  const [user, setUser] = useState(null);
  const [clubApps, setClubApps] = useState([]);
  const [budgetReqs, setBudgetReqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    setIsLoading(true);
    try {
      const currentUser = await User.me();
      setUser(currentUser);

      if (currentUser.role === 'admin') {
        const allClubApps = await ClubApplication.list();
        const allBudgetReqs = await BudgetRequest.list();
        setClubApps(allClubApps.filter(app => app.status === 'pending_admin' || app.status === 'pending_advisor'));
        setBudgetReqs(allBudgetReqs.filter(req => req.status === 'pending'));
      } else if (currentUser.role === 'teacher') {
        const teacherClubApps = await ClubApplication.filter({
          proposed_advisor_email: currentUser.email,
          status: 'pending_advisor'
        });
        setClubApps(teacherClubApps);
      }
    } catch (error) {
      console.error("Error loading applications:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onAction = () => {
      // Re-fetch data after an action is taken
      loadApplications();
  };

  const getIcon = () => {
    if (user?.role === 'admin') return <ShieldCheck className="w-6 h-6 text-purple-600" />;
    if (user?.role === 'teacher') return <UserCheck className="w-6 h-6 text-blue-600" />;
    return <FileText className="w-6 h-6 text-gray-600" />;
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-white/70 rounded-lg">{getIcon()}</div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Review Center</h1>
            <p className="text-gray-600">Manage all incoming club and budget requests.</p>
          </div>
        </div>

        <Tabs defaultValue="club_applications" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/70">
            <TabsTrigger value="club_applications">
              <FileText className="w-4 h-4 mr-2" />
              Club Applications
            </TabsTrigger>
            {user?.role === 'admin' && (
              <TabsTrigger value="budget_requests">
                <DollarSign className="w-4 h-4 mr-2" />
                Budget Requests
              </TabsTrigger>
            )}
          </TabsList>
          <TabsContent value="club_applications">
            <ApplicationList applications={clubApps} userRole={user?.role} onAction={onAction} isLoading={isLoading} />
          </TabsContent>
          <TabsContent value="budget_requests">
             {user?.role === 'admin' && <BudgetRequestList requests={budgetReqs} onAction={onAction} isLoading={isLoading} />}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
