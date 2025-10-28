import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import * as dotenv from 'dotenv';

dotenv.config();

const commands = [
  new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Le bot te dit bonjour'),
  
  new SlashCommandBuilder()
    .setName('meteo')
    .setDescription('Obtenir la météo d\'une ville')
    .addStringOption(option =>
      option
        .setName('ville')
        .setDescription('Nom de la ville')
        .setRequired(true)
    )
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN!);

async function deployCommands() {
  try {
    console.log('📝 Enregistrement des commandes...');
    
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID!),
      { body: commands.map(cmd => cmd.toJSON()) }
    );
    
    console.log('Commandes enregistrées avec succès !');
  } catch (error) {
    console.error('Erreur:', error);
  }
}

deployCommands();