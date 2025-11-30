import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Plus, 
  Users, 
  Calendar, 
  FileText,
  Bot,
  UserCheck,
  GraduationCap,
  Eye
} from "lucide-react";

export default function QuickActions({ userRole }) {
  const getActionsForRole = () => {
    if (userRole === 'admin') {
      return [
        { 
          title: "Admin AI Assistant", 
          description: "Manage platform with AI", 
          icon: Bot, 
          url: createPageUrl("AdminAI"),
          color: "bg-purple-500"
        },
        { 
          title: "Review Applications", 
          description: "Approve new club requests", 
          icon: FileText, 
          url: createPageUrl("Applications"),
          color: "bg-orange-500"
        },
        { 
          title: "Manage Students", 
          description: "View and manage student profiles", 
          icon: UserCheck, 
          url: createPageUrl("StudentProfiles"),
          color: "bg-green-500"
        },
        { 
          title: "Manage Advisors", 
          description: "Assign clubs to faculty", 
          icon: GraduationCap, 
          url: createPageUrl("AdvisorProfiles"),
          color: "bg-blue-500"
        }
      ];
    } else {
      return [
        { 
          title: "Apply for New Club", 
          description: "Start a new organization", 
          icon: Plus, 
          url: createPageUrl("NewClubApplication"),
          color: "bg-orange-500"
        },
        { 
          title: "Join Clubs", 
          description: "Discover and join clubs", 
          icon: Users, 
          url: createPageUrl("Clubs"),
          color: "bg-blue-500"
        },
        { 
          title: "View Calendar", 
          description: "Check upcoming events", 
          icon: Calendar, 
          url: createPageUrl("Calendar"),
          color: "bg-purple-500"
        },
        { 
          title: "My Applications", 
          description: "Track your applications", 
          icon: Eye, 
          url: createPageUrl("MyApplications"),
          color: "bg-green-500"
        }
      ];
    }
  };

  return (
    <Card className="club-card border-0 shadow-lg mb-8">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-900">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {getActionsForRole().map((action, index) => (
            <Link key={index} to={action.url}>
              <Button
                variant="outline"
                className="w-full h-auto p-4 border-2 border-gray-100 hover:border-gray-200 bg-white/50 hover:bg-white/70 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-col items-center text-center space-y-2">
                  <div className={`p-3 rounded-xl ${action.color} bg-opacity-10`}>
                    <action.icon className={`w-6 h-6 ${action.color.replace('bg-', 'text-')}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">{action.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{action.description}</p>
                  </div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
