import express from "express"
import {
  cityPollutionController,
  validateCityController,
} from "../controller/cityPollutionController.js"

const city = express.Router()

city.post("/validate-city", validateCityController)
city.post("/city",cityPollutionController)

export default city;