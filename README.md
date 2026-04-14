# Aegis Cybersecurity Dashboard Design

A modern, interactive landing page and live simulation dashboard for an AI-agent cybersecurity product concept.

This project showcases:
- A complete marketing-style one-page experience
- A real-time simulated security dashboard
- Agent status monitoring, threat detection, and quarantine flow demos
- Audit log and blockchain-style audit block visualization

## Tech Stack

- React 19
- TypeScript
- Vite 7
- Tailwind CSS 4
- Lucide React (icons)
- `vite-plugin-singlefile` (single-file build output)

## Getting Started

## 1) Install dependencies

Using npm:

```bash
npm install
```

Or using Bun:

```bash
bun install
```

## 2) Start development server

```bash
npm run dev
```

Then open the local URL shown in your terminal.

## 3) Build for production

```bash
npm run build
```

## 4) Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev`: Start Vite dev server
- `npm run build`: Create production build
- `npm run preview`: Preview built output locally

## Project Structure

```text
src/
  App.tsx                    # Main page composition
  main.tsx                   # App bootstrap
  types.ts                   # Shared simulation types
  components/                # Landing + dashboard UI sections
  hooks/
    useSimulation.ts         # Live simulation state and attack flow
  utils/
    cn.ts                    # Class name utility helper
```

## Simulation Behavior (Demo)

The dashboard simulates a security lifecycle for AI agents:
1. Detection of suspicious behavior
2. Analysis and risk score spike
3. Blocking of unsafe action
4. Agent quarantine
5. Recovery and system restoration

This behavior is implemented in the `useSimulation` hook and is intended for UI demonstration purposes.

## Notes

- This is a front-end concept/demo project (no backend/API required).
- The app uses a dark visual style and animated status updates to communicate real-time security posture.

## License

No license file is currently included. Add one if you plan to distribute this project publicly.