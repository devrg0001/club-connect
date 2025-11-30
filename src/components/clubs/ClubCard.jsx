import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  ArrowRight,
  Check,
  Plus
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ClubCard({ club, isMember, onJoin, onLeave, joinInProgress }) {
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

  const handleActionClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if(isMember) {
      onLeave(club.id);
    } else {
      onJoin(club.id);
    }
  }

  return (
    <Card className="club-card border-0 shadow-lg group overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative h-48">
          {club.image_url ? (
            <img 
              src={club.image_url} 
              alt={club.name} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
          )}
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute top-4 left-4">
            <Badge className={getCategoryColor(club.category)}>
              {club.category.replace(/_/g, ' ')}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 truncate" title={club.name}>{club.name}</h3>
          <p className="text-gray-600 text-sm line-clamp-2 h-10">{club.description}</p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-2" />
            <span>{club.member_count || 0} members</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
            <Link to={createPageUrl(`ClubDetail?id=${club.id}`)} className="flex-1">
              <Button 
                variant="outline" 
                className="w-full border-gray-200 hover:bg-gray-50 transition-colors"
              >
                View Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button
              onClick={handleActionClick}
              disabled={joinInProgress}
              className={`flex-1 ${isMember ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white'}`}
            >
              {isMember ? <Check className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
              {isMember ? 'Joined' : 'Join'}
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
