# Invoice Management System

A Node.js backend application for creating and managing invoices with built-in validation and UBL XML conversion capabilities.

## Features

- Create invoices with supplier and customer information
- Automatic invoice ID generation
- Date validation for invoice periods
- Item quantity and pricing management
- JSON-based data persistence
- **UBL XML conversion** - Convert invoices to Universal Business Language (UBL) XML format for standardized business document exchange

## Prerequisites

### Local Development
- Node.js (v14 or higher recommended)
- JDK 17 (required for UBL XML validation)

### Docker (Recommended)
- Docker
- Docker Compose (optional)

## Installation & Setup

### Option 1: Using Docker (Recommended)

1. Clone the repository
2. Build and run with Docker:

```bash
docker-compose up --build
```

Or using Docker directly:

```bash
docker build -t invoice-system .
docker run -p 5000:5000 invoice-system
```

### Option 2: Local Development

1. Clone the repository

2. Install JDK if you don't have it:

```bash
sudo apt update
sudo apt install openjdk-17-jdk -y
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

The server will start on the port specified in your `config.json` (default: `http://127.0.0.1:5000`)

## API Endpoints

### Create Invoice

**POST** `/create-invoice`

Creates a new invoice with validation.

**Request Body:**
```json
{
  "invoiceName": "string",
  "startDate": "Date",
  "endDate": "Date",
  "suppName": "string",
  "custName": "string",
  "itemName": "string",
  "numItems": "number",
  "itemPrice": "number"
}
```

**Response:**
```json
{
  "invoiceId": "string"
}
```

**Validation Rules:**
- Start date must be before or on the issue date
- End date must be after or on the issue date
- Start date must be before the end date
- Number of items must be >= 0
- Item price must be >= $0

## Testing

Run the test suite:

```bash
npm test
```

## Project Structure

```
src/
├── data.ts           # Data persistence functions
├── dataStore.json    # JSON data storage
├── invoice.ts        # Invoice creation logic
├── other.ts          # Utility functions (ID generation, data clearing)
├── server.ts         # Express server setup
├── types.ts          # TypeScript type definitions
└── tests/            # Test files
    ├── createInvoice.test.ts
    ├── server.test.js
    └── testHelper.ts
```

## Data Storage

Invoice data is persisted in `src/dataStore.json`. Each invoice includes:
- Unique invoice ID
- Invoice name
- Issue date (auto-generated)
- Start and end dates
- Supplier and customer names
- Item details (name, quantity, price)
- Calculated payable amount