import { createFileRoute } from "@tanstack/react-router";
import SignUp from "@/features/SignUp";
export const Route = createFileRoute("/signup")({
  component: SignUp,
});
