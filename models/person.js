const mongoose = require("mongoose");

// Création du schéma Person
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // obligatoire
  },
  age: Number,
  favoriteFoods: [String] // tableau de chaînes
});

// Export du modèle
module.exports = mongoose.model("Person", personSchema);