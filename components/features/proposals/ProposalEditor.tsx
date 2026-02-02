"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, ArrowLeft, Save, Send, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { proposalSchema } from "@/lib/validations/proposal";
import type { Proposal } from "@/lib/types/dashboard";
import { useProposalStore } from "@/lib/stores/proposalStore";
import { mockClients } from "@/lib/data/mockData";
import { useEffect } from "react";

interface ProposalEditorProps {
  proposal?: Proposal;
  onBack?: () => void;
}

export default function ProposalEditor({ proposal, onBack }: ProposalEditorProps) {
  const { updateProposal, sendProposal, deleteProposal, createProposal } = useProposalStore();

  const form = useForm({
    resolver: zodResolver(proposalSchema),
    defaultValues: {
      title: proposal?.title || "",
      clientId: proposal?.clientId || "",
      status: proposal?.status || "DRAFT",
      total: proposal?.total || 0,
    },
  });

  useEffect(() => {
    if (proposal) {
      form.reset({
        title: proposal.title,
        clientId: proposal.clientId,
        status: proposal.status.toUpperCase() as "DRAFT" | "SENT" | "ACCEPTED" | "DECLINED",
        total: proposal.total,
      });
    }
  }, [proposal, form]);

  const editor = useEditor({
    extensions: [StarterKit],
    content: proposal?.content || `
      <h2>Proposal Overview</h2>
      <p>Describe the project scope and deliverables...</p>
    `,
  });

  const handleSave = form.handleSubmit((data) => {
    // Map uppercase form values to capitalized ProposalStatus
    const statusMap: Record<string, Proposal["status"]> = {
      "DRAFT": "Draft",
      "SENT": "Sent",
      "ACCEPTED": "Accepted",
      "DECLINED": "Declined",
    };
    const normalizedStatus = statusMap[data.status] || data.status;

    if (proposal) {
      updateProposal(proposal.id, {
        ...data,
        status: normalizedStatus,
        content: editor?.getHTML() || proposal.content,
      });
    } else {
      const client = mockClients.find((c) => c.id === data.clientId);
      if (client) {
        createProposal({
          ...data,
          clientId: data.clientId,
          client,
          status: normalizedStatus,
          content: editor?.getHTML() || "",
        });
      }
    }
  });

  const handleSend = () => {
    if (proposal) {
      sendProposal(proposal.id);
    }
  };

  const handleDelete = () => {
    if (proposal) {
      deleteProposal(proposal.id);
      onBack?.();
    }
  };

  const selectedClient = mockClients.find((c) => c.id === form.watch("clientId"));

  if (!editor) return null;

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-sm">
      {onBack && (
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to List
        </Button>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            {...form.register("title")}
            placeholder="Enter proposal title"
            className={form.formState.errors.title ? "border-red-500" : ""}
          />
          {form.formState.errors.title && (
            <p className="mt-1 text-xs text-red-500">{form.formState.errors.title.message}</p>
          )}
        </div>

        <div>
          <Label>Client</Label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                {selectedClient ? `${selectedClient.name} (${selectedClient.company})` : "Select Client"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              {mockClients.map((client) => (
                <DropdownMenuItem
                  key={client.id}
                  onClick={() => form.setValue("clientId", client.id)}
                >
                  {client.name} ({client.company})
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {form.formState.errors.clientId && (
            <p className="mt-1 text-xs text-red-500">{form.formState.errors.clientId.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="total">Total Amount ($)</Label>
          <Input
            id="total"
            type="number"
            {...form.register("total", { valueAsNumber: true })}
            placeholder="0"
            className={form.formState.errors.total ? "border-red-500" : ""}
          />
          {form.formState.errors.total && (
            <p className="mt-1 text-xs text-red-500">{form.formState.errors.total.message}</p>
          )}
        </div>

        <div>
          <Label>Content</Label>
          <div className="rounded-md border border-[var(--color-border)]">
            <div className="flex items-center gap-2 border-b border-[var(--color-border)] p-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => editor.chain().focus().toggleBold().run()}
              >
                <Bold className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => editor.chain().focus().toggleItalic().run()}
              >
                <Italic className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            <EditorContent
              editor={editor}
              className="prose max-w-none p-4 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4">
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={!proposal}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
          <div className="flex gap-2">
            <Button type="submit" variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button
              type="button"
              onClick={handleSend}
              disabled={!proposal || proposal.status !== "Draft"}
            >
              <Send className="mr-2 h-4 w-4" />
              Send Proposal
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
