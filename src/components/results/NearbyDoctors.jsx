import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Navigation } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function NearbyDoctors({ doctors }) {
  if (!doctors || doctors.length === 0) {
    return (
      <Card className="border-none shadow-lg">
        <CardHeader className="border-b">
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Nearby Specialists
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-gray-500 text-center">No doctor recommendations available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-none shadow-lg">
      <CardHeader className="border-b">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Nearby Specialists
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {doctors.slice(0, 3).map((doctor, idx) => (
            <div key={idx}>
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{doctor.name}</h4>
                    <p className="text-sm text-blue-600">{doctor.specialty}</p>
                  </div>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Navigation className="w-3 h-3" />
                    {doctor.distance}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{doctor.address}</p>
                <Button 
                  size="sm" 
                  className="w-full gap-2"
                  onClick={() => window.open(`tel:${doctor.phone}`)}
                >
                  <Phone className="w-3 h-3" />
                  {doctor.phone}
                </Button>
              </div>
              {idx < doctors.length - 1 && <Separator className="my-4" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}