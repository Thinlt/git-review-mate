import { Badge } from "@/components/ui/badge";
import type { MergeRequestStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Clock, GitPullRequestDraft } from "lucide-react";

type StatusBadgeProps = {
  status: MergeRequestStatus;
};

const statusConfig = {
  pending: {
    label: "Pending Review",
    icon: <Clock className="h-3 w-3" />,
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-400/40",
  },
  approved: {
    label: "Approved",
    icon: <CheckCircle2 className="h-3 w-3" />,
    className: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 border-green-400/40",
  },
  rejected: {
    label: "Changes Requested",
    icon: <XCircle className="h-3 w-3" />,
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300 border-yellow-400/40",
  },
  merged: {
    label: "Merged",
    icon: <GitPullRequestDraft className="h-3 w-3" />,
    className: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border-purple-400/40",
  },
};

export function MrStatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.pending;

  return (
    <Badge
      variant="outline"
      className={cn(
        "flex items-center gap-1.5 capitalize text-xs font-medium py-1 px-2",
        config.className
      )}
    >
      {config.icon}
      <span>{config.label}</span>
    </Badge>
  );
}
