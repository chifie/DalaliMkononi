import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "Find Agents — DalaliMkononi" },
      { name: "description", content: "Connect with top-rated real estate brokers in Tanzania." },
    ],
  }),
  component: AgentsPage,
});

function AgentsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Find Agents</h1>
      <p className="mt-4 text-muted-foreground">Agent directory coming soon.</p>
    </div>
  );
}
