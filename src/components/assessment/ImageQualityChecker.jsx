import React from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle } from "lucide-react";

export default function ImageQualityChecker({ photos }) {
  if (photos.length === 0) return null;

  const hasMultipleAngles = photos.length > 1;

  return (
    <div className="space-y-2">
      {hasMultipleAngles ? (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800 text-sm">
            Great! Multiple photos will help improve accuracy.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert className="border-amber-200 bg-amber-50">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-amber-800 text-sm">
            Consider adding more photos from different angles for better results.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}