import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

import { Link } from "react-router-dom";

const Profile = () => {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    // Auth state will be wired after connecting Supabase
  }, []);

  const signInWithMagicLink = async () => {
    const emailInput = prompt("Enter your email to simulate sign in:");
    if (!emailInput) return;
    setEmail(emailInput);
  };

  return (
    <main className="container mx-auto py-10">
      <Helmet>
        <title>My items & responses | Campus Lost & Found</title>
        <meta name="description" content="Track your listings and responses." />
        <link rel="canonical" href="/profile" />
      </Helmet>
      {!email ? (
        null // Removed the sign-in section as per user request
      ) : (
        <div>
          <h1 className="text-2xl font-semibold mb-4">Welcome, {email}</h1>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link to="/report" className="rounded-lg border p-5 hover:shadow-glow">
              Create a new listing →
            </Link>
            <Link to="/browse" className="rounded-lg border p-5 hover:shadow-glow">
              View latest listings →
            </Link>
          </div>
        </div>
      )}
    </main>
  );
};

export default Profile;
