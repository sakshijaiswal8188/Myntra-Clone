import api from "../api";

// Create Razorpay order
export const createPaymentOrder = async (amount) => {
  const response = await api.post("/payment/create-order", {
    amount: Math.round(amount),
  });

  return response.data;
};

// Verify Razorpay payment
export const verifyPayment = async (paymentResponse) => {
  const response = await api.post("/payment/verify", {
    razorpayOrderId: paymentResponse.razorpay_order_id,
    razorpayPaymentId: paymentResponse.razorpay_payment_id,
    razorpaySignature: paymentResponse.razorpay_signature,
  });

  return response.data;
};