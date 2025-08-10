import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Item {
  _id: string;
  name: string;
  description: string;
  category: "lost" | "found";
  createdAt: string;
  location: string;
  imageUrl?: string;
}

const Browse = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch("/api/items");
        if (response.ok) {
          const data = await response.json();
          setItems(data);
        } else {
          console.error("Failed to fetch items");
        }
      } catch (error) {
        console.error("Error fetching items:", error);
      }
    };
    fetchItems();
  }, []);

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>Browse listings | Reclaim My Stuff</title>
        <meta
          name="description"
          content="Search lost and found listings."
        />
        <link rel="canonical" href="/browse" />
      </Helmet>
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Latest listings</h1>
        <div className="flex items-center gap-2 w-full sm:w-80">
          <Input
            placeholder="Search items..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <Button asChild>
            <Link to="/report">Report</Link>
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <Card key={item._id}>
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
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <p>{item.description}</p>
            </CardContent>
            <CardFooter>
              <Link to={`/item/${item._id}`} className="w-full">
                <Button className="w-full">View Details</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </main>
  );
};

export default Browse;
