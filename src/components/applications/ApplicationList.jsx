import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { User, Calendar, Check, X, Shield, Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ClubApplication } from '@/entities/ClubApplication';
import { Club } from '@/entities/Club';

export default function ApplicationList({ applications, userRole, onAction, isLoading }) {
  const [processingId, setProcessingId] = useState(null);

  const handleAdvisorApproval = async (app, approved) => {
    setProcessingId(app.id);
    try {
      if (approved) {
        await ClubApplication.update(app.id, { status: 'pending_admin' });
      } else {
        await ClubApplication.update(app.id, { status: 'rejected' });
      }
      onAction();
    } catch(e) { console.error(e) }
    setProcessingId(null);
  }
  
  const handleAdminApproval = async (app, approved) => {
    setProcessingId(app.id);
    try {
      if (approved) {
        // Create the club
        await Club.create({
          name: app.club_name,
          description: app.description,
          category: app.category,
          president_email: app.applicant_email,
          advisor_email: app.proposed_advisor_email,
          advisor_status: 'approved',
          meeting_schedule: app.meeting_schedule,
          meeting_location: app.meeting_location,
          goals: app.goals,
          current_budget: app.initial_budget_request,
          status: 'active'
        });
        // Update application status
        await ClubApplication.update(app.id, { status: 'approved' });
      } else {
        await ClubApplication.update(app.id, { status: 'rejected' });
      }
      onAction();
    } catch(e) { console.error(e) }
    setProcessingId(null);
  }

  const getStatusBadge = (status) => {
    if (status === 'pending_advisor') return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800"><Shield className="w-3 h-3 mr-1" />Advisor Review</Badge>;
    if (status === 'pending_admin') return <Badge variant="secondary" className="bg-blue-100 text-blue-800"><Send className="w-3 h-3 mr-1" />Admin Review</Badge>;
    return <Badge>{status}</Badge>
  }

  if (isLoading) return <Card className="mt-4"><CardContent className="p-6 text-center text-gray-500">Loading applications...</CardContent></Card>;

  if (applications.length === 0) {
    return <Card className="mt-4"><CardContent className="p-6 text-center text-gray-500">No pending applications found.</CardContent></Card>;
  }

  return (
    <Card className="mt-4 club-card border-0 shadow-lg">
      <CardContent className="p-6">
        <Accordion type="single" collapsible className="w-full">
          {applications.map(app => (
            <AccordionItem value={app.id} key={app.id}>
              <AccordionTrigger>
                <div className="flex justify-between items-center w-full pr-4">
                  <div className="text-left">
                    <p className="font-semibold">{app.club_name}</p>
                    <p className="text-sm text-gray-500">{app.category.replace(/_/g, ' ')}</p>
                  </div>
                  {getStatusBadge(app.status)}
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-sm">{app.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-500" /><span>Applicant: {app.applicant_email}</span></div>
                  <div className="flex items-center gap-2"><User className="w-4 h-4 text-gray-500" /><span>Advisor: {app.proposed_advisor_email}</span></div>
                  <div className="flex items-center gap-2 col-span-2"><Calendar className="w-4 h-4 text-gray-500" /><span>Submitted: {formatDistanceToNow(new Date(app.created_date), { addSuffix: true })}</span></div>
                </div>
                {userRole === 'teacher' && app.status === 'pending_advisor' && (
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" size="sm" onClick={() => handleAdvisorApproval(app, false)} disabled={processingId === app.id}>Reject</Button>
                    <Button size="sm" onClick={() => handleAdvisorApproval(app, true)} disabled={processingId === app.id} className="bg-green-600 hover:bg-green-700"><Check className="w-4 h-4 mr-1" />Approve & Forward</Button>
                  </div>
                )}
                {userRole === 'admin' && app.status === 'pending_admin' && (
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="destructive" size="sm" onClick={() => handleAdminApproval(app, false)} disabled={processingId === app.id}><X className="w-4 h-4 mr-1"/>Reject</Button>
                    <Button size="sm" onClick={() => handleAdminApproval(app, true)} disabled={processingId === app.id} className="bg-green-600 hover:bg-green-700"><Check className="w-4 h-4 mr-1"/>Final Approve</Button>
                  </div>
                )}
                 {userRole === 'admin' && app.status === 'pending_advisor' && (
                  <p className="text-sm text-center text-yellow-600 p-2 bg-yellow-50 rounded-md">Awaiting advisor approval before admin review.</p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
