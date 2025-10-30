export const verifyPinTool = {
  name: "verify_pin",
  description: "Verify EcoCash PIN for a phone number.",
  parameters: {
    phone: { type: "string", description: "Phone number" },
    pin: { type: "string", description: "PIN code" }
  },
  async execute({ phone, pin }) {
    // Simulate EcoCash API call
    const verified = pin === "1234"; // mock logic
    return { verified, message: verified ? "PIN verified" : "Invalid PIN" };
  }
};
