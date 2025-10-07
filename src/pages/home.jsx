import React, { useState, useEffect } from "react";
import { Assessment } from "@/entities/Assessment";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Activity, FileText, AlertCircle, CheckCircle, Clock, ArrowRight, Sparkles, HelpCircle } from "lucide-react";
import { Heart } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
                <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-800">
            Hi, {user?.displayName?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="text-gray-500">Welcome to your health dashboard.</p>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              AI-Powered Health Assistant
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Your Health,<br />
              <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">Simplified</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Get instant AI-powered pre-diagnosis insights. Share symptoms through photos, voice, or text, and connect with local healthcare providers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/newassessment">
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/50 hover:shadow-blue-500/60 transition-all duration-300 ease-in-out px-8 py-4 text-lg rounded-full flex items-center justify-center">
                  Start Free Assessment <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-blue-700 border-blue-300 hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 ease-in-out px-8 py-4 text-lg rounded-full flex items-center justify-center">
                <HelpCircle className="w-5 h-5 mr-2" /> How It Works
              </Button>
            </div>
            {/* Stats Row */}
            <div className="flex gap-10 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">10k+</div>
                <div className="text-sm text-gray-500">Assessments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">95%</div>
                <div className="text-sm text-gray-500">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-500">Available</div>
              </div>
            </div>
          </div>
          {/* Illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-green-100/50 rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <img src="/doctor.gif" alt="AI Doctor Assistant" className="w-4/5 max-w-xs md:max-w-md lg:max-w-lg aspect-square object-contain drop-shadow-2xl mx-auto" />
              </div>
              {/* Floating icons */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <Sparkles className="w-8 h-8 text-blue-600" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-10 left-10 bg-white p-4 rounded-2xl shadow-xl"
              >
                <CheckCircle className="w-8 h-8 text-green-600" />
              </motion.div>
              <motion.div 
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute top-1/2 left-0 bg-white p-4 rounded-2xl shadow-xl"
              >
                <Activity className="w-8 h-8 text-amber-500" />
              </motion.div>
              <motion.div 
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-0 right-1/2 bg-white p-4 rounded-2xl shadow-xl"
              >
                <Heart className="w-8 h-8 text-red-500" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="w-full bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 flex items-center">
          <AlertCircle className="h-5 w-5 text-amber-600 mr-2" />
          <span className="text-amber-900 font-semibold">Medical Disclaimer:</span>
          <span className="ml-2 text-amber-900">Arogya AI provides informational pre-diagnosis only. Always consult qualified healthcare professionals for medical advice, diagnosis, and treatment.</span>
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

    </main>
  );
}
