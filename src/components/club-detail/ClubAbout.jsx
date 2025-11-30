import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, MapPin, Mail, Users, CheckCircle, Target } from 'lucide-react';

export default function ClubAbout({ club }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="club-card border-0 shadow-lg h-full">
          <CardHeader>
            <CardTitle>About {club.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-700">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center"><Target className="w-5 h-5 mr-2 text-purple-500" />Goals & Objectives</h4>
              <p className="pl-7">{club.goals || "The club's goals have not been defined yet."}</p>
            </div>
            {club.requirements && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-green-500" />Membership Requirements</h4>
                <p className="pl-7">{club.requirements}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="club-card border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Club Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2" />
              <span>{club.meeting_schedule || 'TBD'}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{club.meeting_location || 'TBD'}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              <a href={`mailto:${club.contact_email}`} className="hover:underline">{club.contact_email || 'N/A'}</a>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Users className="w-4 h-4 mr-2" />
              <span>Up to {club.max_members || 'unlimited'} members</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
