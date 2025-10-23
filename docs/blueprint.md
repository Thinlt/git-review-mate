# **App Name**: GitReviewMate

## Core Features:

- Gitlab Event Listener: Receive Git merge request creation events from Gitlab via webhook.
- Code Review Automation: Automatically review the code changes in the merge request based on project type (PHP, Javascript/Typescript) by calling external tool (Gemini).
- Project Adaptation: Adapt to any project structure for reviewing.
- Automatic Approval/Merge: Automatically approve and merge the merge request if the code review is successful according to template parameters and user preferences; otherwise provide specific recommendations on what needs to be changed using an Gemini tool

## Style Guidelines:

- Primary color: Cool blue (#4A90E2) to reflect stability and intelligence.
- Background color: Light blue-gray (#F0F4F8) to ensure readability and reduce eye strain.
- Accent color: Soft purple (#9B51E0) for subtle highlights and action items.
- Body and headline font: 'Inter', a sans-serif, will be used for the body text and headlines for a clean, modern look.
- Code font: 'Source Code Pro' for displaying code snippets.
- Simple, professional icons to represent different aspects of code review (e.g., security, performance, style).
- Subtle animations for loading states and transitions to provide feedback to the user.