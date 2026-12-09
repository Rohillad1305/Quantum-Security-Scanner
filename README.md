
# 🛡️ Quantum Security Scanner & Migration Advisor

A full-stack cybersecurity platform designed to identify cryptographic risks, assess organizational quantum readiness, analyze cryptographic assets, and generate strategic migration plans toward Post-Quantum Cryptography (PQC).

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
![Docker](https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker)
![Vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Project Objectives](#-project-objectives)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Quantum Risk Assessment](#-quantum-risk-assessment)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Database Configuration](#-database-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [User Roles](#-user-roles)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Security and Limitations](#-security-and-limitations)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 📌 Overview

Quantum computing introduces significant challenges to traditional cryptographic systems, particularly public-key algorithms such as RSA and Elliptic Curve Cryptography (ECC).

Quantum Security Scanner & Migration Advisor is a cybersecurity assessment platform that helps organizations understand their existing cryptographic infrastructure, identify potential quantum-related vulnerabilities, evaluate cryptographic agility, and prepare for migration toward quantum-resistant cryptographic standards.

The platform combines cryptographic asset inventory management, explainable risk scoring, certificate analysis, educational threat simulations, migration planning, and security reporting within a unified dashboard.

---

## 🎯 Project Objectives

- Identify cryptographic assets and algorithms used within organizations.
- Evaluate potential vulnerabilities associated with quantum computing.
- Provide transparent and explainable quantum risk scores.
- Assess organizational post-quantum readiness.
- Analyze digital certificates and cryptographic configurations.
- Recommend suitable post-quantum cryptographic alternatives.
- Generate prioritized cryptographic migration roadmaps.
- Improve awareness of emerging quantum cybersecurity threats.
- Support informed cybersecurity decision-making.

---

## ✨ Features

### 📊 Security Dashboard

- Organizational quantum readiness overview.
- Cryptographic algorithm distribution.
- Quantum risk visualization.
- Crypto-agility scoring.
- Migration progress monitoring.
- Recent security activity.
- Interactive charts and analytical summaries.

### 🗂️ Cryptographic Asset Management

- Create, view, update and delete cryptographic assets.
- Maintain organization-specific asset inventories.
- Record cryptographic algorithms and key sizes.
- Track asset ownership and deployment environments.
- Define asset criticality and exposure levels.
- Classify data sensitivity.
- Monitor migration status.
- View individual cryptographic profiles.

### 🔍 Cryptographic Security Scanner

- Manual assessment of registered cryptographic assets.
- Organization-level and individual asset scanning.
- Configuration and asset data imports.
- Cryptographic algorithm identification.
- Quantum risk classification.
- Explainable security findings.
- Context-aware migration recommendations.
- Historical scan records.

The scanner evaluates registered assets and imported cryptographic information rather than performing unrestricted live network penetration testing.

### 📜 Digital Certificate Analysis

- X.509 certificate parsing.
- Certificate upload and analysis.
- Certificate subject and issuer identification.
- Public-key algorithm identification.
- Key size analysis.
- Signature algorithm inspection.
- Certificate validity information.
- Post-quantum readiness classification.

### ⚛️ Quantum Risk Assessment

- Explainable risk scoring from 0 to 100.
- Algorithm-specific risk evaluation.
- Asset criticality analysis.
- Network exposure classification.
- Data sensitivity assessment.
- Migration complexity evaluation.
- Risk prioritization.
- Mosca's theorem-based risk awareness.
- Context-aware security recommendations.

### 🧠 Quantum Threat Simulator

- Educational explanation of Shor's algorithm.
- Educational explanation of Grover's algorithm.
- Quantum threat modeling.
- Cryptographic infrastructure impact analysis.
- Comparative algorithm vulnerability awareness.
- Infrastructure impact matrix.

The threat simulator is educational and does not execute actual quantum attacks or break cryptographic keys.

### 🔄 Post-Quantum Migration Advisor

- Generate cryptographic migration roadmaps.
- Prioritize migration tasks.
- Track migration progress.
- Simulate migration scenarios.
- Evaluate potential readiness improvements.
- Recommend post-quantum alternatives.
- Manage migration task status.
- Reset migration simulations.

### 📑 Security Reports

- Generate security assessment reports.
- Summarize cryptographic asset risks.
- Document quantum readiness findings.
- Include migration recommendations.
- Generate PDF reports using jsPDF.
- Maintain report records.

### 🏢 Organization Management

- Create and manage organizations.
- Maintain organization-specific assets.
- Manage organizational security information.
- Associate users with organizations.
- Track organization-level security assessments.

### 🔐 Authentication and User Management

- User login and logout.
- JWT-based session management using JOSE.
- Password hashing using bcryptjs.
- Role-based user management.
- Administrator, security analyst and viewer roles.
- User profile and session information.

### 📋 Audit Logs

- Record application security activities.
- Maintain organizational audit history.
- Review recorded user actions.
- Support accountability and security monitoring.

### ⚙️ Application Settings

- Manage application configuration.
- Configure risk assessment settings.
- Demo data initialization.
- Demo environment reset functionality.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| Next.js 15 | Full-stack React framework |
| React 18 | User interface development |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Framer Motion | Animations |
| Recharts | Data visualization |
| Lucide React | Interface icons |
| React Hook Form | Form management |
| React Dropzone | File upload interface |
| Zod | Data validation |

### Backend

| Technology | Purpose |
|------------|---------|
| Next.js Route Handlers | REST API implementation |
| Node.js | Server-side JavaScript runtime |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and modeling |
| JOSE | JWT and session handling |
| bcryptjs | Password hashing |
| Zod | Request validation |

### Security and Data Processing

| Technology | Purpose |
|------------|---------|
| @peculiar/x509 | X.509 certificate parsing |
| Papa Parse | CSV data processing |
| Custom Risk Engine | Quantum risk assessment |
| Custom Migration Engine | PQC migration planning |
| jsPDF | PDF report generation |
| jsPDF AutoTable | PDF table generation |

### Development and Testing

- Docker and Docker Compose
- Vitest
- npm
- Git and GitHub
- PostCSS
- TypeScript Compiler

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Dashboard]
    B --> C[Next.js API Route Handlers]
    C --> D[Authentication and Session Management]
    C --> E[Cryptographic Scanner]
    C --> F[Quantum Risk Engine]
    C --> G[Migration Advisor]
    C --> H[Certificate Parser]
    C --> I[Report Generator]
    E --> F
    F --> G
    C --> J[Prisma ORM]
    J --> K[(PostgreSQL Database)]
