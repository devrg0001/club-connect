import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, UserPlus, UserMinus, Settings, Loader2 } from 'lucide-react';

export default function ClubHeader({ club, isMember, isLeader, onJoin, onLeave, actionInProgress, memberCount, userRole }) {
  const getCategoryColor = (category) => {
    const colors = {
      academic: 'bg-blue-100 text-blue-800',
      sports: 'bg-green-100 text-green-800',
      arts: 'bg-purple-100 text-purple-800',
      community_service: 'bg-yellow-100 text-yellow-800',
      professional: 'bg-indigo-100 text-indigo-800',
      cultural: 'bg-pink-100 text-pink-800',
      hobby: 'bg-orange-100 text-orange-800',
      technology: 'bg-cyan-100 text-cyan-800'
    };
    return colors[club.category] || 'bg-gray-100 text-gray-800';
  };

  const getJoinButton = () => {
    if (userRole !== 'student') return null;
    
    if (isMember) {
      return (
        <Button 
          onClick={onLeave}
          variant="outline"
          disabled={actionInProgress}
          className="border-rose-200 text-rose-600 hover:bg-rose-50"
        >
          {actionInProgress ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <UserMinus className="w-4 h-4 mr-2" />}
          Leave Club
        </Button>
      );
    } else {
      return (
        <Button 
          onClick={onJoin}
          disabled={actionInProgress}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
        >
          {actionInProgress ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <UserPlus className="w-4 h-4 mr-2" />}
          Join Club
        </Button>
      );
    }
  };

  return (
    <Card className="club-card border-0 shadow-xl overflow-hidden">
      <CardContent className="p-0">
        <div className="relative">
          <div className="h-64 bg-gradient-to-r from-purple-400 to-pink-400 relative overflow-hidden">
            {club.image_url && (
              <img 
                src={club.image_url} 
                alt={club.name}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
              <div className="p-8 text-white">
                <Badge className={getCategoryColor(club.category)}>
                  {club.category.replace(/_/g, ' ')}
                </Badge>
                <h1 className="text-4xl font-bold my-2">{club.name}</h1>
                <div className="flex items-center gap-1 text-lg opacity-90">
                  <Users className="w-5 h-5" />
                  <span>{memberCount} members</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            {getJoinButton()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
