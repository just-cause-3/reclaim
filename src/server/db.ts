import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri as string); // Cast to string as process.env can return undefined

let db: Db | null = null;

async function connectToDatabase(): Promise<Db> {
  if (db) {
    return db;
  }

  try {
    await client.connect();
    db = client.db("reclaim-my-stuff");
    console.log("Connected to MongoDB");
    return db;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

export default connectToDatabase;
