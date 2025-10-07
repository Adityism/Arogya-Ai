// Faking the Gemini API integration for Arogya AI

// Simulate uploading a file
export async function UploadFile({ file }) {
  console.log(`Uploading file: ${file.name}`);
  // In a real scenario, this would upload to a cloud storage and return a URL
  return { file_url: `https://fake-cloud-storage.com/${file.name}` };
}

// Simulate invoking the Gemini LLM for analysis
export async function InvokeLLM({ prompt, file_urls, response_json_schema }) {
  console.log("Invoking Gemini LLM with prompt:", prompt);
  if (file_urls) {
    console.log("With file URLs:", file_urls);
  }

  // Simulate a delay to mimic network latency
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock response based on the prompt content
  const getMockResponse = () => {
    // Default response
    let response = {
      conditions: [
        { name: "Common Cold", confidence: 0.7 },
        { name: "Allergic Rhinitis", confidence: 0.2 },
      ],
      triage_level: "self_care",
      recommendations: "Rest, drink fluids, and monitor symptoms. Over-the-counter medication may help.",
      confidence_score: 0.85,
      follow_up_questions: [
        "Do you have a fever? If so, what is your temperature?",
        "Are you experiencing a sore throat or cough?",
        "Do you have any body aches or fatigue?",
        "Have you noticed any sinus pressure or congestion?",
        "Are your symptoms worse at a particular time of day?",
        "Have you been in contact with anyone who is sick?",
        "Do you have any known allergies?",
        "Are you experiencing any difficulty breathing?",
        "How long have you been experiencing these symptoms?",
        "Have you taken any medication for these symptoms yet?",
      ],
    };

    if (prompt.toLowerCase().includes("skin")) {
      response = {
        conditions: [
          { name: "Eczema", confidence: 0.6 },
          { name: "Psoriasis", confidence: 0.3 },
          { name: "Contact Dermatitis", confidence: 0.1 },
        ],
        triage_level: "see_doctor",
        recommendations: "It is recommended to see a dermatologist for an accurate diagnosis and treatment plan. Keep the area clean and avoid scratching.",
        confidence_score: 0.78,
        follow_up_questions: [
          "Is the rash itchy, painful, or both?",
          "How long have you had this skin condition?",
          "Has the rash spread or changed in appearance?",
          "Have you tried any creams or ointments?",
          "Do you have a history of skin conditions or allergies?",
          "Are there any blisters or fluid-filled bumps?",
          "Is the affected skin dry, scaly, or flaky?",
          "Have you recently used any new soaps, lotions, or detergents?",
          "Are you experiencing any other symptoms, like fever or joint pain?",
          "Does anything seem to make the rash better or worse?",
        ],
      };
    } else if (prompt.toLowerCase().includes("headache")) {
      response = {
        conditions: [
          { name: "Tension Headache", confidence: 0.8 },
          { name: "Migraine", confidence: 0.15 },
        ],
        triage_level: "monitor",
        recommendations: "Rest in a quiet, dark room. Over-the-counter pain relievers may be effective. Stay hydrated.",
        confidence_score: 0.92,
        follow_up_questions: [
          "Where exactly is the headache located?",
          "Can you describe the pain (e.g., throbbing, dull, sharp)?",
          "Are you experiencing sensitivity to light or sound?",
          "Do you feel any nausea or dizziness?",
          "How long has the headache lasted?",
          "Have you had similar headaches before?",
          "Is there anything that seems to trigger the headache?",
          "Are you under more stress than usual?",
          "Have you had enough sleep recently?",
          "Have you taken any medication for it?",
        ],
      };
    }

    return response;
  };

  return getMockResponse();
}

// A new function to specifically handle the multi-step analysis process
export async function analyzeWithGemini(initialInput) {
  console.log("Starting analysis with Gemini...", initialInput);

  // Step 1: Initial analysis based on user's first input
  const initialAnalysis = await InvokeLLM({
    prompt: initialInput.text,
    file_urls: initialInput.image ? [initialInput.image] : [],
  });

  console.log("Initial Gemini Analysis:", initialAnalysis);
  
  // The initial analysis will return the follow-up questions
  return initialAnalysis;
}

export async function getFinalAnalysis(symptoms, questionsAndAnswers) {
  console.log("Getting final analysis from Gemini...");

  const finalPrompt = `
    Initial Symptoms: ${symptoms}
    
    Follow-up Q&A:
    ${questionsAndAnswers.map(qa => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n')}

    Based on the complete information, provide a final diagnosis.
  `;

  const finalAnalysis = await InvokeLLM({
    prompt: finalPrompt,
  });

  console.log("Final Gemini Analysis:", finalAnalysis);

  // For the mock, we can just return the same analysis but with higher confidence
  return {
    ...finalAnalysis,
    confidence_score: Math.min(finalAnalysis.confidence_score * 1.2, 0.98), // Increase confidence
    recommendations: finalAnalysis.recommendations + " After reviewing your answers, the initial assessment seems correct.",
  };
}
