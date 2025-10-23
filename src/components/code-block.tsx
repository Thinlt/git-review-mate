'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface CodeBlockProps {
  code: string;
  className?: string;
}

export function CodeBlock({ code, className }: CodeBlockProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(code);
    setHasCopied(true);
    toast({
      title: 'Copied to clipboard',
      description: 'The code snippet has been copied.',
    });
    setTimeout(() => setHasCopied(false), 2000);
  };

  return (
    <div className={cn('relative font-code text-sm p-4 bg-secondary rounded-lg border overflow-x-auto', className)}>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-7 w-7"
        onClick={onCopy}
      >
        {hasCopied ? <Check size={16} /> : <Copy size={16} />}
        <span className="sr-only">Copy code</span>
      </Button>
      <pre><code>{code.trim()}</code></pre>
    </div>
  );
}
