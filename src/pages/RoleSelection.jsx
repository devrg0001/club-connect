import React from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, UserCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function RoleSelection() {
  const navigate = useNavigate();

  const selectRole = async (role) => {
    try {
      // Try to update existing user or create new one
      await User.updateMyUserData({ 
        role: role,
        full_name: role === 'admin' ? 'Admin User' : 'Student User',
        email: role === 'admin' ? 'admin@university.edu' : 'student@university.edu'
      });
    } catch (error) {
      // If updateMyUserData fails, try to use login to create user context
      try {
        await User.login();
        // After login, set the role
        await User.updateMyUserData({ 
          role: role,
          full_name: role === 'admin' ? 'Admin User' : 'Student User',
          email: role === 'admin' ? 'admin@university.edu' : 'student@university.edu'
        });
      } catch (loginError) {
        console.error("Error with login:", loginError);
      }
    }
    
    // Navigate to dashboard regardless
    navigate(createPageUrl('Dashboard'));
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to ClubHub</h1>
          <p className="text-xl text-gray-600">Choose your role to explore the platform</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="club-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group" onClick={() => selectRole('student')}>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UserCheck className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-900">Student View</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">Experience the platform as a student. Join clubs, create applications, and view events.</p>
              <ul className="text-sm text-gray-500 space-y-2 mb-6">
                <li>• Join and explore clubs</li>
                <li>• Apply for new clubs</li>
                <li>• Track applications</li>
                <li>• View events and announcements</li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white">
                Enter as Student
              </Button>
            </CardContent>
          </Card>

          <Card className="club-card border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer group" onClick={() => selectRole('admin')}>
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-900">Administrator View</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">Access the full administrative panel. Manage clubs, review applications, and oversee all activities.</p>
              <ul className="text-sm text-gray-500 space-y-2 mb-6">
                <li>• Manage all clubs and members</li>
                <li>• Review and approve applications</li>
                <li>• Create and edit events</li>
                <li>• Full administrative control</li>
              </ul>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                Enter as Administrator
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">This is a demo environment. You can switch between roles at any time using the sidebar.</p>
        </div>
      </div>
    </div>
  );
}
