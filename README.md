# REZ Technologies | Full-Service Tech Agency

**Design. Develop. Deliver. — Building Digital Experiences for Tomorrow**

REZ Technologies is a full-service tech agency specializing in Web Development, Mobile App Development, UI/UX Design, Web3, Blockchain, and Game Development. 

This repository contains the source code for the official REZ Technologies website ([reztechnologies.com](https://reztechnologies.com)), a modern, responsive web application built with [Next.js](https://nextjs.org/), leveraging the power of React 19 and a robust ecosystem of tools. It features a rich, dynamic user interface powered by [Tailwind CSS](https://tailwindcss.com/) and [Framer Motion](https://www.framer.com/motion/), with accessible, high-quality UI components integrated from [shadcn/ui](https://ui.shadcn.com/) (built on Radix UI).

## Features

- **Next.js**: Utilizing the latest features including the App Router for optimal performance, routing, and SEO.
- **Tailwind CSS v4**: Utility-first CSS framework for rapid UI development and precise styling.
- **Framer Motion**: Declarative animations and transitions for a highly interactive and engaging user experience.
- **shadcn/ui & Radix UI**: Accessible, customizable UI primitives and complex components.
- **React Hook Form & Zod**: Robust form state management and schema-based data validation.
- **TypeScript**: End-to-end type safety for a reliable and maintainable codebase.

## Prerequisites

Before running the project, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v22 or later recommended)
- [pnpm](https://pnpm.io/) (used as the package manager)

## Getting Started

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Start the development server**:
   ```bash
   pnpm dev
   ```

3. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser to see the application running.

## Available Scripts

- `pnpm dev`: Runs the application in development mode with Hot Module Replacement.
- `pnpm build`: Builds the application for production deployment.
- `pnpm start`: Starts the production server (requires `pnpm build` to be run first).
- `pnpm lint`: Runs ESLint to analyze the code and catch potential issues.

## Project Structure

- `app/`: Next.js App Router source files (pages, layouts, and API routes).
- `components/`: Reusable UI components, including the customized shadcn/ui components.
- `lib/`: Utility functions, shared logic, and configurations.
- `public/`: Static assets such as images, fonts, and icons.

## Deployment

The application is optimized for deployment on [Vercel](https://vercel.com/), the platform built by the creators of Next.js. You can deploy it seamlessly by importing the repository into Vercel. For other hosting providers, you can use the output from the `pnpm build` command.
# rez-agency
