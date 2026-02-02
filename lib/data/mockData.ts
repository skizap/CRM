import type { Client, Project, Invoice, Activity, RevenueData, RevenueMixData, Task, Milestone, Proposal, InvoiceItem, ProposalStatus, InvoiceStatus } from "@/lib/types/dashboard";
import { addDays, format } from "date-fns";

export const mockClients: Client[] = [
  {
    id: "c1",
    name: "Sarah Hollis",
    company: "Hollis Group",
    email: "sarah@hollisgroup.com",
    phone: "+1 (555) 123-4567",
    status: "active",
    createdAt: new Date("2023-08-15"),
  },
  {
    id: "c2",
    name: "Marcus Chen",
    company: "Skyline Studio",
    email: "marcus@skylines.studio",
    phone: "+1 (555) 234-5678",
    status: "active",
    createdAt: new Date("2023-09-22"),
  },
  {
    id: "c3",
    name: "Elena Bright",
    company: "Bright Labs",
    email: "elena@brightlabs.io",
    status: "prospect",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "c4",
    name: "James Mason",
    company: "Mason & Co",
    email: "james@masonand.co",
    phone: "+1 (555) 345-6789",
    status: "active",
    createdAt: new Date("2023-11-05"),
  },
  {
    id: "c5",
    name: "Aria Patel",
    company: "Quantum Dynamics",
    email: "aria@quantumdyn.com",
    status: "active",
    createdAt: new Date("2024-02-18"),
  },
];

export const mockProjects: Project[] = [
  {
    id: "p1",
    name: "Hollis Group Website Redesign",
    clientId: "c1",
    client: mockClients[0],
    status: "Planning",
    progress: 25,
    budget: 45000,
  },
  {
    id: "p2",
    name: "Skyline Studio Portal",
    clientId: "c2",
    client: mockClients[1],
    status: "In Progress",
    progress: 45,
    budget: 32000,
  },
  {
    id: "p3",
    name: "Bright Labs Brand Strategy",
    clientId: "c3",
    client: mockClients[2],
    status: "Review",
    progress: 75,
    budget: 18000,
  },
  {
    id: "p4",
    name: "Mason & Co E-commerce",
    clientId: "c4",
    client: mockClients[3],
    status: "Completed",
    progress: 80,
    budget: 55000,
  },
];

