import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Assessment } from "../entities/Assessment";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  AlertCircle, 
  Download, 
  Share2,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  MessageSquare
} from "lucide-react";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Progress } from "../components/ui/progress";
import ResultsChart from "../components/results/ResultsChart.jsx";
import NearbyDoctors from "../components/results/NearbyDoctors.jsx";
import PDFExport from "../components/results/PDFExport.jsx";

export default function Results() {
  const [searchParams] = useSearchParams();
  const assessmentId = searchParams.get('id');
  
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (assessmentId) {
      loadResults();
    }
  }, [assessmentId]);

  const loadResults = async () => {
    setLoading(true);
    try {
      const assessmentData = await Assessment.get(assessmentId);
      setAssessment(assessmentData);
    } catch (error) {
      console.error("Error loading results:", error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-xl font-medium text-gray-900">Loading your results...</p>
          <p className="text-gray-600">This may take a moment.</p>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Assessment not found.</h2>
      </div>
    );
  }

  const { ai_analysis, questions_and_answers } = assessment;
  
  const triageConfig = {
    urgent: { color: 'red', icon: AlertTriangle, label: 'Urgent - Seek Immediate Care' },
    see_doctor: { color: 'amber', icon: Clock, label: 'See Doctor Soon' },
    self_care: { color: 'green', icon: CheckCircle, label: 'Monitor Symptoms at Home' },
    monitor: { color: 'green', icon: CheckCircle, label: 'Monitor Symptoms' },
  };

  const triage = triageConfig[ai_analysis.triage_level] || triageConfig.monitor;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Assessment Results</h1>
            <p className="text-gray-600 mt-1">
              Completed on {new Date(assessment.created_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
          <div className="flex gap-3">
            <PDFExport assessment={assessment} />
            <Button variant="outline" className="gap-2"><Share2 className="w-4 h-4" />Share</Button>
          </div>
        </div>

        {/* Disclaimer */}
        <Alert variant="destructive">
          <AlertCircle className="h-5 w-5" />
          <AlertDescription className="font-medium">
            <strong>Medical Disclaimer:</strong> This is an AI-generated pre-diagnosis for informational purposes only. It is NOT a substitute for professional medical advice.
          </AlertDescription>
        </Alert>

        {/* Triage Level */}
        <Card className={`border-${triage.color}-500/50 bg-${triage.color}-50`}>
          <CardHeader className="flex flex-row items-center gap-4">
            <triage.icon className={`w-8 h-8 text-${triage.color}-600`} />
            <div>
              <CardTitle className={`text-${triage.color}-800`}>{triage.label}</CardTitle>
              <p className="text-sm text-gray-600">Based on your symptoms, our AI suggests this level of care.</p>
            </div>
          </CardHeader>
        </Card>

        {/* AI Analysis */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>AI-Powered Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Possible Conditions</h3>
                  <p className="text-sm text-gray-500 mb-2">Our AI has identified the following potential conditions based on your symptoms.</p>
                  <div className="flex flex-wrap gap-2">
                    {ai_analysis.conditions.map(c => (
                      <Badge key={c.name} variant="secondary" className="text-base">{c.name} ({(c.probability * 100).toFixed(0)}%)</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mt-4">Summary</h3>
                  <p className="text-gray-700">{ai_analysis.summary}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <ResultsChart conditions={ai_analysis.conditions} />
        </div>

        {/* Questions & Answers */}
        <Card>
          <CardHeader>
            <CardTitle>Your Symptom Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {questions_and_answers.map(qa => (
                <li key={qa.question} className="text-sm">
                  <span className="font-semibold">{qa.question}:</span> {qa.answer}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <NearbyDoctors location={assessment.location} />
      </div>
    </div>
  );
}
