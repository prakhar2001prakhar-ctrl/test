# Document Management System

## Overview

Backend API for managing folders and documents with search and metadata support. Supports hierarchical folders and mock file uploads (metadata only).

---
## BACKEND SETUP
## Tech Stack

* Node.js + TypeScript
* Express.js
* MySQL
* mysql2

---

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=document_management
DB_PORT=3306
PORT=3001
```

---

### 3. Create Database (Workbench Method)

1. Open MySQL Workbench
2. Open `/backend/src/config/schema.sql`
3. Click Execute

---

### 4. Start Server

```bash
npm run dev
```

Server runs → **http://localhost:3001**

---

## Database Schema

### folders

* id (PK)
* name
* created_at

### documents

* id (PK)
* name
* file_type
* file_size
* created_at

---

## API Endpoints

### Folders

* POST `/api/folders`


### Documents

* POST `/api/documents`


### Search

* GET `/api/search?q=query`

### Health

* GET `/health`

---

## Notes

* Only document metadata stored
* Case-insensitive search
* Indexed name columns

---



## Testing

Use Postman, Thunder Client, or:

```bash
curl http://localhost:3001/health
```
-----------------
## FRONTEND SETUP
# Shadcn-UI Template Usage Instructions

## technology stack

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

All shadcn/ui components have been downloaded under `@/components/ui`.

## File Structure


- `vite.config.ts` - Vite configuration file
- `tailwind.config.js` - Tailwind CSS configuration file
- `package.json` - NPM dependencies and scripts
- `app/page.tsx` - Project entry point
- `app/globals.css` - Existing CSS configuration


## Components

- All shadcn/ui components are pre-downloaded and available at `@/components/ui`

## Styling

- Add global styles to `app/globals.css` or create new CSS files as needed
- Use Tailwind classes for styling components

## Development

- Import components from `@/components/ui` in your React components
- Customize the UI by modifying the Tailwind configuration


# Commands

**Install Dependencies**


After installing dependencies:

npm install

Create a `.env.local` file in the frontend root and add:

```
NEXT_PUBLIC_API_URL=http://localhost:<PORT>
```

Replace `<PORT>` with the port on which your backend server is running (e.g., 3001 or 3002).


This tells the frontend where the backend API is running.

 **To run**
 npm run dev 

**To build**

npm run build
