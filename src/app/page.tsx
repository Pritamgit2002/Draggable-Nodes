import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import Dashboard from "../components/dashboard/dashboard";

export default async function Home() {
  const session = await getServerSession();

  if (session) {
    redirect("/flow-diagram");
  }

  return (
    <div>
      <Dashboard />
    </div>
  );
}
