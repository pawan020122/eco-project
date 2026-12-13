import axios from "axios";

export const geocodeCity = async (input) => {
  try {
    if (!input) return null;

    const url = new URL(
      "https://api.opencagedata.com/geocode/v1/json"
    );

    url.searchParams.set("q", `${input}, India`);
    url.searchParams.set("key", process.env.OPENCAGE_API_KEY);
    url.searchParams.set("limit", "1");
    url.searchParams.set("no_annotations", "1");

    console.log("Testing URL:", url.origin + url.pathname);

    const res = await axios.get(url.toString(), {
      timeout: 15000,
    });

    if (!res.data?.results?.length) return null;

    const data = res.data.results[0];

    return {
      name: input,
      lat: data.geometry.lat,
      lon: data.geometry.lng,
    };

  } catch (err) {
    console.error("Geocoding error:", err.message);
    console.error("Error stack:", err.stack);
    return null;
  }
};