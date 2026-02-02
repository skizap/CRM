import { Mail, MapPin, Phone } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ClientProfile() {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback>HG</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text)]">Hollis Group</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">Enterprise client · Retainer</p>
          </div>
        </div>
        <div className="grid gap-2 text-xs text-[var(--color-text-secondary)]">
          <span className="flex items-center gap-2">
            <Mail className="h-4 w-4" /> hello@hollisgroup.com
          </span>
          <span className="flex items-center gap-2">
            <Phone className="h-4 w-4" /> +1 (415) 555-9821
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" /> San Francisco, CA
          </span>
        </div>
      </div>
      <Tabs defaultValue="overview" className="mt-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Hollis Group is a long-term partner focused on product strategy, UX refresh, and
            continuous optimization. Current focus areas include onboarding and mobile retention.
          </p>
        </TabsContent>
        <TabsContent value="projects">
          <ul className="space-y-2 text-sm text-[var(--color-text)]">
            <li>Website redesign · In progress</li>
            <li>Customer portal refresh · Planning</li>
            <li>Growth experiments · Ongoing</li>
          </ul>
        </TabsContent>
        <TabsContent value="invoices">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Last invoice paid on Aug 2. Next invoice scheduled for Sep 1.
          </p>
        </TabsContent>
        <TabsContent value="notes">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Keep weekly syncs on Tuesday. Stakeholders prefer concise deliverable summaries.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