export const mockInvoices: Invoice[] = [
  // Client c1 (Hollis Group) - Draft, Sent, Paid
  {
    id: "i1",
    invoiceNumber: "INV-2024-001",
    clientId: "c1",
    client: mockClients[0],
    status: "Draft",
    total: 7400,
    issuedAt: new Date("2024-03-01"),
    dueAt: new Date("2024-03-15"),
    notes: "Phase 2 planning",
    items: [
      { id: "item1-1", description: "User Research", quantity: 1, amount: 3200 },
      { id: "item1-2", description: "Competitive Analysis", quantity: 1, amount: 2400 },
      { id: "item1-3", description: "Strategy Report", quantity: 1, amount: 1800 },
    ],
  },
  {
    id: "i2",
    invoiceNumber: "INV-2024-002",
    clientId: "c1",
    client: mockClients[0],
    status: "Sent",
    total: 15600,
    issuedAt: new Date("2024-02-10"),
    dueAt: new Date("2024-02-24"),
    notes: "Net 14 days",
    items: [
      { id: "item2-1", description: "Development Phase 1", quantity: 1, amount: 7800 },
      { id: "item2-2", description: "QA Testing", quantity: 1, amount: 3800 },
      { id: "item2-3", description: "Deployment", quantity: 1, amount: 4000 },
    ],
  },
  {
    id: "i3",
    invoiceNumber: "INV-2024-003",
    clientId: "c1",
    client: mockClients[0],
    status: "Paid",
    total: 12500,
    issuedAt: new Date("2024-01-20"),
    dueAt: new Date("2024-02-03"),
    notes: "Thank you for your business",
    items: [
      { id: "item3-1", description: "Discovery & Strategy", quantity: 1, amount: 3200 },
      { id: "item3-2", description: "UX/UI Design", quantity: 1, amount: 6500 },
      { id: "item3-3", description: "Build Support", quantity: 1, amount: 2800 },
    ],
  },
  // Client c2 (Skyline Studio) - Draft, Sent, Paid
  {
    id: "i4",
    invoiceNumber: "INV-2024-004",
    clientId: "c2",
    client: mockClients[1],
    status: "Draft",
    total: 5200,
    issuedAt: new Date("2024-03-05"),
    dueAt: new Date("2024-03-19"),
    notes: "Social media templates",
    items: [
      { id: "item4-1", description: "Template Design", quantity: 5, amount: 800 },
      { id: "item4-2", description: "Brand Kit Export", quantity: 1, amount: 1200 },
    ],
  },
  {
    id: "i5",
    invoiceNumber: "INV-2024-005",
    clientId: "c2",
    client: mockClients[1],
    status: "Sent",
    total: 8750,
    issuedAt: new Date("2024-02-12"),
    dueAt: new Date("2024-02-26"),
    notes: "Brand strategy work",
    items: [
      { id: "item5-1", description: "Brand Strategy Workshop", quantity: 2, amount: 2500 },
      { id: "item5-2", description: "Visual Identity Design", quantity: 1, amount: 3750 },
    ],
  },
  {
    id: "i6",
    invoiceNumber: "INV-2024-006",
    clientId: "c2",
    client: mockClients[1],
    status: "Paid",
    total: 10800,
    issuedAt: new Date("2024-01-25"),
    dueAt: new Date("2024-02-08"),
    notes: "Portal phase 1 complete",
    items: [
      { id: "item6-1", description: "Portal Design", quantity: 1, amount: 5800 },
      { id: "item6-2", description: "API Integration", quantity: 1, amount: 3500 },
      { id: "item6-3", description: "User Testing", quantity: 1, amount: 1500 },
    ],
  },
  // Client c3 (Bright Labs) - Draft, Sent, Paid
  {
    id: "i7",
    invoiceNumber: "INV-2024-007",
    clientId: "c3",
    client: mockClients[2],
    status: "Draft",
    total: 8900,
    issuedAt: new Date("2024-03-08"),
    dueAt: new Date("2024-03-22"),
    notes: "Brand guidelines project",
    items: [
      { id: "item7-1", description: "Brand Audit", quantity: 1, amount: 2400 },
      { id: "item7-2", description: "Guidelines Document", quantity: 1, amount: 4500 },
      { id: "item7-3", description: "Asset Package", quantity: 1, amount: 2000 },
    ],
  },
  {
    id: "i8",
    invoiceNumber: "INV-2024-008",
    clientId: "c3",
    client: mockClients[2],
    status: "Sent",
    total: 6800,
    issuedAt: new Date("2024-02-20"),
    dueAt: new Date("2024-03-05"),
    notes: "Brand refresh",
    items: [
      { id: "item8-1", description: "Logo Refresh", quantity: 1, amount: 2800 },
      { id: "item8-2", description: "Color Palette", quantity: 1, amount: 1800 },
      { id: "item8-3", description: "Typography Guide", quantity: 1, amount: 2200 },
    ],
  },
  {
    id: "i9",
    invoiceNumber: "INV-2024-009",
    clientId: "c3",
    client: mockClients[2],
    status: "Paid",
    total: 5200,
    issuedAt: new Date("2024-01-28"),
    dueAt: new Date("2024-02-11"),
    notes: "Social media templates",
    items: [
      { id: "item9-1", description: "Template Design", quantity: 5, amount: 800 },
      { id: "item9-2", description: "Brand Kit Export", quantity: 1, amount: 1200 },
    ],
  },
  // Client c4 (Mason & Co) - Draft, Sent, Paid
  {
    id: "i10",
    invoiceNumber: "INV-2024-010",
    clientId: "c4",
    client: mockClients[3],
    status: "Draft",
    total: 9800,
    issuedAt: new Date("2024-03-10"),
    dueAt: new Date("2024-03-24"),
    notes: "E-commerce setup - pending approval",
    items: [
      { id: "item10-1", description: "E-commerce Setup", quantity: 1, amount: 5000 },
      { id: "item10-2", description: "Payment Gateway Integration", quantity: 1, amount: 3200 },
      { id: "item10-3", description: "Product Import", quantity: 1, amount: 1600 },
    ],
  },
  {
    id: "i11",
    invoiceNumber: "INV-2024-011",
    clientId: "c4",
    client: mockClients[3],
    status: "Sent",
    total: 18300,
    issuedAt: new Date("2024-02-22"),
    dueAt: new Date("2024-03-07"),
    notes: "Full e-commerce build",
    items: [
      { id: "item11-1", description: "Custom Theme", quantity: 1, amount: 8000 },
      { id: "item11-2", description: "Checkout Flow", quantity: 1, amount: 4500 },
      { id: "item11-3", description: "Inventory System", quantity: 1, amount: 3800 },
      { id: "item11-4", description: "Training Session", quantity: 2, amount: 1000 },
    ],
  },
  {
    id: "i12",
    invoiceNumber: "INV-2024-012",
    clientId: "c4",
    client: mockClients[3],
    status: "Paid",
    total: 9200,
    issuedAt: new Date("2024-02-01"),
    dueAt: new Date("2024-02-15"),
    notes: "Launch support",
    items: [
      { id: "item12-1", description: "Launch Preparation", quantity: 1, amount: 4200 },
      { id: "item12-2", description: "Bug Fixes", quantity: 1, amount: 3000 },
      { id: "item12-3", description: "Documentation", quantity: 1, amount: 2000 },
    ],
  },
  // Client c5 (Quantum Dynamics) - Draft, Sent, Paid
  {
    id: "i13",
    invoiceNumber: "INV-2024-013",
    clientId: "c5",
    client: mockClients[4],
    status: "Draft",
    total: 13500,
    issuedAt: new Date("2024-03-12"),
    dueAt: new Date("2024-03-26"),
    notes: "Q2 retainer - draft",
    items: [
      { id: "item13-1", description: "Strategy Consulting", quantity: 10, amount: 750 },
      { id: "item13-2", description: "Performance Report", quantity: 1, amount: 6000 },
    ],
  },
  {
    id: "i14",
    invoiceNumber: "INV-2024-014",
    clientId: "c5",
    client: mockClients[4],
    status: "Sent",
    total: 14200,
    issuedAt: new Date("2024-02-15"),
    dueAt: new Date("2024-03-01"),
    notes: "Quarterly retainer",
    items: [
      { id: "item14-1", description: "Consulting Hours", quantity: 20, amount: 450 },
      { id: "item14-2", description: "Analytics Report", quantity: 1, amount: 5200 },
    ],
  },
  {
    id: "i15",
    invoiceNumber: "INV-2024-015",
    clientId: "c5",
    client: mockClients[4],
    status: "Paid",
    total: 11500,
    issuedAt: new Date("2024-01-30"),
    dueAt: new Date("2024-02-13"),
    notes: "Mobile app design - paid",
    items: [
      { id: "item15-1", description: "Mobile App Design", quantity: 1, amount: 6500 },
      { id: "item15-2", description: "Prototype Development", quantity: 1, amount: 5000 },
    ],
  },
];

