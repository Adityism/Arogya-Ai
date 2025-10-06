import React, { useState, useEffect } from "react";
import { Assessment } from "@/entities/Assessment";
import { User } from "@/entities/User";
import { InvokeLLM } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertCircle, 
  Download, 
  Phone, 
  MapPin,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  Share2
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

import ResultsChart from "../components/results/ResultsChart.jsx";
import NearbyDoctors from "../components/results/NearbyDoctors.jsx";
import PDFExport from "../components/results/PDFExport.jsx";

export default function Results() {
  const urlParams = new URLSearchParams(window.location.search);
  const assessmentId = urlParams.get('id');
  
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    setLoading(true);
    try {
      const assessmentData = await Assessment.get(assessmentId);
      
      if (!assessmentData.ai_analysis) {
        await generateAnalysis(assessmentData);
      } else {
        setAssessment(assessmentData);
      }
    } catch (error) {
      console.error("Error loading results:", error);
    }
    setLoading(false);
  };

  const generateAnalysis = async (data) => {
    setGenerating(true);
    try {
      const user = await User.me();
      
      const context = buildAnalysisContext(data);
      const prompt = `As a medical AI assistant, analyze the following patient information and provide a pre-diagnosis assessment.

${context}

Provide:
1. Top 3 most likely conditions with probability percentages (must add up to 100%)
2. Brief explanation for each condition
3. Triage level: "urgent" (needs immediate attention), "see_doctor" (should see doctor soon), or "monitor" (can monitor at home)
4. Clear recommendations for next steps
5. Overall confidence score (0-1)

Return in this JSON format:
{
  "conditions": [
    {"name": "Condition name", "probability": 45, "explanation": "Why this is likely..."},
    {"name": "Second condition", "probability": 35, "explanation": "..."},
    {"name": "Third condition", "probability": 20, "explanation": "..."}
  ],
  "triage_level": "see_doctor",
  "recommendations": "Clear actionable advice...",
  "confidence_score": 0.75
}`;

      const analysis = await InvokeLLM({
        prompt,
        file_urls: [...(data.symptom_photos || []), ...(data.lab_report_photos || [])],
        response_json_schema: {
          type: "object",
          properties: {
            conditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  probability: { type: "number" },
                  explanation: { type: "string" }
                }
              }
            },
            triage_level: { type: "string" },
            recommendations: { type: "string" },
            confidence_score: { type: "number" }
          }
        }
      });

      const nearbyDoctors = await generateNearbyDoctors(user.city, analysis.conditions[0].name);

      const updatedAssessment = await Assessment.update(assessmentId, {
        ai_analysis: analysis,
        nearby_doctors: nearbyDoctors,
        status: 'completed'
      });

      setAssessment(updatedAssessment);
    } catch (error) {
      console.error("Error generating analysis:", error);
    }
    setGenerating(false);
  };

  const buildAnalysisContext = (data) => {
    let context = "";
    if (data.text_symptoms) context += `Symptoms: ${data.text_symptoms}\n`;
    if (data.voice_transcript) context += `Voice: ${data.voice_transcript}\n`;
    if (data.checklist_answers) {
      context += "Checklist:\n";
      data.checklist_answers.forEach(qa => {
        context += `- ${qa.question} ${qa.answer}\n`;
      });
    }
    return context;
  };

  const generateNearbyDoctors = async (city, condition) => {
    const prompt = `Generate 5 realistic doctor recommendations for ${condition} in ${city || 'the local area'}.
Return JSON array with: name, specialty, phone, address, distance (e.g., "2.5 km")`;

    try {
      const response = await InvokeLLM({
        prompt,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            doctors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  specialty: { type: "string" },
                  phone: { type: "string" },
                  address: { type: "string" },
                  distance: { type: "string" }
                }
              }
            }
          }
        }
      });
      return response.doctors || [];
    } catch {
      return [];
    }
  };

  if (loading || generating) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-xl font-medium text-gray-900">Analyzing your health data...</p>
          <p className="text-gray-600">This may take a moment</p>
        </div>
      </div>
    );
  }

  if (!assessment) return null;

  const { ai_analysis } = assessment;
  const triageConfig = {
    urgent: { 
      color: 'bg-red-100 text-red-800 border-red-200', 
      icon: AlertTriangle, 
      label: 'Urgent - Seek Immediate Care',
      iconColor: 'text-red-600'
    },
    see_doctor: { 
      color: 'bg-amber-100 text-amber-800 border-amber-200', 
      icon: Clock, 
      label: 'See Doctor Soon',
      iconColor: 'text-amber-600'
    },
    monitor: { 
      color: 'bg-green-100 text-green-800 border-green-200', 
      icon: CheckCircle, 
      label: 'Monitor Symptoms',
      iconColor: 'text-green-600'
    }
  };

  const triage = triageConfig[ai_analysis.triage_level] || triageConfig.monitor;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Assessment Results</h1>
            <p className="text-gray-600 mt-1">
              Completed on {new Date(assessment.created_date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric'
              })}
            </p>
          </div>
          <div className="flex gap-3">
            <PDFExport assessment={assessment} />
            <Button variant="outline" className="gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Disclaimer */}
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-red-800 font-medium">
            <strong>Medical Disclaimer:</strong> This is a probability-based pre-diagnosis for informational purposes only. 
            It is NOT a final medical diagnosis. Please consult a qualified healthcare professional for proper evaluation and treatment.
          </AlertDescription>
        </Alert>

        {/* Triage Alert */}
        <Card className={`border-2 ${triage.color}`}>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full ${triage.color} flex items-center justify-center`}>
                <triage.icon className={`w-8 h-8 ${triage.iconColor}`} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-1">{triage.label}</h3>
                <p className="font-medium">{ai_analysis.recommendations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Results Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Conditions */}
            <Card className="border-none shadow-lg">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Possible Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {ai_analysis.conditions.map((condition, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="text-lg font-semibold">
                            #{idx + 1}
                          </Badge>
                          <h4 className="text-lg font-bold text-gray-900">{condition.name}</h4>
                        </div>
                        <p className="text-gray-600 text-sm">{condition.explanation}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-3xl font-bold text-blue-600">{condition.probability}%</div>
                        <div className="text-xs text-gray-500">probability</div>
                      </div>
                    </div>
                    <Progress value={condition.probability} className="h-2" />
                    {idx < ai_analysis.conditions.length - 1 && <Separator className="my-4" />}
                  </div>
                ))}

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">AI Confidence Score</span>
                    <span className="text-lg font-bold text-gray-900">
                      {Math.round(ai_analysis.confidence_score * 100)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chart */}
            <ResultsChart conditions={ai_analysis.conditions} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <NearbyDoctors doctors={assessment.nearby_doctors} />

            <Card className="border-none shadow-lg">
              <CardHeader className="border-b bg-blue-50">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <Button variant="destructive" className="w-full gap-2" size="lg">
                  <Phone className="w-4 h-4" />
                  Call Emergency (911)
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Phone className="w-4 h-4" />
                  Call Doctor
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <MapPin className="w-4 h-4" />
                  Find Nearest Hospital
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}