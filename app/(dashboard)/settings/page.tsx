import MainContent from "@/components/layouts/MainContent";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <MainContent
      title="Settings"
      description="Manage your profile, billing, team, and integrations."
      breadcrumbs={[{ label: "Settings" }]}
    >
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <div className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div>
              <label className="text-xs text-[var(--color-text-secondary)]">Full name</label>
              <Input defaultValue="Avery Roberts" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-text-secondary)]">Email</label>
              <Input defaultValue="avery@notioncrm.com" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-text-secondary)]">Bio</label>
              <Textarea defaultValue="Design lead focused on calm, high-performing client experiences." />
            </div>
            <Button className="w-fit">Save changes</Button>
          </div>
        </TabsContent>
        <TabsContent value="billing">
          <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <p className="text-sm text-[var(--color-text)]">Plan: Studio Pro · $149/mo</p>
            <Button variant="outline">Manage subscription</Button>
          </div>
        </TabsContent>
        <TabsContent value="team">
          <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <p className="text-sm text-[var(--color-text-secondary)]">Invite teammates to collaborate.</p>
            <div className="flex flex-wrap gap-2">
              <Input placeholder="Email address" className="max-w-sm" />
              <Button>Send invite</Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="integrations">
          <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text)]">Stripe</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Sync invoices and payouts</p>
              </div>
              <Button variant="outline">Connect</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text)]">QuickBooks</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Accounting automation</p>
              </div>
              <Button variant="outline">Connect</Button>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="appearance">
          <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--color-text)]">Dark mode</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Coming soon</p>
              </div>
              <Switch disabled />
            </div>
            <div>
              <label className="text-xs text-[var(--color-text-secondary)]">Accent color</label>
              <Input type="color" defaultValue="#A7F3D0" className="h-10 w-24" />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </MainContent>
  );
}
