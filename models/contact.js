const mongoose = require('mongoose');

// Define the contact schema (structure of each contact)
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, //name is mandatory
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String, //optional
  },
},
  {
    timestamps: true // adds createdAt and updatedAt fields
  }
);

//Export the model
module.exports = mongoose.model('Contacts', contactSchema);