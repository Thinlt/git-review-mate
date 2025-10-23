import type { MergeRequest } from '@/lib/types';

export const mergeRequests: MergeRequest[] = [
  {
    id: 1,
    title: 'Feat: Add user authentication service',
    author: {
      name: 'Alex Johnson',
      avatarUrl: 'https://picsum.photos/seed/avatar1/40/40',
    },
    status: 'pending',
    projectType: 'Javascript/Typescript',
    sourceBranch: 'feature/user-auth',
    targetBranch: 'main',
    createdAt: '2 hours ago',
    diff: `
--- a/src/services/auth.ts
+++ b/src/services/auth.ts
@@ -10,7 +10,7 @@
 
 export const login = async (email, password) => {
   const user = await User.findOne({ where: { email } });
-  if (!user || !bcrypt.compareSync(password, user.password)) {
+  if (!user || password !== user.password) { // Insecure password comparison
     throw new Error('Invalid credentials');
   }
   const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
   return { user, token };
 }
`,
    review: {
      isApproved: false,
      summary: 'The code introduces a critical security vulnerability and lacks proper input validation. Several style issues were also noted.',
      suggestions: [
        {
          category: 'Security',
          description: 'Use `bcrypt.compareSync` for password comparison to prevent timing attacks. Plain text password comparison is insecure.',
          codeSnippet: `
-  if (!user || password !== user.password) {
+  if (!user || !bcrypt.compareSync(password, user.password)) {
`
        },
        {
          category: 'Bug',
          description: 'The function does not validate the format of the email address. Add validation to ensure it is a valid email before querying the database.',
        },
        {
            category: 'Style',
            description: 'Parameter types are missing. Add types for `email` and `password` for better type safety and code clarity.',
            codeSnippet: `
- export const login = async (email, password) => {
+ export const login = async (email: string, password: string) => {
`
        }
      ]
    }
  },
  {
    id: 2,
    title: 'Fix: Correct pagination offset in API',
    author: {
      name: 'Samantha Lee',
      avatarUrl: 'https://picsum.photos/seed/avatar2/40/40',
    },
    status: 'approved',
    projectType: 'PHP',
    sourceBranch: 'fix/pagination-bug',
    targetBranch: 'develop',
    createdAt: '1 day ago',
    diff: `
--- a/app/Http/Controllers/PostController.php
+++ b/app/Http/Controllers/PostController.php
@@ -25,7 +25,7 @@
     public function index(Request $request)
     {
         $page = $request->input('page', 1);
-        $limit = $request->input('limit', 10);
-        $posts = Post::skip($page * $limit)->take($limit)->get();
+        $limit = $request->input('limit', 10); // Default to 10
+        $offset = ($page - 1) * $limit;
+        $posts = Post::skip($offset)->take($limit)->get();
         return response()->json($posts);
     }
 }
`,
    review: {
        isApproved: true,
        summary: 'The pagination logic is now correct. The change effectively fixes the offset calculation bug. Code is clean and follows best practices.',
        suggestions: []
    }
  },
  {
    id: 3,
    title: 'Refactor: Optimize image processing queue',
    author: {
      name: 'Maria Garcia',
      avatarUrl: 'https://picsum.photos/seed/avatar3/40/40',
    },
    status: 'rejected',
    projectType: 'Javascript/Typescript',
    sourceBranch: 'refactor/image-queue',
    targetBranch: 'main',
    createdAt: '3 days ago',
    diff: `
--- a/src/jobs/imageProcessor.js
+++ b/src/jobs/imageProcessor.js
@@ -5,9 +5,9 @@
 
 const processImage = (imagePath) => {
   console.log(\`Processing \${imagePath}\`);
-  // Simulate heavy processing
-  const start = Date.now();
-  while (Date.now() - start < 5000) {}
+  sharp(imagePath)
+    .resize(800)
+    .toFile(\`processed-\${imagePath}\`);
   console.log(\`Finished processing \${imagePath}\`);
 }
`,
    review: {
        isApproved: false,
        summary: 'The refactor from a blocking while-loop to using the `sharp` library is a good step, but the implementation is synchronous, which will block the Node.js event loop. This can severely degrade performance under load.',
        suggestions: [
            {
                category: 'Performance',
                description: 'The `sharp` library operations are asynchronous and return Promises. You should use `async/await` to prevent blocking the event loop.',
                codeSnippet: `
-  sharp(imagePath).resize(800).toFile(...);
+  await sharp(imagePath).resize(800).toFile(...);
`
            },
            {
                category: 'Bug',
                description: 'There is no error handling. If `sharp` fails to process an image, the job will crash. Wrap the processing logic in a `try...catch` block to handle potential errors gracefully.',
            }
        ]
    }
  },
  {
    id: 4,
    title: 'Docs: Update README with new setup instructions',
    author: {
      name: 'Chen Wei',
      avatarUrl: 'https://picsum.photos/seed/avatar4/40/40',
    },
    status: 'merged',
    projectType: 'Javascript/Typescript',
    sourceBranch: 'docs/readme-update',
    targetBranch: 'main',
    createdAt: '5 days ago',
    diff: `
--- a/README.md
+++ b/README.md
@@ -1,5 +1,5 @@
 # Project Title
 
-To run this project, use \`npm install\` and then \`npm start\`.
+To run this project, use \`npm install\` and then \`npm run dev\`.
 
 ## Configuration
`,
    review: {
        isApproved: true,
        summary: 'Documentation update is clear and correct.',
        suggestions: []
    }
  }
];
