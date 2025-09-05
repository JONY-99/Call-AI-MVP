import axios from "axios";

const SIPUNI_API = process.env.SIPUNI_API; // SIPUNI token
const SIPUNI_PHONE = process.env.SIPUNI_PHONE; // virtual number

export const makeCall = async (toNumber) => {
  try {
    const response = await axios.post(
      "https://api.sipuni.com/api/v1/call",
      {
        from: SIPUNI_PHONE,
        to: toNumber,
      },
      {
        headers: {
          Authorization: `Bearer ${SIPUNI_API}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("❌ Call error:", error.message);
    throw error;
  }
};