export const mockActivities: Activity[] = [
  {
    id: "a1",
    user: "Avery Roberts",
    userInitials: "AR",
    action: "sent proposal to",
    type: "proposal",
    targetName: "Hollis Group",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "a2",
    user: "Mia Torres",
    userInitials: "MT",
    action: "marked invoice #2941 as paid",
    type: "invoice",
    targetName: "",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "a3",
    user: "Noah Lee",
    userInitials: "NL",
    action: "updated project timeline for",
    type: "project",
    targetName: "Skyline Studio Portal",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "a4",
    user: "Emma Wilson",
    userInitials: "EW",
    action: "added new client",
    type: "client",
    targetName: "Bright Labs",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "a5",
    user: "Lucas Kim",
    userInitials: "LK",
    action: "created invoice for",
    type: "invoice",
    targetName: "Mason & Co",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "a6",
    user: "Sophia Martinez",
    userInitials: "SM",
    action: "completed milestone on",
    type: "project",
    targetName: "Hollis Group Website",
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: "a7",
    user: "Oliver Chen",
    userInitials: "OC",
    action: "sent contract to",
    type: "proposal",
    targetName: "Quantum Dynamics",
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "a8",
    user: "Zoe Anderson",
    userInitials: "ZA",
    action: "scheduled kickoff call with",
    type: "client",
    targetName: "Skyline Studio",
    timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
];

export const mockRevenueData: RevenueData[] = [
  { month: "Jan", value: 10500 },
  { month: "Feb", value: 12200 },
  { month: "Mar", value: 14800 },
  { month: "Apr", value: 11300 },
  { month: "May", value: 13700 },
  { month: "Jun", value: 15200 },
];

export const mockRevenueMix: RevenueMixData[] = [
  { name: "Retainers", value: 45 },
  { name: "Projects", value: 30 },
  { name: "Consulting", value: 25 },
];

export function getTotalRevenue(): number {
  return mockInvoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + inv.total, 0);
}

