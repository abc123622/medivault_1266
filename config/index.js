require('dotenv').config();
const mongoose = require('mongoose');

async function createIndexes() {
  await mongoose.connect(process.env.MONGO_URI);

  const db = mongoose.connection.db;

  // Unique index on patientId — prevents duplicate accounts
  await db.collection('users').createIndex({ patientId: 1 }, { unique: true });

  // Index for fast document queries per user
  await db.collection('documents').createIndex({ userId: 1, folder: 1 });

  // Index for fast reminder queries
  await db.collection('reminders').createIndex({ userId: 1 });

  // TTL index — auto-delete sessions older than 30 days (if you add sessions later)
  // await db.collection('sessions').createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

  console.log('Indexes created successfully');
  process.exit(0);
}

createIndexes();