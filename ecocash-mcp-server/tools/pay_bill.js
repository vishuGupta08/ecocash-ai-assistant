export const payBillTool = {
  name: "pay_bill",
  description: "Pay a bill using EcoCash wallet.",
  parameters: {
    phone: { type: "string", description: "Phone number" },
    billerCode: { type: "string", description: "Biller code" },
    amount: { type: "string", description: "Amount to pay" }
  },
  async execute({ phone, billerCode, amount }) {
    // Simulate EcoCash API call
    return {
      status: "SUCCESS",
      message: `Paid ${amount} to biller ${billerCode}`,
      txnId: Math.random().toString(36).substring(2, 10)
    };
  }
};
