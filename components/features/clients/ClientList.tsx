import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const clients = [
  { name: "Hollis Group", company: "Hollis", status: "Active" },
  { name: "Skyline Studio", company: "Skyline", status: "Active" },
  { name: "Bright Labs", company: "Bright", status: "Onboarding" },
  { name: "Mason & Co", company: "Mason", status: "Paused" },
];

export default function ClientList() {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
          <Input placeholder="Search clients" className="pl-9" />
        </div>
        <Button variant="outline" size="sm">
          Filter
        </Button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-[var(--color-text-secondary)]">
            <tr>
              <th className="py-2">Client</th>
              <th className="py-2">Company</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.name} className="border-t border-[var(--color-border)]">
                <td className="py-3 text-[var(--color-text)]">{client.name}</td>
                <td className="py-3 text-[var(--color-text-secondary)]">{client.company}</td>
                <td className="py-3">
                  <Badge variant={client.status === "Active" ? "success" : "outline"}>
                    {client.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
        <span>Showing 1-4 of 24 clients</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Prev
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
