import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Check, X } from 'lucide-react';
import { format } from 'date-fns';
import { BudgetRequest } from '@/entities/BudgetRequest';
import { Club } from '@/entities/Club';

export default function BudgetRequestList({ requests, onAction, isLoading }) {
  const [processingId, setProcessingId] = useState(null);
  const [clubs, setClubs] = useState({});

  React.useEffect(() => {
    async function fetchClubs() {
      const clubIds = [...new Set(requests.map(r => r.club_id))];
      if(clubIds.length > 0) {
        const clubData = await Club.list();
        const clubMap = clubData.reduce((acc, club) => {
          acc[club.id] = club;
          return acc;
        }, {});
        setClubs(clubMap);
      }
    }
    if (requests.length > 0) {
      fetchClubs();
    }
  }, [requests]);

  const handleApproval = async (req, approved) => {
    setProcessingId(req.id);
    try {
      const status = approved ? 'approved' : 'rejected';
      await BudgetRequest.update(req.id, { status, approved_amount: approved ? req.requested_amount : 0 });

      if (approved) {
        const club = clubs[req.club_id];
        if (club) {
          const newBudget = (club.current_budget || 0) + req.requested_amount;
          await Club.update(club.id, { current_budget: newBudget });
        }
      }
      onAction();
    } catch(e) { console.error(e); }
    setProcessingId(null);
  };

  if (isLoading) return <Card className="mt-4"><CardContent className="p-6 text-center text-gray-500">Loading budget requests...</CardContent></Card>;
  
  if (requests.length === 0) {
    return <Card className="mt-4"><CardContent className="p-6 text-center text-gray-500">No pending budget requests.</CardContent></Card>;
  }

  return (
    <Card className="mt-4 club-card border-0 shadow-lg">
      <CardContent className="p-6">
        <Accordion type="single" collapsible className="w-full">
          {requests.map(req => (
            <AccordionItem value={req.id} key={req.id}>
              <AccordionTrigger>
                <div className="flex justify-between items-center w-full pr-4">
                  <div className="text-left">
                    <p className="font-semibold">${req.requested_amount} for {clubs[req.club_id]?.name || '...'}</p>
                    <p className="text-sm text-gray-500">{req.purpose}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4">
                <p className="text-sm"><strong>Breakdown:</strong> {req.detailed_breakdown}</p>
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="destructive" size="sm" onClick={() => handleApproval(req, false)} disabled={processingId === req.id}><X className="w-4 h-4 mr-1"/>Reject</Button>
                  <Button size="sm" onClick={() => handleApproval(req, true)} disabled={processingId === req.id} className="bg-green-600 hover:bg-green-700"><Check className="w-4 h-4 mr-1"/>Approve</Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
