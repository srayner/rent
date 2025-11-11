# Rental Income Tracker

A modern web application to track rental income, management expenses, and other costs for your rental property.

## Features

- **Transaction Management**: Record rental income, management costs, and other expenses
- **Automatic Calculations**: Net income is automatically calculated (income - costs)
- **Year Selector**: Filter transactions by accounting year
- **Summary Dashboard**: View yearly totals with visual cards
- **Charts**: Monthly income overview with bar charts
- **Clean & Modern UI**: Built with Next.js, Tailwind CSS, and shadcn/ui

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, React
- **UI**: Tailwind CSS, shadcn/ui components
- **Database**: MySQL with Prisma ORM
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts

## Prerequisites

- Node.js 18+ (you currently have 18.19.1, may need to upgrade for latest Next.js)
- MySQL database

## Setup Instructions

### 1. Database Setup

Create a MySQL database for the application:

```bash
mysql -u root -p
CREATE DATABASE rental_tracker;
EXIT;
```

### 2. Environment Configuration

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and update the DATABASE_URL with your MySQL credentials:

```
DATABASE_URL="mysql://USERNAME:PASSWORD@localhost:3306/rental_tracker"
```

Replace `USERNAME` and `PASSWORD` with your MySQL credentials.

### 3. Database Migration

Run Prisma migrations to create the database tables:

```bash
npx prisma migrate dev --name init
```

This will create the `Transaction` table in your database.

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Select Year**: Use the year dropdown in the header to filter transactions by accounting year
2. **Add Transaction**: Fill in the form on the left to add a new transaction
   - Date: Transaction date
   - Rental Income: Income received from rent
   - Management Costs: Property management fees
   - Other Costs: Any other expenses (repairs, taxes, etc.)
   - Description: Optional notes
3. **View Summary**: See yearly totals in the dashboard cards
4. **View Chart**: Monthly breakdown visualization
5. **Manage Transactions**: View all transactions in the table, delete as needed

## Database Schema

```prisma
model Transaction {
  id               Int      @id @default(autoincrement())
  date             DateTime
  rentalIncome     Decimal  @db.Decimal(10, 2)
  managementCosts  Decimal  @db.Decimal(10, 2)
  otherCosts       Decimal  @db.Decimal(10, 2)
  netIncome        Decimal  @db.Decimal(10, 2)
  description      String?  @db.Text
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

## API Routes

- `GET /api/transactions?year={year}` - Get all transactions (filtered by year)
- `POST /api/transactions` - Create a new transaction
- `PUT /api/transactions/{id}` - Update a transaction
- `DELETE /api/transactions/{id}` - Delete a transaction
- `GET /api/transactions/summary?year={year}` - Get yearly summary totals

## Project Structure

```
/app
  /api
    /transactions      # API routes for CRUD operations
  globals.css          # Global styles
  layout.tsx           # Root layout
  page.tsx             # Main dashboard page
/components
  /ui                  # Reusable UI components (shadcn/ui)
  income-chart.tsx     # Chart component
  summary-cards.tsx    # Summary dashboard cards
  transaction-form.tsx # Transaction form
  transactions-table.tsx # Transactions table
/lib
  prisma.ts            # Prisma client singleton
  utils.ts             # Utility functions
  validations.ts       # Zod schemas
/prisma
  schema.prisma        # Database schema
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply new migration

## License

MIT
