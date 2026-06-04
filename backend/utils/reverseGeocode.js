import axios from "axios";

export const reverseGeocode = async (lat, lon) => {
  try {
    const url = "https://nominatim.openstreetmap.org/reverse";

    const res = await axios.get(url, {
      params: {
        lat: lat,
        lon: lon,
        format: "json"
      },
      headers: {
        "User-Agent": "hackforgreenbharat-app" // REQUIRED
      },
      timeout: 10000,
    });

    const data = res.data;

    if (!data || !data.address) return "Along Route";

    return (
      data.address.city ||
      data.address.town ||
      data.address.village ||
      data.address.state ||
      data.address.country ||
      "Along Route"
    );

  } catch (err) {
    console.error("Reverse Geocode Error:", err.message);
    return "Along Route";
  }
};