```

### Application Workflow

```mermaid
flowchart LR
    A[Register or Import Assets] --> B[Cryptographic Assessment]
    B --> C[Quantum Risk Scoring]
    C --> D[Readiness Assessment]
    D --> E[PQC Recommendations]
    E --> F[Migration Roadmap]
    F --> G[Security Report]
```

---

## ⚛️ Quantum Risk Assessment

The application uses an explainable, rule-based risk assessment engine that calculates a quantum risk score between 0 and 100.

### Risk Score Components

| Risk Factor | Maximum Score |
|-------------|--------------:|
| Cryptographic algorithm risk | 40 |
| Asset criticality | 20 |
| Network exposure | 15 |
| Data sensitivity | 15 |
| Migration complexity | 10 |
| **Total** | **100** |

### Risk Score Formula

```text
Total Risk Score =
    Algorithm Risk Score
  + Asset Criticality Score
  + Exposure Score
  + Data Sensitivity Score
  + Migration Complexity Score
```

The risk engine supports configurable weighting factors and limits the resulting score to the range of 0–100.

### Risk Classification

| Score Range | Risk Level | Indicator |
|-------------|------------|-----------|
| 0–24 | Low | 🟢 |
| 25–49 | Medium | 🟡 |
| 50–74 | High | 🟠 |
| 75–100 | Critical | 🔴 |

These scores represent the application's assessment model rather than independently certified security ratings.

### Cryptographic Algorithm Assessment

The platform evaluates cryptographic algorithms including:

- RSA
- ECC
- ECDSA
- ECDH
- Diffie-Hellman
- AES
- ChaCha20-Poly1305
- SHA-1
- SHA-256
- SHA-384
- SHA-3
- Post-quantum algorithm candidates

### Post-Quantum Cryptography

The migration advisor supports planning toward quantum-resistant cryptographic approaches, including:

| Algorithm | Purpose |
|-----------|---------|
| ML-KEM | Post-quantum key encapsulation |
| ML-DSA | Post-quantum digital signatures |
| SLH-DSA | Hash-based digital signatures |

Recommendations are intended to support migration planning, not automatically replace production cryptographic implementations.

---

## 📁 Project Structure

```text
Quantum-Security-Scanner/
│
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/
│   │   ├── assets/
│   │   ├── audit-logs/
│   │   ├── certificates/
│   │   ├── dashboard/
│   │   ├── migration/
│   │   ├── organizations/
│   │   ├── quantum-risk/
│   │   ├── reports/
│   │   ├── scanner/
│   │   ├── settings/
│   │   ├── threat-simulator/
│   │   ├── users/
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── assets/
│   │   ├── audit-logs/
│   │   ├── auth/
│   │   ├── certificates/
│   │   ├── demo/
│   │   ├── migrations/
│   │   ├── organizations/
│   │   ├── reports/
│   │   ├── scans/
│   │   ├── settings/
│   │   └── users/
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── assets/
│   ├── certificates/
│   ├── dashboard/
│   ├── layout/
│   ├── migration/
│   ├── reports/
│   ├── risk/
│   ├── scanner/
│   ├── threat/
│   └── ui/
│
├── lib/
│   ├── migration/
│   │   ├── migration-engine.ts
│   │   └── roadmap-generator.ts
│   ├── quantum/
│   │   ├── pqc-recommendations.ts
│   │   ├── readiness-score.ts
│   │   ├── risk-engine.ts
│   │   └── threat-model.ts
│   ├── reports/
│   │   └── pdf-generator.ts
│   ├── scanner/
│   │   ├── certificate-parser.ts
│   │   ├── config-parser.ts
│   │   └── scanner.ts
│   ├── utils/
│   ├── auth.ts
│   ├── constants.ts
│   ├── db.ts
│   ├── session.ts
│   └── validations.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── tests/
│   ├── migration.test.ts
│   ├── readiness-score.test.ts
│   ├── risk-engine.test.ts
│   └── scanner.test.ts
│
├── types/
│   ├── ambient.d.ts
│   ├── asset.ts
│   ├── migration.ts
│   ├── organization.ts
│   ├── risk.ts
│   └── scanner.ts
│
├── .env.example
├── .gitignore
├── docker-compose.yml
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Installation

