# DME/HME Prior Authorization Automation UI

A modern, demo-ready web application for managing DME/HME Prior Authorization and Eligibility workflows.

## Features

- **Case Management**: Create and manage prior authorization cases
- **Document Ingestion**: Upload, classify, and extract data from documents using AI
- **Eligibility Verification**: Automated eligibility checks with payer integration
- **Prior Authorization**: Submit and track PA requests with automated status monitoring
- **Payment Responsibility**: Calculate and allocate payment responsibility across payers
- **Workflow Tracking**: Visual progress tracking through all workflow steps

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React (icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page components
├── types/         # TypeScript type definitions
├── App.tsx        # Main app component with routing
├── main.tsx       # Application entry point
└── index.css      # Global styles and Tailwind directives
```

## Demo Features

The application includes mock data and demo functionality for:

1. **Dashboard**: Overview of all cases with statistics
2. **Case Creation**: Form to create new cases with patient, insurance, and device information
3. **Case Detail**: Detailed view of a case with workflow progress
4. **Document Ingestion**: Upload and process documents with AI classification
5. **Eligibility Verification**: Check patient eligibility and coverage
6. **Prior Authorization**: Submit and track PA requests
7. **Payment Responsibility**: View payment allocation and payer hierarchy

## Workflow Steps

1. Sales Order Case Creation
2. Document Ingestion & Understanding
3. Eligibility Verification
4. Prior Authorization Requirement Detection
5. Prior Authorization Submission & Tracking
6. Denial or Pending Status Handling
7. Payment Responsibility Attribution
8. Rework and Resubmission

## License

MIT
