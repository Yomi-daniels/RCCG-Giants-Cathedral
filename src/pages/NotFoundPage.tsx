import { Button } from "@/components/ui/button";
import { toHashHref } from "@/lib/router";

export default function NotFoundPage() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold tracking-wider uppercase text-church-green">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl text-church-dark font-bold">
          Page not found
        </h1>
        <p className="mt-4 text-gray-600">
          The page you’re looking for doesn’t exist (or has moved).
        </p>
        <div className="mt-8 flex items-center justify-center">
          <Button asChild className="bg-church-green hover:bg-church-green-dark text-white">
            <a href={toHashHref("/")}>Back home</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

