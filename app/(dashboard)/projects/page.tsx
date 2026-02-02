"use client";

import { useState, useMemo, useEffect } from "react";
import MainContent from "@/components/layouts/MainContent";
import ProjectCard from "@/components/features/projects/ProjectCard";
import ProjectTimeline from "@/components/features/projects/ProjectTimeline";
import TaskList from "@/components/features/projects/TaskList";
import BlockCanvas from "@/components/blocks/BlockCanvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Filter,
  Download,
  Grid3X3,
  List,
  ChevronDown,
  Search,
  X,
  FolderKanban,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { mockProjects, getTasksByProject, mockTasks } from "@/lib/data/mockData";
import { useProjectStore } from "@/lib/stores/projectStore";
import type { ProjectStatus } from "@/lib/types/dashboard";
import { cn } from "@/lib/utils";
import { projectSchema, type ProjectInput } from "@/lib/validations/project";

const statusOptions: (ProjectStatus | "All")[] = ["All", "Planning", "In Progress", "Review", "Completed"];
const clientOptions = ["All", ...mockProjects.map((p) => p.client.name)];
const sortOptions = ["Name", "Status", "Progress", "Client"];

function getStatusColor(status: ProjectStatus) {
  switch (status) {
    case "Planning":
      return "outline";
    case "In Progress":
      return "default";
    case "Review":
      return "warning";
    case "Completed":
      return "success";
    default:
      return "default";
  }
}

