'use client';

import { useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { CodeBlock } from '@/components/code-block';
import type { Review } from '@/lib/types';
import { ArrowRight, Bot, CheckCircle2, Gauge, Loader2, Paintbrush, ShieldCheck, ThumbsUp, XCircle } from 'lucide-react';

type ReviewSectionProps = {
  initialReview?: Review;
};

const categoryIcons = {
    Security: <ShieldCheck className="w-5 h-5 text-red-500" />,
    Performance: <Gauge className="w-5 h-5 text-blue-500" />,
    Style: <Paintbrush className="w-5 h-5 text-purple-500" />,
    Bug: <XCircle className="w-5 h-5 text-orange-500" />,
};

export function ReviewSection({ initialReview }: ReviewSectionProps) {
  const [review, setReview] = useState<Review | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const handleStartReview = () => {
    setIsStarted(true);
    setIsLoading(true);
    setTimeout(() => {
      setReview(initialReview);
      setIsLoading(false);
    }, 2500);
  };

  if (!isStarted) {
    return (
        <Card className="text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                    <Bot className="w-6 h-6"/> AI Code Review
                </CardTitle>
                <CardDescription>
                    Automatically check for bugs, security vulnerabilities, and style issues.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button size="lg" onClick={handleStartReview}>
                    Start AI Review <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" /> 
                    Review in Progress...
                </CardTitle>
                <CardDescription>
                    Our AI is analyzing the code changes. This may take a moment.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <Skeleton className="h-24 w-full" />
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </CardContent>
        </Card>
    );
  }

  if (!review) return null;

  if (review.isApproved) {
    return (
        <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <AlertTitle className="text-lg font-semibold text-green-800 dark:text-green-300">
                Review Approved
            </AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
                {review.summary}
                <div className="mt-4">
                    <Button variant="default" className="bg-green-600 hover:bg-green-700 text-white">
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        Approve & Merge
                    </Button>
                </div>
            </AlertDescription>
        </Alert>
    );
  }

  return (
    <Card className="border-yellow-200 dark:border-yellow-800/80 bg-yellow-50/50 dark:bg-yellow-950/50">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-yellow-300">
                <XCircle className="w-6 h-6" />
                Changes Requested
            </CardTitle>
            <CardDescription className="text-yellow-700 dark:text-yellow-400">
                {review.summary}
            </CardDescription>
        </CardHeader>
        <CardContent>
            <h3 className="mb-4 text-lg font-semibold">Suggestions</h3>
            <Accordion type="multiple" className="space-y-3">
            {review.suggestions.map((suggestion, index) => (
                <AccordionItem value={`item-${index}`} key={index} className="bg-background border rounded-lg">
                    <AccordionTrigger className="px-4 hover:no-underline">
                        <div className="flex items-center gap-3">
                            {categoryIcons[suggestion.category]}
                            <span className="font-semibold">{suggestion.category}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4">
                        <p className="mb-4 text-muted-foreground">{suggestion.description}</p>
                        {suggestion.codeSnippet && (
                            <CodeBlock code={suggestion.codeSnippet} />
                        )}
                    </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
        </CardContent>
    </Card>
  );
}
