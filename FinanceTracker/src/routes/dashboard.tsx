import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/features/Dashboard";
import { z } from "zod";

const searchSchema = z.object({
  pageNumber: z.string().optional(),
  amountSort: z.enum(["asc", "desc"]).optional(),
  dateSortAsc: z.enum(["asc", "desc"]).optional(),
});

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  validateSearch: (search) => searchSchema.parse(search),
});
