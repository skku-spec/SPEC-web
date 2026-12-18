import { redirect } from "next/navigation";

// /ideathon always points to the latest ideathon. Update this path when a new edition opens.
const LATEST_IDEATHON_PATH = "/ideathon/2026-2";

export default function IdeathonIndexPage() {
  redirect(LATEST_IDEATHON_PATH);
}
