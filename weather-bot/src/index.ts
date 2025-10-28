import { Client, GatewayIntentBits, Events } from 'discord.js';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

async function getWeather(city: string): Promise<string> {
  try {
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;
    
    const response = await axios.get(url);
    const data = response.data;

    const temp = Math.round(data.main.temp);
    const condition = data.weather[0].main; 
    const description = data.weather[0].description;

    console.log(`🔍 Ville: ${data.name}`);
    console.log(`🔍 Condition: ${condition}`);
    console.log(`🔍 Température: ${temp}°C`);

    let messagePerso = '';

    if (condition === 'Clear' && temp > 25) {
    messagePerso = '\n\n☀️ *Il fait super beau ! Profite du soleil !*';
    } else if (condition === 'Clear' && temp < 10) {
    messagePerso = '\n\n❄️ *Il fait froid mais au moins il fait beau !*';
    } else if (condition === 'Clear') {
    messagePerso = '\n\n😊 *Beau temps ! Parfait pour sortir !*';
    } else if (condition === 'Rain') {
    messagePerso = '\n\n☔ *N\'oublie pas ton parapluie !*';
    } else if (condition === 'Drizzle') {
    messagePerso = '\n\n🌦️ *Petite bruine, prends un parapluie au cas où !*';
    } else if (condition === 'Thunderstorm') {
    messagePerso = '\n\n⛈️ *Attention, orage ! Reste au chaud !*';
    } else if (condition === 'Snow') {
    messagePerso = '\n\n❄️ *Il neige ! Attention sur la route !*';
    } else if (condition === 'Clouds' && temp < 10) {
    messagePerso = '\n\n☁️ *Temps gris et froid, prends une bonne veste !*';
    } else if (condition === 'Clouds') {
    messagePerso = '\n\n☁️ *Temps nuageux mais doux !*';
    } else if (condition === 'Mist' || condition === 'Fog') {
    messagePerso = '\n\n🌫️ *Attention au brouillard !*';
    } else if (temp > 30) {
    messagePerso = '\n\n🔥 *Canicule ! Hydrate-toi bien !*';
    } else if (temp < 0) {
    messagePerso = '\n\n🥶 *Il gèle ! Couvre-toi bien !*';
    }

    return `🌤️ **Météo pour ${data.name}, ${data.sys.country}**\n\n` +
           `🌡️ Température : **${temp}°C**\n` +
           `☁️ Conditions : **${description}**\n` +
           `💧 Humidité : **${data.main.humidity}%**\n` +
           `🌬️ Vent : **${Math.round(data.wind.speed * 3.6)} km/h**` +
           messagePerso;
  } catch (error) {
    return `❌ Ville introuvable ou erreur API. Vérifiez le nom de la ville !`;
  }
}

client.once(Events.ClientReady, () => {
  console.log(`Bot connecté en tant que ${client.user?.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'hello') {
    await interaction.reply('👋 Salut ! Je suis ton bot météo !');
  }

  if (interaction.commandName === 'meteo') {
    const ville = interaction.options.getString('ville', true);
    
    await interaction.deferReply();
    
    const meteoInfo = await getWeather(ville);
    
    await interaction.editReply(meteoInfo);
  }
});

client.login(process.env.DISCORD_TOKEN);