const { MongoClient } = require('mongodb');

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
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    const client = await connectToDatabase();
    const db = client.db('vogue_store');
    const usersCollection = db.collection('users');

    // Find user matching email and password
    const user = await usersCollection.findOne({ email, password });
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials. Please try again.' });
    }

    res.status(200).json({ 
        message: 'Login successful', 
        user: { fullname: user.fullname, email: user.email } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};
