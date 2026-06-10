import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Properties — DalaliMkononi" },
      { name: "description", content: "Browse verified property listings in Tanzania." },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Properties</h1>
      <p className="mt-4 text-muted-foreground">Browse properties coming soon.</p>
    </div>
  );
}