export function getActiveProjects(): number {
  return mockProjects.filter((p) => p.status === "In Progress").length;
}

export function getPendingInvoices(): number {
  return mockInvoices
    .filter((inv) => inv.status === "Sent" || inv.status === "Draft")
    .reduce((sum, inv) => sum + inv.total, 0);
}

export function getClientCount(): number {
  return mockClients.filter((c) => c.status === "active").length;
}

export function getQuarterlyRevenue(): number {
  return mockRevenueData.reduce((sum, month) => sum + month.value, 0);
}

export const mockTasks: Task[] = [
  // Hollis Group Website Redesign (p1)
  {
    id: "t1",
    projectId: "p1",
    title: "Create wireframes for homepage",
    assignee: "Avery Roberts",
    dueDate: addDays(new Date(), 3),
    priority: "High",
    status: "Done",
    completed: true,
  },
  {
    id: "t2",
    projectId: "p1",
    title: "Design mobile responsive layout",
    assignee: "Mia Torres",
    dueDate: addDays(new Date(), 5),
    priority: "High",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t3",
    projectId: "p1",
    title: "Implement navigation component",
    assignee: "Noah Lee",
    dueDate: addDays(new Date(), 7),
    priority: "Medium",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t4",
    projectId: "p1",
    title: "Set up CMS integration",
    assignee: "Emma Wilson",
    dueDate: addDays(new Date(), 10),
    priority: "Medium",
    status: "Backlog",
    completed: false,
  },
  // Skyline Studio Portal (p2)
  {
    id: "t5",
    projectId: "p2",
    title: "Draft project requirements",
    assignee: "Lucas Kim",
    dueDate: addDays(new Date(), 2),
    priority: "High",
    status: "Done",
    completed: true,
  },
  {
    id: "t6",
    projectId: "p2",
    title: "Create user personas",
    assignee: "Sophia Martinez",
    dueDate: addDays(new Date(), 4),
    priority: "Medium",
    status: "Done",
    completed: true,
  },
  {
    id: "t7",
    projectId: "p2",
    title: "Research competitor portals",
    assignee: "Oliver Chen",
    dueDate: addDays(new Date(), 6),
    priority: "Low",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t8",
    projectId: "p2",
    title: "Plan information architecture",
    assignee: "Zoe Anderson",
    dueDate: addDays(new Date(), 8),
    priority: "Medium",
    status: "Backlog",
    completed: false,
  },
  // Bright Labs Brand Strategy (p3)
  {
    id: "t9",
    projectId: "p3",
    title: "Audit current brand assets",
    assignee: "Avery Roberts",
    dueDate: addDays(new Date(), 1),
    priority: "High",
    status: "Done",
    completed: true,
  },
  {
    id: "t10",
    projectId: "p3",
    title: "Develop brand guidelines",
    assignee: "Mia Torres",
    dueDate: addDays(new Date(), 12),
    priority: "High",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t11",
    projectId: "p3",
    title: "Create logo variations",
    assignee: "Noah Lee",
    dueDate: addDays(new Date(), 15),
    priority: "Medium",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t12",
    projectId: "p3",
    title: "Design social media templates",
    assignee: "Emma Wilson",
    dueDate: addDays(new Date(), 18),
    priority: "Low",
    status: "Backlog",
    completed: false,
  },
  // Mason & Co E-commerce (p4)
  {
    id: "t13",
    projectId: "p4",
    title: "Set up development environment",
    assignee: "Lucas Kim",
    dueDate: addDays(new Date(), -2),
    priority: "High",
    status: "Done",
    completed: true,
  },
  {
    id: "t14",
    projectId: "p4",
    title: "Configure payment gateway",
    assignee: "Sophia Martinez",
    dueDate: addDays(new Date(), 14),
    priority: "High",
    status: "In Progress",
    completed: false,
  },
  {
    id: "t15",
    projectId: "p4",
    title: "Build product catalog",
    assignee: "Oliver Chen",
    dueDate: addDays(new Date(), 20),
    priority: "Medium",
    status: "Backlog",
    completed: false,
  },
];