function StatsCard({
  title,
  value,
  icon: Icon,
  colorClass,
}: {
  title: string;
  value: string | number;
  icon: typeof FolderKanban;
  colorClass: string;
}) {
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)] transition-all hover:shadow-[var(--shadow-md)]">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)]", colorClass)}>
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-xs text-[var(--color-text-secondary)]">{title}</p>
          <p className="text-lg font-semibold text-[var(--color-text)]">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [sortBy, setSortBy] = useState("Name");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(mockProjects[0].id);

  const {
    filters,
    viewState,
    projectProgress,
    setStatusFilter,
    setClientFilter,
    setSearchQuery,
    clearFilters,
    setView,
    addProjectAction,
    updateProjectProgress,
    getProjectsWithProgress,
  } = useProjectStore();

  useEffect(() => {
    console.group("[Projects Page] Initialization");
    console.log("Loaded projects:", mockProjects.length);
    console.log("Loaded tasks:", mockTasks.length);
    console.log("Selected project:", selectedProjectId);
    console.groupEnd();

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedProjectId]);

  const projectsWithProgress = useMemo(() => getProjectsWithProgress(), [projectProgress]);

  const filteredProjects = useMemo(() => {
    let filtered = projectsWithProgress.filter((project) => {
      const matchesStatus = filters.status === "All" || project.status === filters.status;
      const matchesClient = filters.client === "All" || project.client.name === filters.client;
      const matchesSearch =
        filters.search === "" || project.name.toLowerCase().includes(filters.search.toLowerCase());
      return matchesStatus && matchesClient && matchesSearch;
    });

    switch (sortBy) {
      case "Name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "Status":
        filtered.sort((a, b) => a.status.localeCompare(b.status));
        break;
      case "Progress":
        filtered.sort((a, b) => b.progress - a.progress);
        break;
      case "Client":
        filtered.sort((a, b) => a.client.name.localeCompare(b.client.name));
        break;
    }

    return filtered;
  }, [filters, sortBy]);

  const stats = useMemo(() => {
    const total = projectsWithProgress.length;
    const inProgress = projectsWithProgress.filter((p) => p.status === "In Progress").length;
    const completed = projectsWithProgress.filter((p) => p.status === "Completed").length;
    const avgProgress = Math.round(
      projectsWithProgress.reduce((sum, p) => sum + p.progress, 0) / projectsWithProgress.length
    );
    return { total, inProgress, completed, avgProgress };
  }, [projectsWithProgress]);

  const activeFiltersCount = [filters.status !== "All", filters.client !== "All", filters.search !== ""].filter(
    Boolean
  ).length;

  const handleSort = (value: string) => {
    setSortBy(value);
    console.log(`[${new Date().toISOString()}] Sort changed:`, value);
    addProjectAction(`Sort by: ${value}`);
  };

  const handleExport = () => {
    console.log(`[${new Date().toISOString()}] Export action triggered`);
    addProjectAction("Export projects");
  };

  const handleNewProject = () => {
    console.log(`[${new Date().toISOString()}] New project action triggered`);
    addProjectAction("Initiated new project");
  };

  const handleProgressChange = (projectId: string, newProgress: number) => {
    updateProjectProgress(projectId, newProgress);
  };

  // Helper to map UI status to schema status
  const mapStatusToSchema = (status: ProjectStatus): ProjectInput["status"] => {
    const statusMap: Record<ProjectStatus, ProjectInput["status"]> = {
      "Planning": "PLANNING",
      "In Progress": "IN_PROGRESS",
      "Review": "REVIEW",
      "Completed": "COMPLETE",
    };
    return statusMap[status];
  };

  // Helper to validate project data
  const validateProject = (projectData: unknown) => {
    try {
      const validated = projectSchema.parse(projectData);
      console.log("Project validation passed:", validated);
      return validated;
    } catch (error) {
      console.error("Project validation failed:", error);
      return null;
    }
  };

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectId(projectId);
    console.log(`[${new Date().toISOString()}] Project card clicked:`, projectId);
    addProjectAction("Selected project", projectId);
  };

  return (
    <MainContent
      title="Projects"
      description="Track delivery status, timelines, and block-based documentation."
      breadcrumbs={[{ label: "Projects" }]}
      actions={
        <Button onClick={handleNewProject} className="gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Stats Section */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Projects"
            value={stats.total}
            icon={FolderKanban}
            colorClass="bg-blue-500"
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgress}
            icon={Clock}
            colorClass="bg-amber-500"
          />
          <StatsCard
            title="Completed"
            value={stats.completed}
            icon={CheckCircle2}
            colorClass="bg-green-500"
          />
          <StatsCard
            title="Average Progress"
            value={`${stats.avgProgress}%`}
            icon={FolderKanban}
            colorClass="bg-purple-500"
          />
        </div>

        {/* Filters and Actions Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Status
                  {filters.status !== "All" && (
                    <Badge variant="default" className="ml-1 h-5 px-1.5">
                      1
                    </Badge>
                  )}
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                {statusOptions.map((status) => (
                  <DropdownMenuItem key={status} onClick={() => setStatusFilter(status)}>
                    <span className={cn(filters.status === status && "font-medium")}>{status}</span>
                    {filters.status === status && <CheckCircle2 className="ml-auto h-4 w-4" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Client Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Client
                  {filters.client !== "All" && (
                    <Badge variant="default" className="ml-1 h-5 px-1.5">
                      1
                    </Badge>
                  )}
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {clientOptions.map((client) => (
                  <DropdownMenuItem key={client} onClick={() => setClientFilter(client)}>
                    <span className={cn(filters.client === client && "font-medium")}>{client}</span>
                    {filters.client === client && <CheckCircle2 className="ml-auto h-4 w-4" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <Input
                placeholder="Search projects..."
                value={filters.search}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 sm:w-64"
              />
              {filters.search && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
                <X className="h-3 w-3" />
                Clear ({activeFiltersCount})
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Sort Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  Sort: {sortBy}
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                {sortOptions.map((option) => (
                  <DropdownMenuItem key={option} onClick={() => handleSort(option)}>
                    <span className={cn(sortBy === option && "font-medium")}>{option}</span>
                    {sortBy === option && <CheckCircle2 className="ml-auto h-4 w-4" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* View Toggle */}
            <div className="flex items-center rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white p-1">
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                  viewState.view === "grid"
                    ? "bg-[var(--color-secondary)]/40 text-[var(--color-text)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                )}
                aria-label="Grid view"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setView("list")}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] transition-colors",
                  viewState.view === "list"
                    ? "bg-[var(--color-secondary)]/40 text-[var(--color-text)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                )}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {/* Export Button */}
            <Button variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Active Filter Badges */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {filters.status !== "All" && (
              <Badge variant="outline" className="gap-1 px-2 py-1">
                Status: {filters.status}
                <button onClick={() => setStatusFilter("All")} className="ml-1 hover:text-red-500">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.client !== "All" && (
              <Badge variant="outline" className="gap-1 px-2 py-1">
                Client: {filters.client}
                <button onClick={() => setClientFilter("All")} className="ml-1 hover:text-red-500">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {filters.search && (
              <Badge variant="outline" className="gap-1 px-2 py-1">
                Search: {filters.search}
                <button onClick={() => setSearchQuery("")} className="ml-1 hover:text-red-500">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            {/* Projects Grid/List */}
            {isLoading ? (
              <div className={cn("grid gap-4", viewState.view === "grid" ? "md:grid-cols-2" : "grid-cols-1")}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)]"
                  >
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="mt-2 h-4 w-1/2" />
                    <Skeleton className="mt-4 h-2 w-full" />
                  </div>
                ))}
              </div>
            ) : filteredProjects.length > 0 ? (
              <div
                className={cn(
                  "grid gap-4",
                  viewState.view === "grid"
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1"
                )}
              >
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => handleProjectSelect(project.id)}
                    className={cn(
                      "cursor-pointer transition-all duration-200",
                      selectedProjectId === project.id && "ring-2 ring-[var(--color-primary)]"
                    )}
                  >
                    <ProjectCard
                      name={project.name}
                      client={project.client.name}
                      status={project.status}
                      progress={projectProgress[project.id] ?? project.progress}
                      budget={project.budget}
                      projectId={project.id}
                      onProgressChange={handleProgressChange}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] bg-white p-12 text-center">
                <FolderKanban className="h-12 w-12 text-[var(--color-text-secondary)]" />
                <h3 className="mt-4 text-lg font-medium text-[var(--color-text)]">No projects found</h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Try adjusting your filters or search query
                </p>
                <Button variant="outline" className="mt-4" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}

            <BlockCanvas />
            <TaskList projectId={selectedProjectId} />
          </div>

          <div className="space-y-6">
            <ProjectTimeline projectId={selectedProjectId} />
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 text-sm text-[var(--color-text-secondary)] shadow-[var(--shadow-sm)]">
              Align milestones with weekly client check-ins and milestone reviews.
            </div>
          </div>
        </div>
      </div>
    </MainContent>
  );
}
