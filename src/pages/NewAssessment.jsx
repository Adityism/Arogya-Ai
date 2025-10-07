import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Assessment } from "../entities/Assessment";
import { analyzeWithGemini, getFinalAnalysis } from "../integrations/Core";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Camera, Upload, Mic, Type, ArrowRight, X, AlertCircle, Loader2, Send } from "lucide-react";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { motion } from "framer-motion";
import { Progress } from "../components/ui/progress";

import PhotoCapture from "../components/assessment/PhotoCapture.jsx";
import VoiceRecorder from "../components/assessment/VoiceRecorder.jsx";

export default function NewAssessment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  // Step 1: Input collection
  const [symptomPhotos, setSymptomPhotos] = useState([]);
  const [textSymptoms, setTextSymptoms] = useState('');
  const [voiceRecordingUrl, setVoiceRecordingUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Step 2: AI-generated questions
  const [analysis, setAnalysis] = useState(null);
  const [answers, setAnswers] = useState(Array(10).fill(''));

  const handlePhotoCapture = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setSymptomPhotos(prev => [...prev, reader.result]);
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = (index) => {
    setSymptomPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleInitialAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const initialInput = {
        text: textSymptoms,
        image: symptomPhotos[0],
        voice: voiceRecordingUrl,
      };
      const result = await analyzeWithGemini(initialInput);
      setAnalysis(result);
      setStep(2);
    } catch (err) {
      setError("Failed to analyze symptoms. Please try again.");
      console.error(err);
    }
    setIsLoading(false);
  };

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmitAssessment = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const questionsAndAnswers = analysis.follow_up_questions.map((q, i) => ({
        question: q,
        answer: answers[i],
      }));

      const finalAnalysis = await getFinalAnalysis(textSymptoms, questionsAndAnswers);

      const assessmentData = {
        status: 'completed',
        symptom_photos: symptomPhotos,
        text_symptoms: textSymptoms,
        voice_recording_url: voiceRecordingUrl,
        ai_analysis: finalAnalysis,
        questions_and_answers: questionsAndAnswers,
        created_date: new Date().toISOString(),
      };

      const assessment = await Assessment.create(assessmentData);
      navigate(createPageUrl(`Results?id=${assessment.id}`));
    } catch (err) {
      setError("Failed to create final assessment. Please try again.");
      console.error(err);
    }
    setIsLoading(false);
  };

  const hasAnyInput = symptomPhotos.length > 0 || textSymptoms.trim() || voiceRecordingUrl;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const renderStep1 = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">New Health Assessment</h1>
        <p className="text-gray-600 mt-2">Describe your symptoms using one or more methods below.</p>
      </div>

      {error && (
        <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertDescription>{error}</AlertDescription></Alert>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div custom={0} variants={cardVariants} initial="hidden" animate="visible">
          <Card className="h-full rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                <Camera className="w-8 h-8 text-blue-600"/>
              </div>
              <CardTitle>Photograph Symptom</CardTitle>
            </CardHeader>
            <CardContent>
              <PhotoCapture onCapture={handlePhotoCapture} disabled={isLoading} />
              {symptomPhotos.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {symptomPhotos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img src={photo} alt={`Symptom ${index + 1}`} className="w-full h-20 object-cover rounded-lg" />
                      <Button size="icon" variant="destructive" className="absolute top-1 right-1 w-5 h-5 opacity-0 group-hover:opacity-100" onClick={() => removePhoto(index)}><X className="w-3 h-3" /></Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible">
          <Card className="h-full rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                <Mic className="w-8 h-8 text-purple-600"/>
              </div>
              <CardTitle>Record Audio</CardTitle>
            </CardHeader>
            <CardContent><VoiceRecorder onRecordingComplete={setVoiceRecordingUrl} /></CardContent>
          </Card>
        </motion.div>

        <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible">
          <Card className="h-full rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-2">
                <Type className="w-8 h-8 text-amber-600"/>
              </div>
              <CardTitle>Type Symptoms</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Describe your symptoms in detail..."
                value={textSymptoms}
                onChange={(e) => setTextSymptoms(e.target.value)}
                rows={5}
                className="w-full resize-none rounded-lg"
              />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {hasAnyInput && (
        <div className="flex justify-end mt-8">
          <Button size="lg" onClick={handleInitialAnalysis} disabled={isLoading} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-6 text-lg shadow-lg">
            {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Processing...</> : <>Continue to Questions <ArrowRight className="w-5 h-5 ml-2" /></>}
          </Button>
        </div>
      )}
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Answer These Questions</h1>
        <p className="text-gray-600 mt-2">Your answers will help the AI provide a more accurate analysis.</p>
      </div>

      {error && (
        <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertDescription>{error}</AlertDescription></Alert>
      )}

      <Card className="rounded-xl shadow-md">
        <CardContent className="p-6 space-y-6">
          {analysis?.follow_up_questions.map((q, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <label htmlFor={`q-${index}`} className="font-medium text-gray-800">{`${index + 1}. ${q}`}</label>
              <Input 
                id={`q-${index}`} 
                value={answers[index]} 
                onChange={(e) => handleAnswerChange(index, e.target.value)} 
                placeholder="Your answer..."
                className="rounded-lg"
              />
            </motion.div>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-end mt-8">
        <Button size="lg" onClick={handleSubmitAssessment} disabled={isLoading} className="bg-green-600 hover:bg-green-700 text-white rounded-full px-10 py-6 text-lg shadow-lg">
          {isLoading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Submitting...</> : <>Submit for Final Analysis <Send className="w-5 h-5 ml-2" /></>}
        </Button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Progress value={step === 1 ? 33 : 66} className="w-full" />
          <div className="flex justify-between text-sm text-gray-500 mt-2">
            <span>Symptom Input</span>
            <span>AI Questions</span>
            <span>Results</span>
          </div>
        </div>
        {step === 1 ? renderStep1() : renderStep2()}
      </div>
    </div>
  );
}
