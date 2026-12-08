import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 — route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-24 -left-24 h-[45vh] w-[45vh] rounded-full bg-primary/15 blur-[130px]" />
        <div className="absolute -bottom-24 -right-24 h-[45vh] w-[45vh] rounded-full bg-accent/15 blur-[130px]" />
      </div>
      <div className="relative z-10 text-center">
        <div className="font-heading text-[8rem] font-bold leading-none tracking-tighter text-gradient-primary md:text-[12rem]">
          404
        </div>
        <p className="mt-4 max-w-md mx-auto text-muted-foreground">
          The page you're looking for doesn't exist — but plenty of AI experiments await back on the homepage.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-heading text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;