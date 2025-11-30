import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';
export default function Resources() {
  return (
    <div className="p-4 md:p-8 gradient-bg min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/70 rounded-lg"><BookOpen className="w-6 h-6 text-blue-600" /></div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Resources</h1>
              <p className="text-gray-600">Helpful documents and guides for clubs and advisors.</p>
            </div>
        </div>
        <Card className="club-card">
          <CardContent className="p-8 text-center">
            <p className="text-gray-600">Resources page is under construction.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
