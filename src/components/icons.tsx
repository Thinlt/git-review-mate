import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" fill="hsl(var(--primary))" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
      <circle cx="18" cy="14" r="3" fill="hsl(var(--background))" strokeWidth="2" stroke="hsl(var(--accent))"/>
      <path d="M17 13l2 2" stroke="hsl(var(--accent))" strokeWidth="2"/>
    </svg>
  );
}

export function Gitlab(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.1H5.7a.38.38 0 0 0-.22.1.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27 1.09L12 21l9.73-6.62a.74.74 0 0 0 .27-1.09Z" />
        </svg>
    )
}
