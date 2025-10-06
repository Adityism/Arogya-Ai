import React, { useState, useEffect } from "react";
import { Assessment } from "@/entities/Assessment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Activity, FileText, AlertCircle, CheckCircle, Clock, ArrowRight, Shield, Sparkles } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConsentDialog, setShowConsentDialog] = useState(false);
  const [consentChecks, setConsentChecks] = useState({
    dataUsage: false,
    notDiagnosis: false,
    locationAccess: false
  });

  useEffect(() => {
    const consentGiven = localStorage.getItem("arogya_consent") === "true";
    if (!consentGiven) {
      setShowConsentDialog(true);
    }
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    setLoading(true);
    try {
      const userAssessments = await Assessment.filter({}, '-created_date', 5);
      setAssessments(userAssessments);
    } catch (error) {
      console.error("Error loading assessments:", error);
    }
    setLoading(false);
  };

  const handleConsentGiven = async () => {
    if (Object.values(consentChecks).every(v => v)) {
      localStorage.setItem("arogya_consent", "true");
      setShowConsentDialog(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center flex-1">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-600 font-medium">Loading your health dashboard...</p>
        </div>
      </div>
    );
  }

  const recentCompletedAssessments = assessments.filter(a => a.status === 'completed');

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-8 py-12">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Health Assistant
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Your Health,<br />
              <span className="text-blue-600">Simplified</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Get instant pre-diagnosis insights with our AI assistant. Share symptoms through photos, voice, or text, and connect with local healthcare providers.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/newassessment">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 px-8 py-6 text-lg rounded-2xl">
                  Start Assessment <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-2xl border-2">
                Learn More
              </Button>
            </div>
          </div>
          {/* Illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-green-100/50 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="/doctor-hero.png" alt="AI Doctor Assistant" className="w-4/5 max-w-xs md:max-w-md lg:max-w-lg aspect-square object-contain drop-shadow-2xl mx-auto" />
              </div>
              {/* Floating icons */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <Activity className="w-8 h-8 text-blue-600" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-10 left-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <CheckCircle className="w-8 h-8 text-green-600" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <Alert className="border-amber-200 bg-amber-50/50 backdrop-blur-sm mb-8">
          <AlertCircle className="h-5 w-5 text-amber-600" />
          <AlertDescription className="text-amber-900 ml-2">
            <strong className="font-semibold">Medical Disclaimer:</strong> Arogya AI provides informational pre-diagnosis only. Always consult qualified healthcare professionals for medical advice.
          </AlertDescription>
        </Alert>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-2">
                <FileText className="w-7 h-7 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{assessments.length}</div>
              <div className="text-sm text-gray-600 mt-1">Total Assessments</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-2">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{recentCompletedAssessments.length}</div>
              <div className="text-sm text-gray-600 mt-1">Completed</div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 flex flex-col items-center">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-2">
                <Clock className="w-7 h-7 text-amber-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{assessments.filter(a => a.status === 'in_progress').length}</div>
              <div className="text-sm text-gray-600 mt-1">In Progress</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Assessments */}
        {assessments.length > 0 ? (
          <Card className="border-none shadow-sm bg-white/80 backdrop-blur-sm">
            <CardHeader className="border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold text-gray-900">Recent Health Assessments</CardTitle>
                <Link to="/history">
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                    View All <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {recentCompletedAssessments.slice(0, 3).map((assessment) => (
                  <Link 
                    key={assessment.id}
                    to={createPageUrl(`Results?id=${assessment.id}`)}
                    className="block group"
                  >
                    <div className="flex items-center justify-between p-5 rounded-2xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          assessment.ai_analysis?.triage_level === 'urgent' ? 'bg-red-100' :
                          assessment.ai_analysis?.triage_level === 'see_doctor' ? 'bg-amber-100' :
                          'bg-green-100'
                        }`}>
                          <Activity className={`w-6 h-6 ${
                            assessment.ai_analysis?.triage_level === 'urgent' ? 'text-red-600' :
                            assessment.ai_analysis?.triage_level === 'see_doctor' ? 'text-amber-600' :
                            'text-green-600'
                          }`} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {assessment.ai_analysis?.conditions?.[0]?.name || 'Health Assessment'}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {new Date(assessment.created_date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-none shadow-sm bg-white/80 backdrop-blur-sm">
            <CardContent className="p-16 text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Start Your Health Journey</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Take your first assessment to get AI-powered health insights and connect with local healthcare providers.
              </p>
              <Link to="/newassessment">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 px-8 rounded-2xl">
                  <Activity className="w-5 h-5 mr-2" />
                  Start Your First Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Consent Dialog */}
      <Dialog open={showConsentDialog} onOpenChange={setShowConsentDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <DialogTitle className="text-2xl">Privacy & Consent</DialogTitle>
            </div>
            <DialogDescription className="text-base text-gray-600">
              Before using Arogya AI, please review and agree to the following terms:
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <Checkbox 
                id="dataUsage"
                checked={consentChecks.dataUsage}
                onCheckedChange={(checked) => setConsentChecks(prev => ({...prev, dataUsage: checked}))}
                className="mt-1"
              />
              <div className="flex-1">
                <Label htmlFor="dataUsage" className="text-base font-medium cursor-pointer text-gray-900">
                  Data Usage Agreement
                </Label>
                <p className="text-sm text-gray-600 mt-1">
                  I consent to Arogya AI securely processing my health data to provide pre-diagnosis insights.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
              <Checkbox 
                id="notDiagnosis"
                checked={consentChecks.notDiagnosis}
                onCheckedChange={(checked) => setConsentChecks(prev => ({...prev, notDiagnosis: checked}))}
                className="mt-1"
              />
              <div className="flex-1">
                <Label htmlFor="notDiagnosis" className="text-base font-medium cursor-pointer text-gray-900">
                  Not a Final Diagnosis
                </Label>
                <p className="text-sm text-gray-600 mt-1">
                  I understand this provides informational pre-diagnosis only and is not a substitute for professional medical care.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <Checkbox 
                id="locationAccess"
                checked={consentChecks.locationAccess}
                onCheckedChange={(checked) => setConsentChecks(prev => ({...prev, locationAccess: checked}))}
                className="mt-1"
              />
              <div className="flex-1">
                <Label htmlFor="locationAccess" className="text-base font-medium cursor-pointer text-gray-900">
                  Location Access
                </Label>
                <p className="text-sm text-gray-600 mt-1">
                  I allow location access to receive nearby healthcare provider recommendations.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button 
              onClick={handleConsentGiven}
              disabled={!Object.values(consentChecks).every(v => v)}
              className="w-full bg-blue-600 hover:bg-blue-700 py-6 rounded-xl text-base"
            >
              I Agree - Continue to Arogya AI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
