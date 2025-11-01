# 📋 Task Master - Smart Task Management System

![App Preview](https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=300&fit=crop&auto=format)

A modern, feature-rich task management application built with Next.js 16 and Cosmic CMS. Organize your life with intelligent task tracking, priority management, and deadline monitoring.

## ✨ Features

- **Comprehensive Task Management** - Create, edit, and delete tasks with full metadata support
- **Smart Filtering** - Filter by completion status, priority level, and category
- **Priority System** - Four-level priority classification (Urgent, High, Medium, Low)
- **Category Organization** - Organize across Work, Personal, Shopping, Health, and Project categories
- **Deadline Tracking** - Visual indicators for approaching and overdue tasks
- **Responsive Design** - Fully responsive interface optimized for desktop and mobile
- **Real-time Updates** - Instant synchronization with Cosmic CMS
- **TypeScript Safety** - Complete type safety with strict TypeScript configuration
- **Modern UI** - Clean, professional interface with smooth animations

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69064694271316ad9f4d03f9&clone_repository=690647fd271316ad9f4d0413)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a company website with services, team members, testimonials, and case studies
TASK MANAGER
 Create a web-based task management system using JavaScript,allowing users to add, edit, and delete tasks with deadlines.
 Key Features:
• Users can add tasks with a title, description,
and due date.
• Mark tasks as complete/incomplete and filter
tasks accordingly.
• Use local storage to save tasks persistently.
• Implement a reminder feature for approaching
deadlines.
• Design a clean and responsive UI
with HTML & CSS."

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a company website with services, team members, testimonials, and case studies
TASK MANAGER
 Create a web-based task management system using JavaScript,allowing users to add, edit, and delete tasks with deadlines.
 Key Features:
• Users can add tasks with a title, description,
and due date.
• Mark tasks as complete/incomplete and filter
tasks accordingly.
• Use local storage to save tasks persistently.
• Implement a reminder feature for approaching
deadlines.
• Design a clean and responsive UI
with HTML & CSS.', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **Lucide React** - Modern icon library
- **Date-fns** - Date manipulation and formatting

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- A Cosmic account and bucket
- Cosmic API keys (automatically configured)

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. The application is pre-configured with your Cosmic credentials

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📚 Cosmic SDK Examples

### Fetching All Tasks

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: tasks } = await cosmic.objects
  .find({ type: 'tasks' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Creating a New Task

```typescript
await cosmic.objects.insertOne({
  type: 'tasks',
  title: 'Complete project proposal',
  metadata: {
    title: 'Complete project proposal',
    description: 'Finalize Q1 proposal with budget estimates',
    due_date: '2025-01-15',
    completed: false,
    priority: {
      key: 'high',
      value: 'High'
    },
    category: {
      key: 'work',
      value: 'Work'
    }
  }
})
```

### Updating Task Status

```typescript
await cosmic.objects.updateOne(taskId, {
  metadata: {
    completed: true
  }
})
```

### Deleting a Task

```typescript
await cosmic.objects.deleteOne(taskId)
```

## 🎨 Cosmic CMS Integration

This application uses Cosmic CMS to manage all task data with the following content model:

**Tasks Object Type:**
- **Title** (text, required) - Task name or title
- **Description** (textarea) - Detailed description
- **Due Date** (date, required) - Completion deadline
- **Completed** (switch) - Task completion status
- **Priority** (select-dropdown) - Low, Medium, High, Urgent
- **Category** (select-dropdown) - Work, Personal, Shopping, Health, Project

All task operations are performed through the Cosmic SDK with proper error handling and type safety.

## 🚀 Deployment Options

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

The application is optimized for Vercel deployment with automatic environment variable configuration.

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

Compatible with Netlify's serverless functions and automatic deployments.

### Environment Variables

The following environment variables are automatically configured:

- `COSMIC_BUCKET_SLUG` - Your Cosmic bucket identifier
- `COSMIC_READ_KEY` - Read access key for fetching content
- `COSMIC_WRITE_KEY` - Write access key for creating/updating content

For local development, these are pre-configured. For production deployment, ensure these variables are set in your hosting platform's dashboard.

## 📖 Project Structure

```
task-master/
├── app/
│   ├── api/           # API routes for task operations
│   ├── tasks/         # Task management pages
│   ├── layout.tsx     # Root layout with navigation
│   └── page.tsx       # Home dashboard page
├── components/        # Reusable React components
├── lib/              # Utility functions and Cosmic client
├── types.ts          # TypeScript type definitions
└── public/           # Static assets
```

## 🎯 Key Features Explained

### Smart Filtering
Filter tasks by multiple criteria simultaneously - completion status, priority level, and category. The filter state persists across sessions for convenience.

### Priority Management
Four distinct priority levels with color-coded visual indicators help you focus on what matters most. Urgent tasks are highlighted in red, high in orange, medium in blue, and low in green.

### Deadline Tracking
Visual cues indicate task urgency based on due dates. Tasks due today are highlighted, approaching deadlines show a warning, and overdue tasks are clearly marked.

### Responsive Design
Fully responsive interface that adapts seamlessly from large desktop screens to mobile devices, with an optimized mobile navigation experience.

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com) - The Headless CMS for modern applications

<!-- README_END -->