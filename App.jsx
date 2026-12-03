import React, { useMemo, useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;

  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export default function App() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [submitted, setSubmitted] = useState(true);

  const values = {
    amount: Number(amount),
    rate: Number(rate),
    tenure: Number(tenure),
  };

  const errors = {
    amount:
      amount.trim() === "" || !Number.isFinite(values.amount) || values.amount <= 0
        ? "Enter a loan amount greater than 0."
        : values.amount > 1000000000
          ? "Loan amount must be ₹1,00,00,00,000 or less."
          : "",
    rate:
      rate.trim() === "" || !Number.isFinite(values.rate) || values.rate < 0
        ? "Enter an interest rate of 0% or more."
        : values.rate > 100
          ? "Interest rate cannot exceed 100%."
          : "",
    tenure:
      tenure.trim() === "" || !Number.isInteger(values.tenure) || values.tenure <= 0
        ? "Enter a whole number of years greater than 0."
        : values.tenure > 30
          ? "Tenure cannot exceed 30 years."
          : "",
  };

  const isValid = Object.values(errors).every((error) => !error);
  const result = useMemo(() => {
    if (!isValid) return null;
    return calculateEmi(values.amount, values.rate, values.tenure);
  }, [amount, rate, tenure, isValid]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function update(setter, value) {
    setter(value);
    setSubmitted(true);
  }

  return (
    <main className="page-shell">
      <section className="calculator">
        <div className="intro">
          <div className="eyebrow">SMART FINANCIAL PLANNING</div>
          <h1>Loan EMI Calculator</h1>
          <p>Estimate your monthly payment and understand the total cost of your loan.</p>
        </div>

        <div className="content-grid">
          <form className="form-panel" onSubmit={handleSubmit} noValidate>
            <div className="section-heading">
              <h2>Loan details</h2>
              <span>Enter your details</span>
            </div>

            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                type="number"
                min="1"
                max="1000000000"
                step="1000"
                inputMode="numeric"
                value={amount}
                onChange={(e) => update(setAmount, e.target.value)}
                aria-invalid={submitted && Boolean(errors.amount)}
                aria-describedby="amount-error"
              />
              {submitted && errors.amount && <small className="error" id="amount-error">{errors.amount}</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={rate}
                onChange={(e) => update(setRate, e.target.value)}
                aria-invalid={submitted && Boolean(errors.rate)}
                aria-describedby="rate-error"
              />
              {submitted && errors.rate && <small className="error" id="rate-error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Tenure (years)</label>
              <input
                id="tenure"
                type="number"
                min="1"
                max="30"
                step="1"
                value={tenure}
                onChange={(e) => update(setTenure, e.target.value)}
                aria-invalid={submitted && Boolean(errors.tenure)}
                aria-describedby="tenure-error"
              />
              {submitted && errors.tenure && <small className="error" id="tenure-error">{errors.tenure}</small>}
            </div>

            <button type="submit">Calculate EMI</button>
            <p className="helper">Tenure is entered in whole years. Interest is entered as an annual rate.</p>
          </form>

          <section className="result-panel" aria-live="polite">
            <div className="result-label">YOUR ESTIMATED MONTHLY EMI</div>
            {isValid && result ? (
              <>
                <div className="emi-value">{currency.format(result.emi)}</div>
                <div className="result-divider" />
                <div className="result-row">
                  <span>Principal amount</span>
                  <strong>{currency.format(values.amount)}</strong>
                </div>
                <div className="result-row">
                  <span>Total interest</span>
                  <strong>{currency.format(result.totalInterest)}</strong>
                </div>
                <div className="result-row total-row">
                  <span>Total payment</span>
                  <strong>{currency.format(result.totalPayment)}</strong>
                </div>
                <p className="disclaimer">This is an estimate based on a fixed interest rate. Actual lender calculations may vary.</p>
              </>
            ) : (
              <div className="empty-state">Enter valid loan details to see your EMI estimate.</div>
            )}
          </section>
        </div>
        <footer>Simple, transparent loan planning.</footer>
      </section>
    </main>
  );
}
