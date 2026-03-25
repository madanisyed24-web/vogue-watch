const { MongoClient } = require('mongodb');

// Get the URI directly from environment variables (configured automatically by Vercel)
const uri = process.env.MONGODB_URI;
let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }
  if (!uri) {
    throw new Error('Please define the MONGODB_URI environment variable');
  }
  const client = await MongoClient.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  cachedClient = client;
  return client;
}

module.exports = async (req, res) => {
  // We only allow POST requests for signup
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { fullname, email, password } = req.body;

    if (!email || !password || !fullname) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const client = await connectToDatabase();
    // Use the default or specified database
    const db = client.db('vogue_store');
    const usersCollection = db.collection('users');

    // Simple check to see if user exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists with this email' });
    }

    // Insert new user into database (Using plaintext for simple demo purposes)
    // For a real-world app, ALWAYS use bcrypt to hash the password before saving!
    await usersCollection.insertOne({ fullname, email, password, createdAt: new Date() });

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
