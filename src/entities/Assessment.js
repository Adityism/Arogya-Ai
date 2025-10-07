// In-memory store for assessments to simulate a database
const assessmentsStore = {};
let nextId = 1;

export const Assessment = {
  async filter(query, sort, limit) {
    // This is a simplified filter. In a real app, this would be a database query.
    const allAssessments = Object.values(assessmentsStore);
    return allAssessments.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).slice(0, limit);
  },

  async create(data) {
    const id = `demo-assessment-${nextId++}`;
    const newAssessment = {
      id,
      ...data,
      created_date: new Date().toISOString(),
    };
    assessmentsStore[id] = newAssessment;
    console.log("Created new assessment:", newAssessment);
    return newAssessment;
  },

  async get(id) {
    console.log(`Fetching assessment with id: ${id}`);
    if (assessmentsStore[id]) {
      return assessmentsStore[id];
    }
    // Return a default mock if not found, for robustness in demo.
    return {
      id,
      status: "completed",
      created_date: new Date().toISOString(),
      ai_analysis: {
        conditions: [{ name: "Mock Condition", confidence: 0.9 }],
        triage_level: "monitor",
        recommendations: "This is a mock result as the assessment was not found in the store.",
        confidence_score: 0.9,
      },
      questions_and_answers: [
        { question: "Mock question?", answer: "Mock answer." },
      ],
    };
  },

  async update(id, data) {
    if (assessmentsStore[id]) {
      assessmentsStore[id] = { ...assessmentsStore[id], ...data };
      return assessmentsStore[id];
    }
    return null;
  },

  async delete(id) {
    if (assessmentsStore[id]) {
      delete assessmentsStore[id];
      return true;
    }
    return false;
  },
};

