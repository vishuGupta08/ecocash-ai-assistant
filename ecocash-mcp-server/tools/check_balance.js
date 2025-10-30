export const checkBalanceTool = {
  name: "check_balance",
  description: "Check EcoCash wallet balance for a phone number.",
  parameters: {
    phone: { type: "string", description: "Phone number" }
  },
  async execute({ phone }) {
    // Simulate EcoCash API call
    return { balance: "23.50", currency: "USD", message: "Balance fetched" };
  }
};