export const mockMilestones: Milestone[] = [
  // Hollis Group Website Redesign (p1)
  {
    id: "m1",
    projectId: "p1",
    title: "Discovery & Research",
    date: addDays(new Date(), -10),
    completed: true,
  },
  {
    id: "m2",
    projectId: "p1",
    title: "Wireframes & Prototypes",
    date: addDays(new Date(), -3),
    completed: true,
  },
  {
    id: "m3",
    projectId: "p1",
    title: "Design Approval",
    date: addDays(new Date(), 5),
    completed: false,
  },
  {
    id: "m4",
    projectId: "p1",
    title: "Development Complete",
    date: addDays(new Date(), 20),
    completed: false,
  },
  {
    id: "m5",
    projectId: "p1",
    title: "Launch",
    date: addDays(new Date(), 30),
    completed: false,
  },
  // Skyline Studio Portal (p2)
  {
    id: "m6",
    projectId: "p2",
    title: "Kickoff",
    date: addDays(new Date(), -5),
    completed: true,
  },
  {
    id: "m7",
    projectId: "p2",
    title: "Requirements Review",
    date: addDays(new Date(), 2),
    completed: false,
  },
  {
    id: "m8",
    projectId: "p2",
    title: "Design Phase",
    date: addDays(new Date(), 10),
    completed: false,
  },
  {
    id: "m9",
    projectId: "p2",
    title: "Beta Launch",
    date: addDays(new Date(), 25),
    completed: false,
  },
  // Bright Labs Brand Strategy (p3)
  {
    id: "m10",
    projectId: "p3",
    title: "Brand Audit",
    date: addDays(new Date(), -7),
    completed: true,
  },
  {
    id: "m11",
    projectId: "p3",
    title: "Strategy Presentation",
    date: addDays(new Date(), 3),
    completed: false,
  },
  {
    id: "m12",
    projectId: "p3",
    title: "Asset Delivery",
    date: addDays(new Date(), 15),
    completed: false,
  },
  {
    id: "m13",
    projectId: "p3",
    title: "Brand Launch",
    date: addDays(new Date(), 22),
    completed: false,
  },
  // Mason & Co E-commerce (p4)
  {
    id: "m14",
    projectId: "p4",
    title: "Architecture Planning",
    date: addDays(new Date(), -8),
    completed: true,
  },
  {
    id: "m15",
    projectId: "p4",
    title: "Backend Development",
    date: addDays(new Date(), 8),
    completed: false,
  },
  {
    id: "m16",
    projectId: "p4",
    title: "Frontend Integration",
    date: addDays(new Date(), 18),
    completed: false,
  },
  {
    id: "m17",
    projectId: "p4",
    title: "QA & Testing",
    date: addDays(new Date(), 28),
    completed: false,
  },
  {
    id: "m18",
    projectId: "p4",
    title: "Go Live",
    date: addDays(new Date(), 35),
    completed: false,
  },
];

export function getTasksByProject(projectId: string): Task[] {
  return mockTasks.filter((task) => task.projectId === projectId);
}

export function getMilestonesByProject(projectId: string): Milestone[] {
  return mockMilestones.filter((milestone) => milestone.projectId === projectId);
}

export function getProjectProgress(projectId: string): number {
  const tasks = getTasksByProject(projectId);
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter((task) => task.completed).length;
  return Math.round((completedTasks / tasks.length) * 100);
}

export function formatDueDate(date: Date): string {
  return format(date, "MMM d");
}

export function formatFullDate(date: Date): string {
  return format(date, "MMM d, yyyy");
}

