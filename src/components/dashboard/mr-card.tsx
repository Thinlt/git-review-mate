import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GitMerge, GitPullRequest, ArrowRight } from "lucide-react";
import type { MergeRequest } from "@/lib/types";
import { MrStatusBadge } from "./mr-status-badge";
import { Gitlab } from "../icons";

type MrCardProps = {
  mr: MergeRequest;
};

export function MrCard({ mr }: MrCardProps) {
  return (
    <Card className="hover:border-primary/80 transition-colors group">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-lg mb-2">
                    <Link href={`/dashboard/mr/${mr.id}`} className="hover:text-primary transition-colors">
                        {mr.title}
                    </Link>
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={mr.author.avatarUrl} alt={mr.author.name} data-ai-hint="person face" />
                        <AvatarFallback>{mr.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{mr.author.name}</span>
                    <span>&middot;</span>
                    <span>{mr.createdAt}</span>
                </div>
            </div>
            <MrStatusBadge status={mr.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4 text-muted-foreground">
                 <div className="flex items-center gap-1.5">
                    <Gitlab className="w-4 h-4 text-orange-500" />
                    <span>{mr.projectType}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-md font-mono text-xs">
                        <GitPullRequest className="w-3 h-3" />
                        {mr.sourceBranch}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                    <span className="inline-flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-md font-mono text-xs">
                        <GitMerge className="w-3 h-3" />
                        {mr.targetBranch}
                    </span>
                </div>
            </div>
            <Link href={`/dashboard/mr/${mr.id}`} className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                View Details <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}
