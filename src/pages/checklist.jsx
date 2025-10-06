import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Assessment } from "@/entities/Assessment";
import { InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Checklist() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const assessmentId = urlParams.get('id');
  
  const [assessment, setAssessment] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    loadAssessmentAndGenerateQuestions();
  }, []);

  const loadAssessmentAndGenerateQuestions = async () => {
    setLoading(true);
    try {
      const assessmentData = await Assessment.get(assessmentId);
      setAssessment(assessmentData);

      const context = buildContext(assessmentData);
      const generatedQuestions = await generateAdaptiveQuestions(context);
      setQuestions(generatedQuestions);
    } catch (error) {
      console.error("Error loading assessment:", error);
    }
    setLoading(false);
  };

  const buildContext = (data) => {
    let context = "Patient Input:\n";
    if (data.text_symptoms) context += `Symptoms: ${data.text_symptoms}\n`;
    if (data.voice_transcript) context += `Voice Description: ${data.voice_transcript}\n`;
    if (data.symptom_photos?.length) context += `Symptom photos provided: ${data.symptom_photos.length}\n`;
    if (data.lab_report_photos?.length) context += `Lab reports provided: ${data.lab_report_photos.length}\n`;
    return context;
  };

  const generateAdaptiveQuestions = async (context) => {
    const prompt = `Based on the following patient information, generate exactly 10 adaptive medical screening questions.
These should be yes/no or multiple choice questions relevant to the symptoms described.
Make questions progressively more specific based on common symptom patterns.

${context}

Return a JSON array with 10 questions in this exact format:
[
  {
    "question": "Question text here?",
    "type": "yes_no" or "multiple_choice",
    "options": ["Option 1", "Option 2", ...] (only for multiple_choice)
  }
]`;

    try {
      const response = await InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            questions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  question: { type: "string" },
                  type: { type: "string" },
                  options: { type: "array", items: { type: "string" } }
                }
              }
            }
          }
        }
      });

      return response.questions || generateDefaultQuestions();
    } catch (error) {
      return generateDefaultQuestions();
    }
  };

  const generateDefaultQuestions = () => [
    { question: "Are you currently experiencing any pain?", type: "yes_no" },
    { question: "Have these symptoms lasted more than 3 days?", type: "yes_no" },
    { question: "Do you have a fever?", type: "yes_no" },
    { question: "Is the affected area swollen or red?", type: "yes_no" },
    { question: "Have you taken any medication for this?", type: "yes_no" },
    { question: "Do you have any known allergies?", type: "yes_no" },
    { question: "Are you currently taking any other medications?", type: "yes_no" },
    { question: "Have you experienced this condition before?", type: "yes_no" },
    { question: "Is the symptom getting worse, staying the same, or improving?", type: "multiple_choice", options: ["Getting worse", "Staying the same", "Improving"] },
    { question: "Have you consulted a doctor about this previously?", type: "yes_no" }
  ];

  const handleAnswer = (answer) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleComplete = async () => {
    setProcessing(true);
    try {
      const checklistAnswers = questions.map((q, idx) => ({
        question: q.question,
        answer: answers[idx] || "Not answered"
      }));

      await Assessment.update(assessmentId, {
        checklist_answers: checklistAnswers
      });

      navigate(createPageUrl(`Results?id=${assessmentId}`));
    } catch (error) {
      console.error("Error completing checklist:", error);
    }
    setProcessing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600">Generating personalized questions...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const currentAnswer = answers[currentQuestionIndex];
  const canProceed = currentAnswer !== undefined;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Health Checklist</h1>
            <p className="text-gray-600 mt-1">Question {currentQuestionIndex + 1} of {questions.length}</p>
          </div>
          <Badge variant="outline" className="px-4 py-2">
            Step 2 of 2
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>{Math.round(progress)}% Complete</span>
            <span>{questions.length - currentQuestionIndex - 1} remaining</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-none shadow-xl">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-green-50">
            <CardTitle className="text-xl flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {currentQuestionIndex + 1}
              </div>
              <span className="flex-1">{currentQuestion.question}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {currentQuestion.type === "yes_no" ? (
              <RadioGroup value={currentAnswer} onValueChange={handleAnswer}>
                <div className="space-y-3">
                  <div className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    currentAnswer === "Yes" ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-200'
                  }`} onClick={() => handleAnswer("Yes")}>
                    <RadioGroupItem value="Yes" id="yes" />
                    <Label htmlFor="yes" className="flex-1 cursor-pointer text-lg">Yes</Label>
                  </div>
                  <div className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    currentAnswer === "No" ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-200'
                  }`} onClick={() => handleAnswer("No")}>
                    <RadioGroupItem value="No" id="no" />
                    <Label htmlFor="no" className="flex-1 cursor-pointer text-lg">No</Label>
                  </div>
                </div>
              </RadioGroup>
            ) : (
              <RadioGroup value={currentAnswer} onValueChange={handleAnswer}>
                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => (
                    <div 
                      key={idx}
                      className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                        currentAnswer === option ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-200'
                      }`}
                      onClick={() => handleAnswer(option)}
                    >
                      <RadioGroupItem value={option} id={`option-${idx}`} />
                      <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer text-lg">{option}</Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed || processing}
            className="gap-2 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
          >
            {currentQuestionIndex === questions.length - 1 ? (
              processing ? 'Processing...' : (
                <>
                  Complete <CheckCircle className="w-4 h-4" />
                </>
              )
            ) : (
              <>
                Next <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}