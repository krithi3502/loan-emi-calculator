# Loan EMI Calculator

A responsive React + Vite web app that estimates a loan's monthly EMI, total interest, and total repayment.

## Features

- Inputs for loan amount, annual interest rate, and tenure in years
- Input validation with clear inline error messages
- EMI calculation using the standard reducing-balance formula
- Handles a 0% interest rate
- Displays monthly EMI, total interest, and total payment in Indian Rupees
- Responsive layout and accessible form labels / result announcements

## Run locally

1. Install Node.js (18 or later).
2. In this project folder, install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Calculation

For a monthly interest rate `r`, principal `P`, and number of monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

The annual interest rate is converted to a monthly rate (`annual rate / 12 / 100`), and tenure in years is converted to months (`years × 12`). When the rate is 0%, EMI is `P / n`.

## Validation rules

- Loan amount: greater than ₹0 and at most ₹1,00,00,00,000
- Annual interest rate: from 0% to 100%
- Tenure: whole number of years from 1 to 30

## Build for production

```bash
npm run build
```

The production build is generated in the `dist/` directory.
