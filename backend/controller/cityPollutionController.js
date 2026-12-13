import { geocodeCity, lookupOpenCage } from "../utils/geocodeCity.js";
import { detectPollutionSources } from "../utils/detectPollutionSources.js";
import { calculateSectorContribution } from "../utils/calculateSectorContribution.js";
import { getAQIByCoords } from "../utils/getAQI.js";

export const validateCityController = async (req, res) => {
  const input =
    typeof req.body?.city === "string" ? req.body.city.trim() : "";

  if (input.length < 2) {
    return res.json({
      success: true,
      valid: false,
      location: null,
    });
  }

  try {
    const result = await lookupOpenCage(input, "in");
    const components = result?.components;

    if (!components) {
      return res.json({
        success: true,
        valid: false,
        location: null,
      });
    }

    let city =
      components.city ||
      components.city_district ||
      components.town ||
      components.municipality ||
      components.village ||
      components.suburb ||
      components.state_district ||
      components.state;

    if (!city) {
      return res.json({
        success: true,
        valid: false,
        location: null,
      });
    }

    city = city
      .replace(/\b(tahsil|tehsil|district|division|county|taluka)\b/gi, "")
      .trim();

    const normalizedCity = city.toLowerCase();
    const normalizedInput = input.toLowerCase();

    if (
      !normalizedCity.includes(normalizedInput) &&
      !normalizedInput.includes(normalizedCity)
    ) {
      return res.json({
        success: true,
        valid: false,
        location: null,
      });
    }

    return res.json({
      success: true,
      valid: true,
      location: {
        city,
        lat: result.geometry.lat,
        lon: result.geometry.lng,
      },
    });
  } catch (error) {
    console.error(
      "OpenCage city validation failed:",
      error.response?.status || error.name
    );
    return res.status(502).json({
      success: false,
      message: "City validation service is unavailable",
    });
  }
};

export const cityPollutionController = async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City required",
      });
    }

    

    // 1️⃣ City → lat/lon
    const location = await geocodeCity(city);

    if (!location) {
      return res.status(400).json({
        success: false,
        message: "Invalid city",
      });
    }

    // 2️⃣ Real AQI (safe)
    let aqi = null;
    try {
      const aqiRes = await getAQIByCoords(location.lat, location.lon);
      aqi = aqiRes?.aqi ?? null;
    } catch (e) {
      console.warn("AQI fetch failed, continuing...");
    }

    // 3️⃣ ALWAYS CREATE A VALID BBOX
    const bbox = Array.isArray(location.bbox)
      ? location.bbox
      : [
          location.lat - 0.1, // south
          location.lat + 0.1, // north
          location.lon - 0.1, // west
          location.lon + 0.1, // east
        ];

    // 4️⃣ Detect pollution sources (safe)
    let sources = {
      transport: 0,
      industry: 0,
      power: 0,
      construction: 0,
    };

    try {
      sources = await detectPollutionSources(bbox);
    } catch (e) {
      console.warn("Overpass failed, continuing...");
    }

    // 5️⃣ Calculate sector contribution
    const contribution = calculateSectorContribution(sources);

    // 6️⃣ Response
    res.json({
      success: true,
      city,
      coordinates: location,
      aqi,
      contribution,
      detectedSources: sources,
    });
  } catch (err) {
    console.error("City pollution error:", err.message);
    res.status(500).json({
      success: false,
      message: "Failed to calculate pollution contribution",
    });
  }
};