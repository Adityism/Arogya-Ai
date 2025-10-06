// Minimal stub for InvokeLLM and UploadFile
export async function InvokeLLM({ prompt, file_urls, response_json_schema, add_context_from_internet }) {
  // Replace with real LLM integration
  return { questions: [], doctors: [], conditions: [], triage_level: "monitor", recommendations: "Monitor at home", confidence_score: 0.9 };
}

export async function UploadFile({ file }) {
  // Replace with real upload logic
  return { file_url: "https://demo.arogya.ai/demo-file.jpg" };
}
