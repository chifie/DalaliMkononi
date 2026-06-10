import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/login")({
  head: () => ({
    meta: [
      { title: "Login — DalaliMkononi" },
      { name: "description", content: "Sign in to your DalaliMkononi account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Login</h1>
      <p className="mt-4 text-muted-foreground">Login page coming soon.</p>
    </div>
  );
}
