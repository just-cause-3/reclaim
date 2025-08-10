import connectToDatabase from "./db.js";
import { Item } from "./models.js";
import { ObjectId } from "mongodb";

export async function getItems() {
  const db = await connectToDatabase();
  return await db.collection("items").find().toArray();
}

export async function createItem(item: Item) {
  const db = await connectToDatabase();
  const result = await db.collection("items").insertOne(item);
  return result.insertedId;
}

export async function getItemById(id: string) {
  const db = await connectToDatabase();
  return await db.collection("items").findOne({ _id: new ObjectId(id) });
}