### Prerequisites

Make sure the following software is installed:

- Node.js 20 or later
- npm
- Git
- PostgreSQL
- Docker Desktop (optional)

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Quantum-Security-Scanner.git
cd Quantum-Security-Scanner
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Update the environment variables according to your database configuration.

---

## 🔑 Environment Variables

Create a `.env` file in the root directory.

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/quantum_security_db?schema=public"

AUTH_SECRET="replace_with_a_secure_random_secret"

NEXTAUTH_URL="http://localhost:3000"

NODE_ENV="development"
```

| Variable | Description |
|----------|-------------|
| DATABASE_URL | PostgreSQL database connection string |
| AUTH_SECRET | Secret used for authentication and session security |
| NEXTAUTH_URL | Application URL defined in the environment template |
| NODE_ENV | Application environment |

Generate a secure authentication secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Replace the example authentication secret with the generated value.

Never commit actual `.env` files, production passwords or confidential credentials to GitHub.

---

## 🗄️ Database Configuration

### Option 1: Using Docker

The project includes a Docker Compose configuration for PostgreSQL 16.

Start Docker Desktop and run:

```bash
docker compose up -d
```

Check the database container:

```bash
docker compose ps
```

Default local database configuration:

| Setting | Value |
|---------|-------|
| Database | quantum_security_db |
| Host | localhost |
| Port | 5432 |
| Username | postgres |
| Password | postgres |

These credentials are intended for local development only.

### Option 2: Using Local PostgreSQL

Install PostgreSQL and create a database:

```sql
CREATE DATABASE quantum_security_db;
```

Update `DATABASE_URL` with your PostgreSQL username and password.

### Initialize Prisma

Generate the Prisma client:

```bash
npm run prisma:generate
```

Synchronize the database schema:

```bash
npm run prisma:push
```

Seed the development database:

```bash
npm run prisma:seed
```

Review `prisma/seed.ts` for the demo account configuration and sample data.

### Prisma Studio

Open the database management interface:

```bash
npx prisma studio
```

### Database Models

The database includes entities for:

- Organizations
- Users
- Cryptographic assets
- Cryptographic profiles
- Certificates
- Scans
- Risk assessments
- Risk rules
- Migration plans
- Migration tasks
- Audit logs
- Reports

---

## ▶️ Running the Application

### Development Mode

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

---

## 📡 API Documentation

### Base URL

```text
http://localhost:3000/api
```

The application uses Next.js Route Handlers to implement backend API endpoints.

Authentication and authorization requirements depend on the individual endpoint.

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | End user session |
| GET | `/api/auth/me` | Get current user information |

### Asset Management APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/assets` | Retrieve assets |
| POST | `/api/assets` | Create asset |
| GET | `/api/assets/:id` | Retrieve asset details |
| PUT | `/api/assets/:id` | Update asset |
| DELETE | `/api/assets/:id` | Delete asset |