// Proposals
export const mockProposals: Proposal[] = [
  // Client c1 (Hollis Group)
  {
    id: "pr1",
    title: "Website Redesign Proposal",
    clientId: "c1",
    client: mockClients[0],
    status: "Draft",
    total: 45000,
    content: "<h2>Project Overview</h2><p>Comprehensive website redesign including UX research, visual design, and development support.</p><h3>Scope</h3><ul><li>Discovery and stakeholder workshops</li><li>UX/UI design for critical flows</li><li>Implementation support and QA</li></ul>",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "pr2",
    title: "Digital Marketing Strategy",
    clientId: "c1",
    client: mockClients[0],
    status: "Sent",
    total: 32000,
    content: "<h2>Campaign Strategy</h2><p>Multi-channel digital marketing approach to increase brand awareness and lead generation.</p><h3>Deliverables</h3><ul><li>Market analysis and competitor research</li><li>Content strategy and calendar</li><li>PPC and social media campaigns</li></ul>",
    createdAt: new Date("2024-01-15"),
    sentAt: new Date("2024-01-18"),
  },
  {
    id: "pr3",
    title: "Brand Refresh Project",
    clientId: "c1",
    client: mockClients[0],
    status: "Accepted",
    total: 28000,
    content: "<h2>Brand Evolution</h2><p>Modernizing the Hollis Group brand identity while maintaining brand equity.</p><h3>Scope</h3><ul><li>Logo refinement and guidelines</li><li>Color palette and typography</li><li>Marketing collateral templates</li></ul>",
    createdAt: new Date("2024-01-20"),
    sentAt: new Date("2024-01-22"),
  },
  // Client c2 (Skyline Studio)
  {
    id: "pr4",
    title: "Client Portal Development",
    clientId: "c2",
    client: mockClients[1],
    status: "Sent",
    total: 38000,
    content: "<h2>Portal Solution</h2><p>Custom client portal for project collaboration and asset management.</p><h3>Features</h3><ul><li>User authentication and roles</li><li>File sharing and version control</li><li>Real-time messaging and notifications</li></ul>",
    createdAt: new Date("2024-01-25"),
    sentAt: new Date("2024-01-28"),
  },
  {
    id: "pr5",
    title: "Video Production Suite",
    clientId: "c2",
    client: mockClients[1],
    status: "Accepted",
    total: 42000,
    content: "<h2>Production Services</h2><p>End-to-end video production for marketing and training materials.</p><h3>Package Includes</h3><ul><li>Script development and storyboarding</li><li>Filming and post-production</li><li>Motion graphics and animation</li></ul>",
    createdAt: new Date("2024-02-01"),
    sentAt: new Date("2024-02-05"),
  },
  {
    id: "pr6",
    title: "Social Media Management",
    clientId: "c2",
    client: mockClients[1],
    status: "Draft",
    total: 25000,
    content: "<h2>Social Strategy</h2><p>Comprehensive social media management across all major platforms.</p><h3>Services</h3><ul><li>Content creation and scheduling</li><li>Community management</li><li>Analytics and reporting</li></ul>",
    createdAt: new Date("2024-02-10"),
  },
  // Client c3 (Bright Labs)
  {
    id: "pr7",
    title: "Product Design Sprint",
    clientId: "c3",
    client: mockClients[2],
    status: "Draft",
    total: 18000,
    content: "<h2>Design Sprint</h2><p>Intensive 2-week design sprint to validate product concepts.</p><h3>Activities</h3><ul><li>User research and personas</li><li>Journey mapping and wireframing</li><li>Prototyping and user testing</li></ul>",
    createdAt: new Date("2024-02-15"),
  },
  {
    id: "pr8",
    title: "Mobile App Design",
    clientId: "c3",
    client: mockClients[2],
    status: "Sent",
    total: 22000,
    content: "<h2>App Experience</h2><p>UI/UX design for iOS and Android applications.</p><h3>Deliverables</h3><ul><li>User flows and information architecture</li><li>High-fidelity mockups</li><li>Design system and components</li></ul>",
    createdAt: new Date("2024-02-20"),
    sentAt: new Date("2024-02-22"),
  },
  {
    id: "pr9",
    title: "Analytics Dashboard",
    clientId: "c3",
    client: mockClients[2],
    status: "Declined",
    total: 30000,
    content: "<h2>Data Visualization</h2><p>Custom analytics dashboard for real-time business insights.</p><h3>Features</h3><ul><li>Data integration from multiple sources</li><li>Interactive charts and reports</li><li>Automated alerting system</li></ul>",
    createdAt: new Date("2024-02-25"),
    sentAt: new Date("2024-02-28"),
  },
  // Client c4 (Mason & Co)
  {
    id: "pr10",
    title: "E-commerce Platform",
    clientId: "c4",
    client: mockClients[3],
    status: "Accepted",
    total: 55000,
    content: "<h2>Online Store</h2><p>Full-featured e-commerce platform with inventory management.</p><h3>Capabilities</h3><ul><li>Product catalog and search</li><li>Secure checkout and payments</li><li>Order management and shipping</li></ul>",
    createdAt: new Date("2024-03-01"),
    sentAt: new Date("2024-03-05"),
  },
  {
    id: "pr11",
    title: "CRM Integration",
    clientId: "c4",
    client: mockClients[3],
    status: "Sent",
    total: 48000,
    content: "<h2>System Integration</h2><p>Integration of e-commerce platform with existing CRM system.</p><h3>Features</h3><ul><li>Customer data synchronization</li><li>Automated workflows</li><li>Sales pipeline tracking</li></ul>",
    createdAt: new Date("2024-03-08"),
    sentAt: new Date("2024-03-10"),
  },
  {
    id: "pr12",
    title: "Inventory Management",
    clientId: "c4",
    client: mockClients[3],
    status: "Draft",
    total: 35000,
    content: "<h2>Stock Control</h2><p>Advanced inventory management system with forecasting.</p><h3>Features</h3><ul><li>Real-time stock tracking</li><li>Automated reordering</li><li>Supplier management</li></ul>",
    createdAt: new Date("2024-03-12"),
  },
  // Client c5 (Quantum Dynamics)
  {
    id: "pr13",
    title: "AI Chatbot Implementation",
    clientId: "c5",
    client: mockClients[4],
    status: "Sent",
    total: 40000,
    content: "<h2>Intelligent Automation</h2><p>AI-powered chatbot for customer support and lead qualification.</p><h3>Capabilities</h3><ul><li>Natural language processing</li><li>Integration with existing systems</li><li>Continuous learning and improvement</li></ul>",
    createdAt: new Date("2024-03-15"),
    sentAt: new Date("2024-03-18"),
  },
  {
    id: "pr14",
    title: "Data Migration Project",
    clientId: "c5",
    client: mockClients[4],
    status: "Draft",
    total: 33000,
    content: "<h2>Legacy Migration</h2><p>Secure migration of legacy data to modern cloud infrastructure.</p><h3>Process</h3><ul><li>Data audit and cleansing</li><li>Secure transfer protocols</li><li>Validation and verification</li></ul>",
    createdAt: new Date("2024-03-20"),
  },
  {
    id: "pr15",
    title: "Security Assessment",
    clientId: "c5",
    client: mockClients[4],
    status: "Accepted",
    total: 50000,
    content: "<h2>Cybersecurity Review</h2><p>Comprehensive security assessment and remediation plan.</p><h3>Services</h3><ul><li>Vulnerability scanning</li><li>Penetration testing</li><li>Security policy development</li></ul>",
    createdAt: new Date("2024-03-22"),
    sentAt: new Date("2024-03-25"),
  },
];

// Helper functions
export function getProposalsByClient(clientId: string): Proposal[] {
  return mockProposals.filter((proposal) => proposal.clientId === clientId);
}

export function getInvoicesByClient(clientId: string): Invoice[] {
  return mockInvoices.filter((invoice) => invoice.clientId === clientId);
}

export function getTotalProposalValue(): number {
  return mockProposals.reduce((sum, proposal) => sum + proposal.total, 0);
}

export function getProposalsByStatus(status: ProposalStatus): Proposal[] {
  return mockProposals.filter((proposal) => proposal.status === status);
}

export function getInvoicesByStatus(status: InvoiceStatus): Invoice[] {
  return mockInvoices.filter((invoice) => invoice.status === status);
}

export function getStatusColor(status: ProposalStatus | InvoiceStatus): "default" | "success" | "warning" | "outline" {
  switch (status) {
    case "Draft":
      return "outline";
    case "Sent":
      return "warning";
    case "Accepted":
    case "Paid":
      return "success";
    case "Declined":
    case "Overdue":
      return "default";
    default:
      return "outline";
  }
}
