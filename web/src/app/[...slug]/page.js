import { redirect } from "next/navigation";
import { ROUTES } from "@/config/routes";

// Unknown URLs go home, as in the previous app.
export default function CatchAll() {
  redirect(ROUTES.home);
}
