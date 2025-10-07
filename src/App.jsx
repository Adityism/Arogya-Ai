

import React, { useState, useEffect } from "react";
import PrivacyConsentModal from "./PrivacyConsentModal";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../Layout.jsx";
import Home from "./pages/home.jsx";
import NewAssessment from "./pages/NewAssessment.jsx";
import History from "./pages/history.jsx";
import Results from "./pages/Results.jsx";
import Checklist from "./pages/checklist.jsx";
import Settings from "./pages/settings.jsx";
import Login from "./pages/Login.jsx";
import { AuthProvider } from "@/context/AuthContext";
import PrivateRoute from "@/components/PrivateRoute";

function App() {
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("arogya_consent");
    if (consent === "true") setConsentGiven(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem("arogya_consent", "true");
    setConsentGiven(true);
  };

  if (!consentGiven) {
    return <PrivacyConsentModal open={!consentGiven} onAccept={handleAccept} />;
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout>
                  <Home />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Layout>
                  <Home />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/newassessment"
            element={
              <PrivateRoute>
                <Layout>
                  <NewAssessment />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/history"
            element={
              <PrivateRoute>
                <Layout>
                  <History />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/results"
            element={
              <PrivateRoute>
                <Layout>
                  <Results />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/checklist"
            element={
              <PrivateRoute>
                <Layout>
                  <Checklist />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Layout>
                  <Settings />
                </Layout>
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
