# 🏠 DalaliMkononi — Tanzania Real Estate & Rental Management Platform

A modern, broker-free real estate platform connecting tenants, landlords, and agents across Tanzania. Search verified listings, pay rent via mobile money, and manage properties — all in one place.

---

## 🚀 Tech Stack

### Frontend (Current)

| Technology          | Purpose                                   |
| ------------------- | ----------------------------------------- |
| **React 19**        | UI framework                              |
| **TypeScript**      | Type safety                               |
| **TanStack Start**  | File-based routing, SSR, server functions |
| **TanStack Router** | Type-safe routing                         |
| **TanStack Query**  | Server state & caching                    |
| **Vite**            | Build tool & dev server                   |
| **Tailwind CSS v4** | Utility-first CSS                         |
| **Radix UI**        | Accessible headless UI primitives         |
| **Lucide React**    | Icon library                              |
| **Sonner**          | Toast notifications                       |

### Backend (Planned)

| Technology     | Purpose                   |
| -------------- | ------------------------- |
| **Node.js**    | Runtime                   |
| **Express.js** | REST API framework        |
| **PostgreSQL** | Relational database       |
| **Prisma ORM** | Type-safe database client |
| **JWT**        | Authentication tokens     |
| **bcrypt**     | Password hashing          |

---

## 📁 Project Structure

```
DalaliMkononi/
├── public/                    # Static assets
├── scripts/                   # Utility scripts
├── src/
│   ├── router.tsx             # Router factory
│   ├── routeTree.gen.ts       # Auto-generated route tree
│   ├── server.ts              # SSR server entry
│   ├── start.ts               # App entry point
│   ├── styles.css             # Global styles + Tailwind
│   ├── components/
│   │   ├── dalali/
│   │   │   └── DalaliApp.tsx  # Main app component (~3000 lines)
│   │   ├── navigation-bar.tsx # Navigation bar
│   │   └── ui/                # 40+ shadcn/ui components
│   ├── hooks/
│   │   └── use-mobile.tsx     # Mobile detection hook
│   ├── lib/
│   │   ├── app-context.tsx    # Global state, auth, data
│   │   ├── translations.ts    # i18n (English + Swahili)
│   │   ├── utils.ts           # Utility helpers
│   │   └── api/               # Server functions
│   └── routes/                # File-based routes
│       ├── __root.tsx          # Root layout
│       ├── index.tsx           # Home page (/)
│       ├── about.tsx           # About page (/about)
│       ├── agents.tsx          # Agents page (/agents)
│       ├── properties.tsx      # Properties page (/properties)
│       └── auth/
│           ├── login.tsx       # Login page (/auth/login)
│           └── register.tsx    # Register page (/auth/register)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── README.md
```

---

