import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/countries")({
  component: CountriesRedirect,
});

function CountriesRedirect() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
      <div className="text-5xl">🌸</div>
      <h1 className="font-display text-3xl">Is page ko hataa diya gaya hai</h1>
      <p className="text-foreground/70 max-w-sm">
        Poojaa's Group D Journey mein "Dream Countries" section relevant nahi tha.
        Dashboard par wapas jao!
      </p>
      <Link to="/dashboard" className="mt-2 rounded-full bg-gradient-to-r from-pink-300 to-violet-300 px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:scale-105 transition">
        Dashboard par jao →
      </Link>
    </div>
  );
}
