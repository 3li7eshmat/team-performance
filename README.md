# Gamified Agent Dashboard

A Next.js application for tracking and gamifying agent performance metrics.

## Features
- **Leaderboard**: Real-time ranking of agents based on performance.
- **User Journey**: Visual progress tracking for individual agents.
- **Admin Dashboard**: Management interface for updating metrics.
- **Authentication**: Secure login system (Username-only for simplicity).

## Prerequisites
- Node.js installed
- Git installed (for version control and deployment)

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Initialize Database**
    ```bash
    # Push the schema to the database
    npx prisma db push

    # Seed the database with initial users
    node prisma/seed.js
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deployment (Vercel)

This project is optimized for deployment on [Vercel](https://vercel.com).

### 1. Install Git
If you haven't already, download and install Git from [git-scm.com](https://git-scm.com/downloads).

### 2. Push to GitHub
Run these commands in your terminal to upload your code:

```bash
# Initialize Git
git init
git add .
git commit -m "Initial commit"

# Link to GitHub (Replace YOUR_USERNAME with your actual GitHub username)
# Create a new repository on GitHub.com first!
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gamified-agent-dashboard.git
git push -u origin main
```

### 3. Deploy
1.  Go to [Vercel](https://vercel.com) and log in.
2.  Click **Add New Project**.
3.  Import your `gamified-agent-dashboard` repository.
4.  Click **Deploy**.

### ⚠️ Important Note: Database
This project currently uses **SQLite**, which is a local file-based database. 
**On Vercel, SQLite data does not persist.** This means your database will reset every time the server restarts.

**For a production-ready live site**, you should switch to a cloud database like **Vercel Postgres** or **Neon**.
