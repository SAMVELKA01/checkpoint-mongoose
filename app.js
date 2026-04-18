require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connecté à MongoDB"))
.catch(err => console.log(err));

/* =====================================================
   1. Créer et sauvegarder une personne
===================================================== */
const createPerson = () => {
  const person = new Person({
    name: "Samuel",
    age: 20,
    favoriteFoods: ["riz", "poulet"]
  });

  person.save((err, data) => {
    if (err) return console.log(err);
    console.log("Personne créée :", data);
  });
};

/* =====================================================
   2. Créer plusieurs personnes
===================================================== */
const createManyPeople = () => {
  const arrayOfPeople = [
    { name: "John", age: 25, favoriteFoods: ["pizza"] },
    { name: "Mary", age: 30, favoriteFoods: ["burger"] },
    { name: "Alex", age: 22, favoriteFoods: ["burritos"] }
  ];

  Person.create(arrayOfPeople, (err, data) => {
    if (err) return console.log(err);
    console.log("Plusieurs personnes ajoutées :", data);
  });
};

/* =====================================================
   3. Trouver toutes les personnes avec un nom
===================================================== */
const findPeopleByName = (personName) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return console.log(err);
    console.log("Résultat :", data);
  });
};

/* =====================================================
   4. Trouver une personne par aliment
===================================================== */
const findOneByFood = (food) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return console.log(err);
    console.log("Personne trouvée :", data);
  });
};

/* =====================================================
   5. Trouver par ID
===================================================== */
const findPersonById = (personId) => {
  Person.findById(personId, (err, data) => {
    if (err) return console.log(err);
    console.log("Personne :", data);
  });
};

/* =====================================================
   6. Modifier puis sauvegarder
===================================================== */
const addFoodAndSave = (personId) => {
  Person.findById(personId, (err, person) => {
    if (err) return console.log(err);

    person.favoriteFoods.push("hamburger");

    person.save((err, updatedPerson) => {
      if (err) return console.log(err);
      console.log("Mis à jour :", updatedPerson);
    });
  });
};

/* =====================================================
   7. findOneAndUpdate
===================================================== */
const updateAge = (personName) => {
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    (err, data) => {
      if (err) return console.log(err);
      console.log("Mis à jour :", data);
    }
  );
};

/* =====================================================
   8. Supprimer par ID
===================================================== */
const deleteById = (personId) => {
  Person.findByIdAndRemove(personId, (err, data) => {
    if (err) return console.log(err);
    console.log("Supprimé :", data);
  });
};

/* =====================================================
   9. Supprimer plusieurs personnes
===================================================== */
const deleteManyMary = () => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return console.log(err);
    console.log("Résultat suppression :", result);
  });
};

/* =====================================================
   10. Recherche avancée (chaining)
===================================================== */
const searchBurritos = () => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name")       // trier par nom
    .limit(2)           // limiter à 2
    .select("-age")     // cacher l'âge
    .exec((err, data) => {
      if (err) return console.log(err);
      console.log("Résultat final :", data);
    });
};