## 🛠 Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/chifie/DalaliMkononi.git
cd DalaliMkononi

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:8080](http://localhost:8080) in your browser.

### Build for Production

```bash
pnpm build
pnpm preview
```

---

## ✨ Features

### 🏡 Property Browsing

- Browse by category: **Houses**, **Apartments**, **Villas**, **Land**, **Commercial**, **Offices**, **Shops**
- Filter by location, price range, and property type
- High-quality image galleries with carousel
- Verified badge on approved listings

### 👤 User Roles

| Role         | Capabilities                                                               |
| ------------ | -------------------------------------------------------------------------- |
| **Tenant**   | Browse properties, book viewings, pay rent via mobile money, view invoices |
| **Landlord** | List properties, manage tenants, generate invoices, track revenue          |
| **Admin**    | System overview, manage users, view all activity                           |

### 🔐 Authentication

- Sign in with email or phone number
- Registration with validation (name, email, phone, password)
- Role selection (tenant / landlord)
- Session persistence (localStorage / sessionStorage)
- "Remember me" support

### 💳 Payments

- Mobile money integration (M-Pesa, Airtel Money, Tigo Pesa, HaloPesa)
- Invoice generation and tracking
- Payment status: paid / overdue / pending

### 🌍 Internationalization

- **English** (default)
- **Swahili** (Tanzania's national language)
- Toggle via language switcher in navbar

### 🎨 UI/UX

- Light / dark mode toggle
- Responsive design (mobile-first)
- Scroll-triggered animations
- Animated counters and hero carousel
- Interactive Tanzania map with city pins
- Toast notifications for actions

### 📱 Mobile-First

- Hamburger menu for mobile navigation
- Touch-friendly property cards
- Mobile money payment flow optimized for phones

---

## 🗄 Backend Architecture (Express + PostgreSQL)

### Planned Directory Structure

```
server/
├── package.json
├── tsconfig.json
├── prisma/
│   └── schema.prisma         # Database schema
├── src/
│   ├── index.ts               # Express app entry
│   ├── config.ts              # Environment config
│   ├── middleware/
│   │   ├── auth.ts            # JWT authentication
│   │   ├── errorHandler.ts    # Global error handler
│   │   └── validate.ts        # Request validation
│   ├── routes/
│   │   ├── auth.routes.ts     # POST /auth/login, /auth/register
│   │   ├── users.routes.ts    # CRUD /users
│   │   ├── properties.routes.ts # CRUD /properties
│   │   ├── invoices.routes.ts # CRUD /invoices
│   │   └── categories.routes.ts # GET /categories
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── users.controller.ts
│   │   ├── properties.controller.ts
│   │   ├── invoices.controller.ts
│   │   └── categories.controller.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── users.service.ts
│   │   ├── properties.service.ts
│   │   └── invoices.service.ts
│   └── utils/
│       ├── jwt.ts             # JWT sign/verify helpers
│       ├── hash.ts            # bcrypt helpers
│       └── prisma.ts          # Prisma client singleton
└── .env                       # DATABASE_URL, JWT_SECRET, PORT
```

### Database Schema (Prisma + PostgreSQL)

```prisma
model User {
  id        String     @id @default(uuid())
  fullName  String
  email     String     @unique
  phone     String     @unique
  password  String
  role      Role       @default(TENANT)
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  properties Property[]
  invoices   Invoice[]
}

model Property {
  id          String       @id @default(uuid())
  title       String
  description String
  location    String
  price       Int
  type        PropertyType
  category    Category
  image       String
  images      String[]
  verified    Boolean      @default(false)
  vacant      Boolean      @default(true)
  amenities   String[]

  landlordId  String
  landlord    User         @relation(fields: [landlordId], references: [id])

  invoices    Invoice[]

  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
}

model Invoice {
  id         String        @id @default(uuid())
  amount     Int
  dueDate    DateTime
  status     InvoiceStatus @default(PENDING)
  cycle      String

  tenantId   String
  tenant     User          @relation(fields: [tenantId], references: [id])
  propertyId String
  property   Property      @relation(fields: [propertyId], references: [id])

  createdAt  DateTime      @default(now())
  updatedAt  DateTime      @updatedAt
}

enum Role          { TENANT LANDLORD ADMIN }
enum PropertyType  { APARTMENT ROOM COMMERCIAL }
enum Category      { HOUSES APARTMENTS VILLAS LAND COMMERCIAL OFFICES SHOPS }
enum InvoiceStatus { PAID OVERDUE PENDING }
```

### API Endpoints

#### Authentication

| Method | Endpoint             | Description       | Auth |
| ------ | -------------------- | ----------------- | ---- |
| `POST` | `/api/auth/register` | Register new user | No   |
| `POST` | `/api/auth/login`    | Login user        | No   |
| `POST` | `/api/auth/logout`   | Logout user       | Yes  |

#### Users

| Method | Endpoint        | Description      | Auth  |
| ------ | --------------- | ---------------- | ----- |
| `GET`  | `/api/users/me` | Get current user | Yes   |
| `PUT`  | `/api/users/me` | Update profile   | Yes   |
| `GET`  | `/api/users`    | List all users   | Admin |

#### Properties

| Method   | Endpoint                          | Description          | Auth     |
| -------- | --------------------------------- | -------------------- | -------- |
| `GET`    | `/api/properties`                 | List all properties  | No       |
| `GET`    | `/api/properties?category=houses` | Filter by category   | No       |
| `GET`    | `/api/properties/:id`             | Get property details | No       |
| `POST`   | `/api/properties`                 | Create property      | Landlord |
| `PUT`    | `/api/properties/:id`             | Update property      | Landlord |
| `DELETE` | `/api/properties/:id`             | Delete property      | Landlord |

#### Invoices

| Method   | Endpoint                | Description        | Auth     |
| -------- | ----------------------- | ------------------ | -------- |
| `GET`    | `/api/invoices`         | List user invoices | Yes      |
| `POST`   | `/api/invoices`         | Create invoice     | Landlord |
| `PUT`    | `/api/invoices/:id/pay` | Pay invoice        | Tenant   |
| `DELETE` | `/api/invoices/:id`     | Delete invoice     | Landlord |

#### Categories

| Method | Endpoint          | Description         | Auth |
| ------ | ----------------- | ------------------- | ---- |
| `GET`  | `/api/categories` | List all categories | No   |

### Environment Variables

```env
# .env
DATABASE_URL="postgresql://user:password@localhost:5432/dalali"
JWT_SECRET="your-secret-key"
PORT=3000
NODE_ENV="development"
```

---

## 🔄 Migration Plan (Frontend -> Full-Stack)

1. **Set up Express server** - Create `server/` directory with TypeScript + Express
2. **Configure PostgreSQL** - Set up database and Prisma schema
3. **Build REST API** - Implement controllers, services, middleware
4. **Create API client** - Add `src/lib/api-client.ts` with fetch wrappers
5. **Replace in-memory state** - Migrate `app-context.tsx` to use API calls via TanStack Query
6. **Add auth middleware** - JWT-based authentication on protected routes
7. **Deploy** - Frontend on Vercel, Backend on Railway/Render, DB on Supabase/Neon

---

## 🧪 Demo Accounts

| Role     | Email             | Password      |
| -------- | ----------------- | ------------- |
| Tenant   | `asha@dalali.tz`  | `tenant123`   |
| Landlord | `juma@dalali.tz`  | `landlord123` |
| Admin    | `admin@dalali.tz` | `admin123`    |

---

## 📜 License

MIT License — see LICENSE file for details.

---

## 👥 Contributors

Built with ❤️ for Tanzania's real estate market.
