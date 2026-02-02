import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Proposal } from "@/lib/types/dashboard";
import { useProposalStore } from "@/lib/stores/proposalStore";
import { formatCurrency } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";
import { FileDown, Check, X, Send } from "lucide-react";

interface ProposalPreviewProps {
  proposal?: Proposal;
}

export default function ProposalPreview({ proposal }: ProposalPreviewProps) {
  const { sendProposal, acceptProposal, declineProposal, getStatusColor } = useProposalStore();

  if (!proposal) {
    return (
      <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
        <div className="flex h-64 items-center justify-center text-center">
          <div>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Select a proposal to preview
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Or create a new proposal to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleSend = () => {
    if (proposal.status === "Draft") {
      sendProposal(proposal.id);
    }
  };

  const handleAccept = () => {
    if (proposal.status === "Sent") {
      acceptProposal(proposal.id);
    }
  };

  const handleDecline = () => {
    if (proposal.status === "Sent") {
      declineProposal(proposal.id);
    }
  };

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <p className="text-sm uppercase tracking-wide text-[var(--color-text-secondary)]">
            Proposal Preview
          </p>
          <Badge variant={getStatusColor(proposal.status)}>
            {proposal.status}
          </Badge>
        </div>

        <h3 className="text-lg font-semibold text-[var(--color-text)]">
          {proposal.title}
        </h3>

        <div className="text-sm">
          <p className="text-[var(--color-text-secondary)]">Client</p>
          <p className="font-medium text-[var(--color-text)]">
            {proposal.client.name} · {proposal.client.company}
          </p>
        </div>

        <div className="text-sm">
          <p className="text-[var(--color-text-secondary)]">Total Value</p>
          <p className="text-2xl font-bold text-[var(--color-primary)]">
            {formatCurrency(proposal.total)}
          </p>
        </div>

        <div className="text-sm">
          <p className="text-[var(--color-text-secondary)]">Created</p>
          <p className="text-[var(--color-text)]">{formatDate(proposal.createdAt)}</p>
        </div>

        {proposal.sentAt && (
          <div className="text-sm">
            <p className="text-[var(--color-text-secondary)]">Sent</p>
            <p className="text-[var(--color-text)]">{formatDate(proposal.sentAt)}</p>
          </div>
        )}

        <div className="prose prose-sm max-w-none pt-4">
          <div dangerouslySetInnerHTML={{ __html: proposal.content }} />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {proposal.status === "Draft" && (
          <>
            <Button className="w-full" onClick={handleSend}>
              <Send className="mr-2 h-4 w-4" />
              Send Proposal
            </Button>
            <Button variant="outline" className="w-full" disabled>
              <FileDown className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
          </>
        )}

        {proposal.status === "Sent" && (
          <>
            <Button className="w-full" onClick={handleAccept}>
              <Check className="mr-2 h-4 w-4" />
              Mark as Accepted
            </Button>
            <Button variant="outline" className="w-full" onClick={handleDecline}>
              <X className="mr-2 h-4 w-4" />
              Mark as Declined
            </Button>
          </>
        )}

        {(proposal.status === "Accepted" || proposal.status === "Declined") && (
          <div className="rounded-md bg-[var(--color-secondary)]/30 p-3 text-center text-sm text-[var(--color-text-secondary)]">
            This proposal has been {proposal.status.toLowerCase()}.
          </div>
        )}

        <Button variant="outline" className="w-full">
          <FileDown className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>
    </div>
  );
}
