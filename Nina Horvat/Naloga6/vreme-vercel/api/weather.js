// api/weather.js
import mongoose from 'mongoose';
import axios from 'axios';
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.WEATHER_API_KEY;
const MONGODB_URI = process.env.MONGODB_URI;

// Povezava na MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', (error) => console.error('MongoDB napaka:', error));
db.once('open', () => console.log('Povezano na MongoDB'));

// Event model
const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  weatherForecast: String,
});
const Event = mongoose.models.Event || mongoose.model('Event', eventSchema);

// prevod znanih lokacij
const locationMap = {
  "Letališče Celje": "Celje",
  "Letališče Ljubljana": "Ljubljana",
  // dodaj po potrebi še druge
};

// Funkcija za pridobivanje vremena
async function getWeather(city) {
  const mappedCity = locationMap[city] || city; // prevede znana letališča
  const validCity = mappedCity && mappedCity.trim() ? mappedCity : "London";

  console.log('Pridobivam vreme za mesto:', validCity, 'z API ključem:', API_KEY);

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(validCity)}&appid=${API_KEY}&units=metric`
    );
    return `${response.data.weather[0].description}, ${response.data.main.temp}°C`;
  } catch (error) {
    console.error(`Napaka pri pridobivanju vremena za "${validCity}":`, error.response?.data?.message || error.message);
    return 'Ni podatkov';
  }
}

// Serverless handler
export default async function handler(req, res) {
  try {
    const events = await Event.find({});

    // napoved vremena
    const eventsWithWeather = await Promise.all(
      events.map(async (event) => {
        const weather = await getWeather(event.location);
        return { ...event._doc, weatherForecast: weather };
      })
    );

    res.status(200).json(eventsWithWeather);
  } catch (error) {
    console.error('Napaka v handlerju:', error);
    res.status(500).json({ error: 'Napaka pri pridobivanju dogodkov' });
  }
}


//http://localhost:3000/api/weather