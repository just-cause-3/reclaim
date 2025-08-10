import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
  }`;

const Navbar = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    // Auth will be enabled after connecting Supabase
  }, []);

  const handleSignOut = async () => {
    setUserEmail(null);
    toast.success("Signed out");
  };
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span aria-hidden className="block size-6 rounded bg-gradient-primary shadow-glow" />
          <span className="font-semibold tracking-tight">Campus Lost & Found</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/browse" className={navLinkClass}>
            Browse
          </NavLink>
          <NavLink to="/report" className={navLinkClass}>
            Report
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            My Items
          </NavLink>
        </div>
        <div className="flex items-center gap-2">
          {userEmail ? (
            <>
              <span className="hidden sm:block text-sm text-muted-foreground">
                {userEmail}
              </span>
              <Button variant="outline" onClick={handleSignOut}>
                Sign out
              </Button>
            </>
          ) : (
            <Link to="/profile">
              <Button variant="hero">Sign in</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
