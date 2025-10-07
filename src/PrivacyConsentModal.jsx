import React, { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function PrivacyConsentModal({ open, onAccept }) {
  const [checked, setChecked] = useState({
    data: false,
    diagnosis: false,
    location: false,
  });

  const allChecked = Object.values(checked).every(Boolean);

  return (
    <Dialog open={open}>
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-600"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l2 2" /></svg>
          </span>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Privacy & Consent</h2>
            <p className="text-gray-600 text-base mt-1">Before using Arogya AI, please review and agree to the following terms:</p>
          </div>
        </div>
        <div className="space-y-4">
          <label className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={checked.data}
              onChange={e => setChecked(c => ({ ...c, data: e.target.checked }))}
              className="mt-1 accent-blue-600 w-5 h-5"
            />
            <div>
              <span className="font-semibold text-lg text-gray-900">Data Usage Agreement</span>
              <p className="text-gray-600 text-base">I consent to Arogya AI securely processing my health data to provide pre-diagnosis insights.</p>
            </div>
          </label>
          <label className="flex items-start gap-3 p-4 rounded-xl border border-yellow-200 bg-yellow-50 cursor-pointer">
            <input
              type="checkbox"
              checked={checked.diagnosis}
              onChange={e => setChecked(c => ({ ...c, diagnosis: e.target.checked }))}
              className="mt-1 accent-yellow-500 w-5 h-5"
            />
            <div>
              <span className="font-semibold text-lg text-yellow-800">Not a Final Diagnosis</span>
              <p className="text-yellow-800 text-base">I understand this provides informational pre-diagnosis only and is not a substitute for professional medical care.</p>
            </div>
          </label>
          <label className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={checked.location}
              onChange={e => setChecked(c => ({ ...c, location: e.target.checked }))}
              className="mt-1 accent-blue-600 w-5 h-5"
            />
            <div>
              <span className="font-semibold text-lg text-gray-900">Location Access</span>
              <p className="text-gray-600 text-base">I allow location access to receive nearby healthcare provider recommendations.</p>
            </div>
          </label>
        </div>
        <Button
          className="w-full mt-2 text-lg font-bold py-3"
          disabled={!allChecked}
          onClick={onAccept}
        >
          Accept & Continue
        </Button>
      </div>
    </Dialog>
  );
}
