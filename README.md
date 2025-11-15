# Pet Management Site

A web application for managing your pets' information, including basic details, photos, and important dates.

## Technologies

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components

## Features

- User authentication (Sign Up / Sign In / Sign Out)
- Add, view, edit, and delete pets
- Upload pet photos (JPEG/PNG, max 20MB)
- Automatic age calculation
- Responsive design

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Build

```bash
npm run build
```

### Production Server

```bash
npm start
```

## Project Structure

```
pet-management/
├── app/
│   ├── add-pet/          # Add new pet page
│   ├── my-pets/          # Pet list page
│   ├── pet/[id]/         # Pet detail page
│   │   └── edit/         # Pet edit page
│   ├── signin/           # Sign in page
│   ├── signup/           # Sign up page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page (redirects to signup)
├── components/
│   ├── ui/               # UI components (Button, Input, Label, Select)
│   ├── auth-layout.tsx   # Authenticated layout wrapper
│   └── header.tsx        # Header component
├── lib/
│   ├── auth.ts           # Authentication & data storage
│   └── utils.ts          # Utility functions
└── public/               # Static files

```

## Data Storage

This application uses browser localStorage for data persistence. All user accounts and pet information are stored locally in the browser.

## Usage

1. Sign up with an email and password
2. Sign in to your account
3. Add pets with their information
4. View, edit, or delete pet details
5. Upload pet photos (optional)

## License

ISC
