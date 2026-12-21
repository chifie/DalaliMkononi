import { createFileRoute } from "@tanstack/react-router";
import DalaliApp from "@/components/dalali/DalaliApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DalaliMkononi — Tanzania Real Estate & Rental Management" },
      {
        name: "description",
        content: "Verified listings, direct mobile money rent payments, and no broker fees.",
      },
      { property: "og:title", content: "DalaliMkononi" },
      {
        property: "og:description",
        content: "Tanzania's broker-free real estate and rental management platform.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <DalaliApp />;
}
