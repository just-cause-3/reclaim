import connectToDatabase from './db';
import { Item, User } from './models';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcrypt';

const saltRounds = 10;

async function seedDatabase() {
  const db = await connectToDatabase();

  // Clear existing data
  await db.collection('users').deleteMany({});
  await db.collection('items').deleteMany({});

  // Create a dummy user
  const password = 'password123';
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  const userResult = await db.collection('users').insertOne({
    username: 'testuser',
    password_hash: hashedPassword,
    email: 'testuser@example.com',
  });
  const userId = userResult.insertedId;

  // Create dummy items
  const items: Omit<Item, '_id' | 'userId'>[] = [
    {
      name: 'Lost Keys',
      description: 'A set of keys on a blue lanyard.',
      category: 'lost',
      createdAt: new Date(),
      location: 'Main Library',
    },
    {
      name: 'Found Wallet',
      description: 'A brown leather wallet with no ID.',
      category: 'found',
      createdAt: new Date(),
      location: 'Student Center',
    },
    {
      name: 'Lost Water Bottle',
      description: 'A black Hydro Flask with a dent on the side.',
      category: 'lost',
      createdAt: new Date(),
      location: 'Gym',
    },
  ];

  const itemsWithUser = items.map(item => ({ ...item, userId }));

  await db.collection('items').insertMany(itemsWithUser);

  console.log('Database seeded successfully');
  process.exit(0);
}

seedDatabase().catch(error => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
