import React, { useState, useEffect } from 'react';
import { User } from '@/entities/User';
import { ClubApplication } from '@/entities/ClubApplication';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileHeart, Calendar, User as UserIcon, DollarSign, Target, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function MyApplications() {
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      
      const userApplications = await ClubApplication.filter({ 
        applicant_email: currentUser.email 
      });
      
      // Sort by most recent first
      const sortedApplications = userApplications.sort((a, b) => 
        new Date(b.created_date) - new Date(a.created_date)
      );
      
      setApplications(sortedApplications);
    } catch (err) {
      console.error("Error loading applications:", err);
      setError("Failed to load your applications");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending_advisor: { 
        color: 'bg-yellow-100 text-yellow-800', 
        label: 'Awaiting Advisor Review' 
      },
      pending_admin: { 
        color: 'bg-blue-100 text-blue-800', 
        label: 'Awaiting Admin Approval' 
      },
      approved: { 
        color: 'bg-green-100 text-green-800', 
        label: 'Approved' 
      },
      rejected: { 
        color: 'bg-red-100 text-red-800', 
        label: 'Rejected' 
      }
    };
    
    const config = statusConfig[status] || { 
      color: 'bg-gray-100 text-gray-800', 
      label: status 
    };
    
    return (
      <Badge className={config.color}>
        {config.label}
      </Badge>
    );
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case 'pending_advisor':
        return 'Your application is currently being reviewed by the proposed faculty advisor.';
      case 'pending_admin':
        return 'Your advisor has approved! Now waiting for final administrative approval.';
      case 'approved':
        return 'Congratulations! Your club application has been approved and your club is now active.';
      case 'rejected':
        return 'Unfortunately, your application was not approved. You may submit a new application.';
      default:
        return 'Application status is being processed.';
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 md:p-8 gradient-bg min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/70 rounded-lg">
              <FileHeart className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
              <p className="text-gray-600">Track the status of your club applications.</p>
            </div>
          </div>
          <Card className="club-card">
            <CardContent className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading your applications...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/70 rounded-lg">
              <FileHeart className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
              <p className="text-gray-600">Track the status of your club applications.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button 
              onClick={loadApplications} 
              variant="outline"
              size="sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Link to={createPageUrl('NewClubApplication')}>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                New Application
              </Button>
            </Link>
          </div>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {applications.length === 0 ? (
          <Card className="club-card">
            <CardContent className="p-8 text-center">
              <FileHeart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-semibold mb-2">No Applications Yet</h3>
              <p className="text-gray-600 mb-6">You haven't submitted any club applications.</p>
              <Link to={createPageUrl('NewClubApplication')}>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  Submit Your First Application
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {applications.map((application) => (
              <Card key={application.id} className="club-card border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-gray-900">
                        {application.club_name}
                      </CardTitle>
                      <p className="text-gray-600 mt-1 capitalize">
                        {application.category.replace(/_/g, ' ')} Club
                      </p>
                    </div>
                    {getStatusBadge(application.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <p className="text-gray-700">{application.description}</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <UserIcon className="w-4 h-4" />
                      <span>Advisor: {application.proposed_advisor_email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Submitted: {format(new Date(application.created_date), 'MMM d, yyyy')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Target className="w-4 h-4" />
                      <span>Expected Members: {application.expected_members}</span>
                    </div>
                    {application.initial_budget_request > 0 && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        <span>Budget Request: ${application.initial_budget_request}</span>
                      </div>
                    )}
                  </div>

                  <Alert>
                    <AlertDescription>
                      {getStatusDescription(application.status)}
                    </AlertDescription>
                  </Alert>

                  {application.advisor_feedback && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">Advisor Feedback:</h4>
                      <p className="text-blue-800 text-sm">{application.advisor_feedback}</p>
                    </div>
                  )}

                  {application.admin_feedback && (
                    <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                      <h4 className="font-semibold text-purple-900 mb-2">Admin Feedback:</h4>
                      <p className="text-purple-800 text-sm">{application.admin_feedback}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
