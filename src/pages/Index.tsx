import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import { toast } from "sonner";

const Index = () => {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Realtime notifications will be enabled after connecting Supabase

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };
    const el = containerRef.current;
    el?.addEventListener("mousemove", onMove);
    return () => el?.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <Helmet>
        <title>Campus Lost & Found | Report and Recover</title>
        <meta
          name="description"
          content="Report, track, and recover lost items on campus with verification and realtime alerts."
        />
        <link rel="canonical" href="/" />
      </Helmet>
      <main ref={containerRef} className="min-h-[calc(100svh-4rem)]">
        <section
          className="relative overflow-hidden border-b"
          style={{
            // Signature spotlight, respects current theme
            background:
              `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, hsl(var(--accent)/0.18), transparent 50%),
               linear-gradient(180deg, hsl(var(--background)), hsl(var(--background)))`,
          }}
        >
          <div className="container mx-auto py-20 md:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Find it fast with
                <span className="block text-gradient-brand">Campus Lost & Found</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Report what you lost or list what you found. Verified claims, photo uploads, and realtime alerts help reunite items with owners.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button asChild variant="hero" size="lg">
                  <Link to="/report?type=lost">I lost something</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/report?type=found">I found something</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link to="/browse">Browse listings</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center justify-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-primary"/> Verified responses</div>
                <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-primary"/> Realtime alerts</div>
                <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-primary"/> Simple & fast</div>
              </div>
            </div>
          </div>
        </section>
        <section className="container mx-auto py-12 md:py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Earbuds in CS Lab", type: "found", id: "1" },
              { title: "Laptop sleeve in Library", type: "found", id: "2" },
              { title: "Blue Backpack near Cafeteria", type: "lost", id: "3" },
            ].map((item) => (
              <div key={item.id} className="group relative rounded-lg border p-6 transition-transform hover:-translate-y-1 hover:shadow-glow">
                <div className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">{item.type}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <Button variant="link" onClick={() => navigate(`/item/${item.id}`)}>View details →</Button>
                <div className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
