import { mergeRequests } from "@/lib/data";
import { MrCard } from "@/components/dashboard/mr-card";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Merge Requests"
        description="Automated reviews for recent merge requests."
      >
        <Button>
            <Plus className="w-4 h-4 mr-2" />
            Trigger Review
        </Button>
      </PageHeader>
      
      <div className="grid grid-cols-1 gap-6">
        {mergeRequests.map((mr) => (
          <MrCard key={mr.id} mr={mr} />
        ))}
      </div>
    </>
  );
}
