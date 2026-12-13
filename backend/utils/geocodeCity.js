import axios from "axios";

export const lookupOpenCage = async (query, countrycode) => {
  if (!process.env.OPENCAGE_API_KEY) {
    throw new Error("OPENCAGE_API_KEY is not configured");
  }

  const res = await axios.get(
    "https://api.opencagedata.com/geocode/v1/json",
    {
      params: {
        q: query,
        key: process.env.OPENCAGE_API_KEY,
        limit: 1,
        no_annotations: 1,
        ...(countrycode ? { countrycode } : {}),
      },
      timeout: 15000,
    }
  );

  return res.data?.results?.[0] ?? null;
};

export const geocodeCity = async (input) => {
  try {
    if (!input) return null;

    const data = await lookupOpenCage(`${input}, India`);
    if (!data) return null;

    return {
      name: input,
      lat: data.geometry.lat,
      lon: data.geometry.lng,
    };

  } catch (err) {
    console.error(
      "Geocoding error:",
      err.response?.status || err.name
    );
    return null;
  }
};