<div align="center">

# CSV Studio

**Client-side CSV viewer, editor, and converter that processes data locally without server uploads**

![React](https://img.shields.io/badge/React-333?style=flat-square) ![PapaParse](https://img.shields.io/badge/PapaParse-333?style=flat-square) ![SheetJS (xlsx)](https://img.shields.io/badge/SheetJS%20(xlsx)-333?style=flat-square) ![js-yaml](https://img.shields.io/badge/js--yaml-333?style=flat-square) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-13%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Data analysts need to quickly view, edit, and convert CSV files without Excel or cloud uploads for privacy

## Who Is This For?

Data analysts, developers, and marketing professionals


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Drag-and-drop CSV parsing with PapaParse**
- **Inline cell editing with validation**
- **Convert to JSON, Excel, or YAML formats**
- **Filter and sort columns with search**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React | Core dependency |
| PapaParse | Core dependency |
| SheetJS (xlsx) | Core dependency |
| js-yaml | Core dependency |
| Tailwind CSS | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-csv-studio.git
cd mvp-csv-studio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. Drag-and-drop CSV parsing with PapaParse**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Inline cell editing with validation**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Convert to JSON, Excel, or YAML formats**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ⚠️ Needs attention |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 13/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
