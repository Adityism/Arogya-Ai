import React, { useState, useEffect } from "react";
import { Assessment } from "@/entities/Assessment";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Activity, Clock, CheckCircle, ArrowRight, FileText, AlertCircle } from "lucide-react";

export default function History() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const user = await User.me();
      const userAssessments = await Assessment.filter(
        { user_id: user.id },
        '-created_date'
      );
      setAssessments(userAssessments);
    } catch (error) {
      console.error("Error loading history:", error);
    }
    setLoading(false);
  };

  const getStatusConfig = (status, triageLevel) => {
    if (status === 'completed') {
      if (triageLevel === 'urgent') {
        return { icon: AlertCircle, color: 'bg-red-100 text-red-700', label: 'Urgent' };
      }
      return { icon: CheckCircle, color: 'bg-green-100 text-green-700', label: 'Completed' };
    }
    return { icon: Clock, color: 'bg-amber-100 text-amber-700', label: 'In Progress' };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Assessment History</h1>
            <p className="text-gray-600 mt-1">View all your previous health assessments</p>
          </div>
          <Link to={createPageUrl("NewAssessment")}>
            <Button className="gap-2 bg-gradient-to-r from-blue-600 to-green-500">
              <Activity className="w-4 h-4" />
              New Assessment
            </Button>
          </Link>
        </div>

        {assessments.length === 0 ? (
          <Card className="border-none shadow-lg">
            <CardContent className="p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Assessments Yet</h3>
              <p className="text-gray-600 mb-6">Start your first health assessment to see results here</p>
              <Link to={createPageUrl("NewAssessment")}>
                <Button className="gap-2">
                  <Activity className="w-4 h-4" />
                  Start Assessment
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {assessments.map((assessment) => {
              const status = getStatusConfig(
                assessment.status,
                assessment.ai_analysis?.triage_level
              );
              const StatusIcon = status.icon;

              return (
                <Link
                  key={assessment.id}
                  to={createPageUrl(
                    assessment.status === 'completed'
                      ? `Results?id=${assessment.id}`
                      : `Checklist?id=${assessment.id}`
                  )}
                >
                  <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${status.color}`}>
                            <StatusIcon className="w-7 h-7" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-bold text-gray-900">
                                {assessment.ai_analysis?.conditions?.[0]?.name || 'Health Assessment'}
                              </h3>
                              <Badge variant="outline" className={status.color}>
                                {status.label}
                              </Badge>
                              {assessment.clinician_reviewed && (
                                <Badge variant="outline" className="bg-blue-100 text-blue-700">
                                  Clinician Reviewed
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>
                                {new Date(assessment.created_date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </span>
                              {assessment.ai_analysis && (
                                <span className="flex items-center gap-1">
                                  <Activity className="w-4 h-4" />
                                  {assessment.ai_analysis.conditions[0].probability}% confidence
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}