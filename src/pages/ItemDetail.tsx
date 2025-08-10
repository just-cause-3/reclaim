import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Item {
  _id: string;
  name: string;
  description: string;
  category: "lost" | "found";
  createdAt: string;
  location: string;
  imageUrl?: string;
}

const ItemDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState<Item | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`/api/items/${id}`);
        if (response.ok) {
          const data = await response.json();
          setItem(data);
        } else {
          console.error("Failed to fetch item");
        }
      } catch (error) {
        console.error("Error fetching item:", error);
      }
    };
    if (id) {
      fetchItem();
    }
  }, [id]);

  if (!item) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>{item.name}</CardTitle>
          <CardDescription>
            {item.category} on {new Date(item.createdAt).toLocaleDateString()} at {item.location}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <img
            src={item.imageUrl || "/placeholder.svg"}
            alt={item.name}
            className="w-full h-96 object-cover rounded-md mb-4"
          />
          <p>{item.description}</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ItemDetail;
