# DASCA Website
## Data Science Association – Ramdeobaba University

This repository contains the official DASCA website built using Next.js and Tailwind CSS. The project follows a structured team workflow for clean and safe collaboration.

## TECH STACK

- **Next.js (JavaScript)**
- **Tailwind CSS**
- **Git & GitHub**

## REPOSITORY ACCESS

This repository is private. Only members added to the DASCA GitHub organization/repository can access it. Please accept the GitHub invite before proceeding.

## ONE-TIME SETUP

1. Clone the repository:

```bash
git clone https://github.com/DascaRBU/Dasca-webiste.git
cd Dasca-webiste
```

2. Install dependencies:

```bash
npm install
```

All required packages are already defined in `package.json`.

3. Switch to development branch:

```bash
git checkout dev
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application at:
[http://localhost:3000](http://localhost:3000)

## BRANCH WORKFLOW (IMPORTANT)

We follow a **feature → dev → main** workflow.

- **main**: Stable / production-ready code (protected)
- **dev**: Integration branch for completed features
- **feature/**: Individual working branches for each feature

**Do NOT push directly to `main` or `dev`.**

## HOW TO WORK ON A FEATURE

1. Create a new feature branch:

```bash
git checkout dev
git pull
git checkout -b feature/<feature-name>
```

Examples:
- `feature/navbar`
- `feature/footer`
- `feature/about-page`

2. Work and commit your changes:

```bash
git add .
git commit -m "Add navbar component"
```

3. Push your branch:

```bash
git push origin feature/<feature-name>
```

4. Create a Pull Request:
Create a Pull Request from your feature branch to `dev`. The project lead will review and merge the changes.

## CONTRIBUTION RULES

- Do not push directly to `main`
- Do not push directly to `dev`
- Always work on your own feature branch
- One feature = one branch = one Pull Request
- Follow the existing project structure

## NOTES

- `node_modules` is intentionally not included in the repository
- Always run `npm install` after cloning
- If you face issues, ask before making major changes
