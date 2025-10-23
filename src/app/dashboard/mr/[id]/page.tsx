import Link from "next/link";
import { notFound } from "next/navigation";
import { mergeRequests } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MrStatusBadge } from "@/components/dashboard/mr-status-badge";
import { CodeBlock } from "@/components/code-block";
import { ReviewSection } from "@/components/dashboard/review-section";
import { ArrowLeft, GitMerge, GitPullRequest } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MergeRequestDetailPage({ params }: { params: { id: string } }) {
  const mr = mergeRequests.find((m) => m.id.toString() === params.id);

  if (!mr) {
    notFound();
  }

  return (
    <>
      <div className="mb-6">
        <Button variant="ghost" asChild>
            <Link href="/dashboard" className="flex items-center gap-2 text-muted-foreground">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
            </Link>
        </Button>
      </div>
      <PageHeader title={mr.title}>
        <MrStatusBadge status={mr.status} />
      </PageHeader>
      
      <div className="flex items-center gap-8 mb-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
                <AvatarImage src={mr.author.avatarUrl} alt={mr.author.name} data-ai-hint="person face" />
                <AvatarFallback>{mr.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <span className="font-semibold text-foreground">Author</span>
                <p>{mr.author.name}</p>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-md font-mono text-xs">
                    <GitPullRequest className="w-3 h-3" />
                    {mr.sourceBranch}
                </span>
                <ArrowLeft className="w-4 h-4" />
                <span className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-md font-mono text-xs">
                    <GitMerge className="w-3 h-3" />
                    {mr.targetBranch}
                </span>
            </div>
        </div>
        <div>
            <span className="font-semibold text-foreground">Project Type</span>
            <p>{mr.projectType}</p>
        </div>
      </div>

      <Tabs defaultValue="review" className="w-full">
        <TabsList>
          <TabsTrigger value="review">AI Review</TabsTrigger>
          <TabsTrigger value="diff">Code Diff</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>
        <TabsContent value="review" className="mt-6">
          <ReviewSection initialReview={mr.review} />
        </TabsContent>
        <TabsContent value="diff" className="mt-6">
          <CodeBlock code={mr.diff} />
        </TabsContent>
        <TabsContent value="comments" className="mt-6">
            <div className="text-center py-12 text-muted-foreground">
                <p>No comments yet.</p>
            </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
