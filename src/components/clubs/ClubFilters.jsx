import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ClubFilters({ selectedCategory, onCategoryChange }) {
  const categories = [
    { id: 'all', name: 'All Categories', count: 0 },
    { id: 'academic', name: 'Academic', count: 0 },
    { id: 'sports', name: 'Sports', count: 0 },
    { id: 'arts', name: 'Arts & Culture', count: 0 },
    { id: 'community_service', name: 'Community Service', count: 0 },
    { id: 'professional', name: 'Professional', count: 0 },
    { id: 'cultural', name: 'Cultural', count: 0 },
    { id: 'hobby', name: 'Hobby', count: 0 },
    { id: 'technology', name: 'Technology', count: 0 }
  ];

  return (
    <Card className="club-card border-0 shadow-lg mb-6">
      <CardContent className="p-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className={`transition-all ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/70 border-gray-200 hover:bg-white'
              }`}
            >
              {category.name}
              {category.count > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {category.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
