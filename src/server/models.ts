import { ObjectId } from "mongodb";

export interface Item {
  _id?: ObjectId;
  name: string;
  description: string;
  category: "lost" | "found";
  createdAt: Date;
  location: string;
  imageUrl?: string;
  contactNumber?: string; // Added for lost items
  userId: ObjectId;
}

export interface User {
  _id?: ObjectId;
  username: string;
  password_hash: string; // Store hashed passwords, not plain text
  email: string;
}
