// Minimal User entity stub for demo
export const User = {
  async me() {
    // Replace with real user fetch logic
    return {
      id: "demo-user-id",
      full_name: "Demo User",
      email: "demo@arogya.ai",
      role: "patient",
      consent_given: true,
      location_enabled: true,
      city: "Demo City",
      phone: "1234567890"
    };
  },
  async updateMyUserData(data) {
    // Replace with real update logic
    return { ...data };
  },
  async logout() {
    // Replace with real logout logic
    return true;
  }
};