### Scanner APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/scans` | Retrieve scan records |
| POST | `/api/scans` | Perform asset assessment |
| POST | `/api/scans/import` | Import cryptographic asset data |

### Certificate APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/certificates` | Retrieve certificates |
| POST | `/api/certificates` | Create certificate record |
| POST | `/api/certificates/parse` | Parse certificate information |

### Migration APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/migrations/simulate` | Run migration simulation |
| POST | `/api/migrations/reset` | Reset migration state |
| PUT | `/api/migrations/tasks/:id` | Update migration task |

### Organization APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/organizations` | Retrieve organizations |
| POST | `/api/organizations` | Create organization |
| GET | `/api/organizations/:id` | Retrieve organization details |
| PUT | `/api/organizations/:id` | Update organization |
| DELETE | `/api/organizations/:id` | Delete organization |

### User Management APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Retrieve users |
| POST | `/api/users` | Create user |

### Report APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports` | Retrieve report records |
| POST | `/api/reports` | Create report |

### Audit Log APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/audit-logs` | Retrieve audit records |

### Settings APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/settings` | Retrieve settings |
| POST | `/api/settings` | Update settings |

### Demo APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/demo/seed` | Initialize demonstration data |
| POST | `/api/demo/reset` | Reset demonstration data |

Demo and reset endpoints should be reviewed and appropriately restricted before production deployment.

---

## 👥 User Roles

The database defines three user roles:

| Role | Intended Responsibility |
|------|-------------------------|
| ADMIN | Organization and application administration |
| SECURITY_ANALYST | Cryptographic assessments and migration planning |
| VIEWER | Reviewing security information and assessment results |

Actual permissions are determined by the application's authorization logic.

---

## 🧪 Testing

The project uses Vitest for automated testing.

### Run All Tests

```bash
npm test
```

### Watch Mode

```bash
npm run test:watch
```

### TypeScript Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

### Test Modules

| Test File | Purpose |
|-----------|---------|
| `risk-engine.test.ts` | Quantum risk calculation |
| `readiness-score.test.ts` | Readiness score evaluation |
| `migration.test.ts` | Migration engine behavior |
| `scanner.test.ts` | Cryptographic scanner functionality |

---

## 📜 Available npm Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Generate Prisma client and build application |
| `npm start` | Start production server |
| `npm run lint` | Run linting |
| `npm run typecheck` | Run TypeScript type checking |
| `npm test` | Run automated tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Create and apply development migrations |
| `npm run prisma:push` | Synchronize database schema |
| `npm run prisma:seed` | Seed database |
| `npm run db:push` | Synchronize database schema |

---

## 🌐 Deployment

### Recommended Hosting Platforms

- Vercel
- Railway
- Render
- Node.js-compatible cloud hosting

### PostgreSQL Hosting Options

- Neon
- Supabase
- Railway PostgreSQL
- Managed PostgreSQL services

### Deployment Configuration

| Setting | Value |
|---------|-------|
| Framework | Next.js |
| Root Directory | Project root |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Start Command | `npm start` |

### Deployment Steps

