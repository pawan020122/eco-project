import axios from "axios";
import { serverUrl } from "@/main";

export const validateCity = async (input) => {
  if (!input || input.trim().length < 2) return null;

  try {
    const res = await axios.post(`${serverUrl}/api/v5/validate-city`, {
      city: input.trim(),
    });
    return res.data.location;
  } catch (error) {
    if (error.response?.status === 404) return null;
    throw new Error(
      error.response?.data?.message || "City validation service is unavailable"
    );
  }
};
