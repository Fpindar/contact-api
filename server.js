const express = require('express');
const mongoose = require('mongoose');
const Contact = require('./models/contact'); // Import the model

const app = express();
app.use(express.json()); //Parse JSON request bodies

//Connect to MongoDB Atlas
mongoose.connect('mongodb+srv://pindaru_db_user:yghi7A2AnUSv6cNU@cluster0.occkizj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

//Route: POST /contacts -> Add a contact
app.post('/contacts', async (req, res) => {
  try {
    const contact = await Contact.create(req.body); //Save to DB
    res.status(201).json(contact); //Send back created contact
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//Route: GET /contacts -> List all contacts
app.get('/contacts', async (req, res) => {
  const contacts = await Contact.find(); //Get all contacts from DB
  res.json(contacts);
});

//Route: GET /contacts/:id -> Get a contact by ID
app.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.json(contact);
  } catch (error) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

//Route: DELETE /contacts/:id -> Delete a contact
app.delete('/contacts/:id', async (req, res) => {
  try {
    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Invalid ID' });
  }
});

//Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});