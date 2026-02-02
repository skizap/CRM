import MainContent from "@/components/layouts/MainContent";
import ClientProfile from "@/components/features/clients/ClientProfile";
import ClientList from "@/components/features/clients/ClientList";

export default function ClientsPage() {
  return (
    <MainContent
      title="Clients"
      description="Keep track of profiles, active work, and billing notes."
      breadcrumbs={[{ label: "Clients" }]}
    >
      <div className="grid gap-6 lg:grid-cols-[2fr,3fr]">
        <ClientProfile />
        <ClientList />
      </div>
    </MainContent>
  );
}
