import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Crown, Shield, User, UserMinus, Edit } from 'lucide-react';
import { ClubMembership } from '@/entities/ClubMembership';
import { User as UserEntity } from '@/entities/User';

export default function ClubMembers({ clubId, isLeader, onRefresh }) {
  const [members, setMembers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMembers();
  }, [clubId]);

  const loadMembers = async () => {
    if (!clubId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Add small delay to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const [memberships, user] = await Promise.all([
        ClubMembership.filter({ club_id: clubId, status: 'approved' }),
        UserEntity.me()
      ]);
      
      setMembers(memberships || []);
      setCurrentUser(user);
    } catch (err) {
      console.error('Error loading members:', err);
      setError('Failed to load members');
      setMembers([]); // Fallback to empty array
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveMember = async (membershipId) => {
    if (!isLeader) return;
    
    try {
      await ClubMembership.delete(membershipId);
      await loadMembers(); // Reload members
      if (onRefresh) onRefresh(); // Refresh parent component
    } catch (err) {
      console.error('Error removing member:', err);
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'president':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'vice_president':
      case 'treasurer':
      case 'secretary':
      case 'officer':
        return <Shield className="w-4 h-4 text-blue-500" />;
      default:
        return <User className="w-4 h-4 text-gray-500" />;
    }
  };

  if (isLoading) {
    return (
      <Card className="club-card border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="club-card border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="text-center py-8">
            <p className="text-red-500">{error}</p>
            <Button onClick={loadMembers} className="mt-2">Try Again</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="club-card border-0 shadow-lg">
      <CardHeader>
        <CardTitle>Members ({members.length})</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full py-8">No members yet.</p>
          ) : (
            members.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-white/50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${member.user_name || member.user_email}`} />
                    <AvatarFallback>{(member.user_name || member.user_email)?.charAt(0) || 'U'}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900">{member.user_name || member.user_email}</h4>
                    <p className="text-sm text-gray-600 capitalize">{(member.role || 'member').replace('_', ' ')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div title={(member.role || 'member').replace('_', ' ')}>
                    {getRoleIcon(member.role)}
                  </div>
                  {isLeader && member.user_email !== currentUser?.email && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveMember(member.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <UserMinus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