1. Push the project to GitHub.
2. Connect the repository to your hosting provider.
3. Configure a PostgreSQL database.
4. Add production environment variables.
5. Initialize the production database using a reviewed schema deployment process.
6. Build and deploy the application.
7. Verify authentication, authorization and database connectivity.

Use a strong authentication secret and HTTPS in production.

The included Docker Compose file provisions PostgreSQL only; it does not containerize the entire Next.js application.

---

## 🔒 Security and Limitations

### Security Mechanisms

- Password hashing using bcryptjs.
- JWT-based session management.
- Role-based user model.
- Request and data validation.
- Organization-associated database records.
- Audit logging.
- Environment-based configuration.

### Security Best Practices

- Never commit `.env` files.
- Use strong authentication secrets.
- Replace default database passwords in production.
- Enable HTTPS.
- Review authorization on every protected endpoint.
- Restrict access to demo and reset endpoints.
- Validate imported files.
- Keep dependencies updated.
- Maintain secure database backups.
- Use only authorized cryptographic asset information.

### Project Limitations

- Risk scores are based on an application-defined assessment model.
- The scanner evaluates registered and imported cryptographic information.
- Threat simulations are educational.
- Migration simulations do not automatically modify production cryptographic systems.
- PQC recommendations do not guarantee regulatory compliance.
- The platform does not certify an organization as quantum-safe.
- Production use requires additional security review and validation.

---

## 📚 Educational Concepts

The project explores several important cybersecurity and quantum computing concepts:

### Shor's Algorithm

A quantum algorithm that can theoretically solve integer factorization and discrete logarithm problems efficiently on a sufficiently capable quantum computer, threatening traditional public-key cryptography.

### Grover's Algorithm

A quantum search algorithm that provides a quadratic speedup for unstructured search, affecting the effective security margin of symmetric cryptography.

### Harvest Now, Decrypt Later

A threat model in which encrypted information is collected today for potential decryption using future cryptographic capabilities.

### Mosca's Theorem

A framework for understanding quantum migration urgency based on the required confidentiality lifetime of data, migration duration and estimated time until a relevant quantum threat.

### Cryptographic Agility

The ability of an organization to replace or upgrade cryptographic algorithms and protocols without major infrastructure disruption.

### Post-Quantum Cryptography

Cryptographic algorithms designed to resist known attacks from both classical and quantum computers.

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- Authorized network-based cryptographic asset discovery.
- Automated TLS endpoint inventory.
- Software Bill of Materials integration.
- Cryptographic Bill of Materials generation.
- Cloud infrastructure integration.
- Continuous certificate monitoring.
- Advanced compliance assessment.
- Automated security notifications.
- Integration with SIEM platforms.
- Enterprise single sign-on.
- Multi-factor authentication.
- Advanced migration cost estimation.
- Integration with post-quantum cryptographic libraries.
- Historical risk trend analysis.

---

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push your branch.

```bash
git push origin feature/new-feature
```

5. Open a pull request.

---

## 📄 License

A standalone license file is not currently included in the project.

Contact the repository owner for permission regarding reuse, modification and distribution until a license is added.

---

## 👨‍💻 Author

**Rohil Lad**

Full-Stack Development | Cybersecurity | Quantum Security | Web Development

[![GitHub](https://img.shields.io/badge/GitHub-Rohillad1305-181717?logo=github)](https://github.com/Rohillad1305)

---

## 🙏 Acknowledgements

- National Institute of Standards and Technology (NIST)
- Post-Quantum Cryptography research community
- Next.js
- React
- TypeScript
- PostgreSQL
- Prisma
- Tailwind CSS
- Docker
- Open-source developer community

---

## ⚠️ Disclaimer

This project is intended for educational, research and defensive cybersecurity assessment purposes.

Use this application only with authorized systems, certificates and cryptographic asset information.

The application provides advisory risk assessments and migration recommendations and should not be considered a substitute for professional cryptographic audits, penetration testing or formal compliance certification.

---

## ⭐ Support

If you find this project useful, please consider giving the repository a star.

Your feedback, suggestions and contributions are appreciated.

---

**Built with ❤️ by Rohil Lad.**

**Preparing Today's Infrastructure for Tomorrow's Quantum Threats.**
