import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CustomerNav } from "@/components/customer-nav";
import { getSession } from "@/server/session";

export const metadata: Metadata = {
  title: "Messages",
};

export default async function MessagesPage() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in?next=/messages");
  }

  return (
    <div className="grid gap-6">
      <CustomerNav current="/messages" />
      <h1 className="text-4xl font-semibold tracking-tight">Messages</h1>
      <p className="text-muted">Messaging is not available yet. There is no inbox to open.</p>
    </div>
  );
}
