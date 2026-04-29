# 🚀 PokiGo | Professional Pokémon Companion

**PokiGo** is a high-performance, responsive web application designed for trainers to explore and manage Pokémon data in real-time. Built with **React** and **Tailwind CSS**, it features a bold "Neobrutalist" aesthetic and a scalable architecture optimized for the modern web.

---

## 📸 Preview

_A modern, interactive Pokédex experience with seamless transitions and high-fidelity artwork._

## ✨ Core Features

- **Real-time Data Fetching:** Deep integration with the [PokéAPI](https://pokeapi.co/) to provide data on over 1,000+ species.
- **Professional Routing:** Implements **React Router v6 Data APIs** (`createBrowserRouter`) for high-speed navigation and better performance.
- **Dynamic UI:** Custom-built stat visualization bars, official artwork integration, and responsive layouts.
- **Neobrutalist Design:** A unique, high-contrast visual style using custom Tailwind CSS shadows and typography.
- **Coming Soon: Poké-Cart:** A specialized team-builder feature allowing users to "Catch" Pokémon and save them to a persistent cart for team planning.

## 🛠️ Tech Stack

| Tool                | Usage                                   |
| :------------------ | :-------------------------------------- |
| **React 18**        | Frontend Library                        |
| **Vite**            | Fast Next-Generation Frontend Tooling   |
| **Tailwind CSS**    | Utility-First Styling & Design System   |
| **React Router v6** | Centralized Routing & Layout Management |
| **PokéAPI**         | RESTful API for Pokémon Data            |

## 📂 Project Architecture

The project follows a **Separation of Concerns (SoC)** principle to ensure the codebase remains maintainable as it grows:

```text
src/
├── components/   # Atomic UI elements (Navbar, PokemonCard, etc.)
├── layouts/      # Global shells (RootLayout with <Outlet />)
├── pages/        # Route-specific views (Home, About, Contact, Pokinfo)
├── routes.jsx    # Centralized "Traffic Controller" for application logic
├── App.jsx       # Clean entry point utilizing RouterProvider
└── main.jsx      # Application mounting and global styles
```
