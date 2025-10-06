import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/entities/User";
import { Assessment } from "@/entities/Assessment";
import { UploadFile } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Upload, Mic, Type, ArrowRight, X, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

import PhotoCapture from "../components/assessment/PhotoCapture.jsx";
import VoiceRecorder from "../components/assessment/VoiceRecorder.jsx";
import ImageQualityChecker from "../components/assessment/ImageQualityChecker.jsx";

export default function NewAssessment() {
  const navigate = useNavigate();
  const [inputMode, setInputMode] = useState(null);
  const [symptomPhotos, setSymptomPhotos] = useState([]);
  const [labReportPhotos, setLabReportPhotos] = useState([]);
  const [textSymptoms, setTextSymptoms] = useState('');
  const [voiceRecordingUrl, setVoiceRecordingUrl] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handlePhotoCapture = async (file, type) => {
    setUploading(true);
    setError(null);
    try {
      const { file_url } = await UploadFile({ file });
      if (type === 'symptom') {
        setSymptomPhotos(prev => [...prev, file_url]);
      } else {
        setLabReportPhotos(prev => [...prev, file_url]);
      }
    } catch (error) {
      setError("Failed to upload photo. Please try again.");
    }
    setUploading(false);
  };

  const handleVoiceRecording = (audioUrl) => {
    setVoiceRecordingUrl(audioUrl);
  };

  const removePhoto = (url, type) => {
    if (type === 'symptom') {
      setSymptomPhotos(prev => prev.filter(p => p !== url));
    } else {
      setLabReportPhotos(prev => prev.filter(p => p !== url));
    }
  };

  const handleContinue = async () => {
    setUploading(true);
    setError(null);
    try {
      const user = await User.me();
      
      const assessmentData = {
        user_id: user.id,
        status: 'in_progress',
        symptom_photos: symptomPhotos,
        lab_report_photos: labReportPhotos,
        text_symptoms: textSymptoms,
        voice_recording_url: voiceRecordingUrl,
      };

      const assessment = await Assessment.create(assessmentData);
      navigate(createPageUrl(`Checklist?id=${assessment.id}`));
    } catch (error) {
      setError("Failed to create assessment. Please try again.");
    }
    setUploading(false);
  };

  const hasAnyInput = symptomPhotos.length > 0 || labReportPhotos.length > 0 || 
                      textSymptoms.trim() || voiceRecordingUrl;

  const inputOptions = [
    {
      id: 'symptom_photo',
      icon: Camera,
      color: 'blue',
      title: 'Photograph Symptom',
      description: 'Capture visible symptoms',
      content: () => (
        <div className="space-y-4">
          <PhotoCapture 
            onCapture={(file) => handlePhotoCapture(file, 'symptom')}
            disabled={uploading}
          />
          {symptomPhotos.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Captured ({symptomPhotos.length})</p>
              <div className="grid grid-cols-2 gap-2">
                {symptomPhotos.map((url, idx) => (
                  <div key={idx} className="relative group">
                    <img src={url} alt="Symptom" className="w-full h-24 object-cover rounded-xl border border-gray-200" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      onClick={() => removePhoto(url, 'symptom')}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
          <ImageQualityChecker photos={symptomPhotos} />
        </div>
      )
    },
    {
      id: 'lab_photo',
      icon: Upload,
      color: 'green',
      title: 'Upload Lab Report',
      description: 'Share test results',
      content: () => (
        <div className="space-y-4">
          <PhotoCapture 
            onCapture={(file) => handlePhotoCapture(file, 'lab')}
            disabled={uploading}
            allowUpload={true}
          />
          {labReportPhotos.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Uploaded ({labReportPhotos.length})</p>
              <div className="grid grid-cols-2 gap-2">
                {labReportPhotos.map((url, idx) => (
                  <div key={idx} className="relative group">
                    <img src={url} alt="Lab Report" className="w-full h-24 object-cover rounded-xl border border-gray-200" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      onClick={() => removePhoto(url, 'lab')}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )
    },
    {
      id: 'voice',
      icon: Mic,
      color: 'purple',
      title: 'Record Audio',
      description: 'Speak your symptoms',
      content: () => <VoiceRecorder onRecordingComplete={handleVoiceRecording} />
    },
    {
      id: 'text',
      icon: Type,
      color: 'amber',
      title: 'Type Symptoms',
      description: 'Describe in detail',
      content: () => (
        <Textarea
          placeholder="Describe your symptoms in detail... When did they start? How severe are they? Any relevant medical history?"
          value={textSymptoms}
          onChange={(e) => setTextSymptoms(e.target.value)}
          rows={6}
          className="w-full resize-none border-gray-200 focus:border-amber-400 rounded-xl"
        />
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50/50 to-white p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Health Assessment</h1>
            <p className="text-gray-600 mt-2">Choose how you'd like to share your symptoms</p>
          </div>
          <Badge variant="outline" className="px-4 py-2 bg-white text-gray-700 border-gray-300">
            Step 1 of 2
          </Badge>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Alert variant="destructive" className="border-red-200">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <Alert className="border-blue-200 bg-blue-50/50 backdrop-blur-sm">
            <AlertCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription className="text-blue-800">
              You can use multiple methods. More information leads to better analysis.
            </AlertDescription>
          </Alert>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {inputOptions.map((option, index) => {
            const Icon = option.icon;
            const isActive = inputMode === option.id;
            const hasContent = 
              (option.id === 'symptom_photo' && symptomPhotos.length > 0) ||
              (option.id === 'lab_photo' && labReportPhotos.length > 0) ||
              (option.id === 'voice' && voiceRecordingUrl) ||
              (option.id === 'text' && textSymptoms);

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className={`cursor-pointer transition-all duration-300 border-2 ${
                  isActive 
                    ? `border-${option.color}-500 shadow-lg shadow-${option.color}-100` 
                    : hasContent
                    ? 'border-green-200 bg-green-50/30'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-${option.color}-100 rounded-xl flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 text-${option.color}-600`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span>{option.title}</span>
                          {hasContent && !isActive && (
                            <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
                              Added
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm font-normal text-gray-500">{option.description}</div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isActive ? (
                      option.content()
                    ) : (
                      <Button
                        variant={hasContent ? "outline" : "outline"}
                        className={`w-full ${hasContent ? 'border-green-300 text-green-700 bg-green-50' : ''}`}
                        onClick={() => setInputMode(option.id)}
                      >
                        {hasContent ? 'Edit' : `Use ${option.title}`}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {hasAnyInput && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-none shadow-lg bg-blue-600 text-white overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2">Ready for the Next Step?</h3>
                    <p className="text-blue-100">Answer 10 quick questions to complete your assessment</p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 gap-2 px-8 py-6 text-base shadow-xl rounded-xl"
                    onClick={handleContinue}
                    disabled={uploading}
                  >
                    {uploading ? 'Processing...' : (
                      <>
                        Continue <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}