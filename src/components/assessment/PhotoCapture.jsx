import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Upload, RotateCw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function PhotoCapture({ onCapture, disabled, allowUpload = false }) {
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const [error, setError] = useState(null);

  const handleFileSelect = (e, isCamera = false) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image size should be less than 10MB');
      return;
    }

    setError(null);
    onCapture(file);
    
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      <div className="flex gap-2">
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => handleFileSelect(e, true)}
          className="hidden"
        />
        <Button
          onClick={() => cameraInputRef.current?.click()}
          disabled={disabled}
          className="flex-1 gap-2"
          variant="default"
        >
          <Camera className="w-4 h-4" />
          Take Photo
        </Button>

        {allowUpload && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={disabled}
              className="flex-1 gap-2"
              variant="outline"
            >
              <Upload className="w-4 h-4" />
              Upload
            </Button>
          </>
        )}
      </div>

      <div className="text-xs text-gray-500 space-y-1">
        <p>📸 Tips for best results:</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Ensure good lighting</li>
          <li>Keep the camera steady</li>
          <li>Focus on the affected area</li>
          <li>Take multiple angles if needed</li>
        </ul>
      </div>
    </div>
  );
}