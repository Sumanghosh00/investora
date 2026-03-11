import { useState } from "react";
import Logo from "../components/Logo";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default function InvestmentCalculator() {
  // Growth calculator state
  const [principal, setPrincipal] = useState(10000);
  const [contribution, setContribution] = useState(500);
  const [contributionFreq, setContributionFreq] = useState("monthly");
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(5);
  const [compounding, setCompounding] = useState("monthly");
  const [growthResult, setGrowthResult] = useState(null);

  // Equity calculator state
  const [preMoney, setPreMoney] = useState(2000000);
  const [investmentAmount, setInvestmentAmount] = useState(250000);
  const [optionPoolPercent, setOptionPoolPercent] = useState(10);
  const [desiredEquityPercent, setDesiredEquityPercent] = useState(10);
  const [equityResult, setEquityResult] = useState(null);

  const freqMap = {
    monthly: 12,
    quarterly: 4,
    yearly: 1,
  };

  // Growth calculations (compound interest + contributions)
  function calculateGrowth() {
    const r = rate / 100; // annual decimal
    const n = freqMap[compounding] || 12;
    const t = Number(years);
    const P = Number(principal);

    const contribPeriodsPerYear = contributionFreq === "monthly" ? 12 : contributionFreq === "quarterly" ? 4 : 1;
    const contributionPerPeriod = Number(contribution) * (contribPeriodsPerYear / n);

    const fvPrincipal = P * Math.pow(1 + r / n, n * t);

    let fvContrib = 0;
    if (r === 0) {
      fvContrib = contributionPerPeriod * n * t;
    } else {
      const ratePerPeriod = r / n;
      fvContrib = contributionPerPeriod * ((Math.pow(1 + ratePerPeriod, n * t) - 1) / ratePerPeriod);
    }

    const fv = fvPrincipal + fvContrib;
    const totalContributions = P + Number(contribution) * contribPeriodsPerYear * t;
    const totalReturns = fv - totalContributions;
    const approxCAGR = Math.pow(fv / Math.max(P, 1), 1 / t) - 1;

    setGrowthResult({ fv, totalContributions, totalReturns, approxCAGR });
  }

  function resetGrowth() {
    setPrincipal(10000);
    setContribution(500);
    setContributionFreq("monthly");
    setRate(12);
    setYears(5);
    setCompounding("monthly");
    setGrowthResult(null);
  }

  // Equity calculations
  // investor equity = investment / (preMoney + investment)
  // required investment for desired equity: investment = desired * preMoney / (1 - desired)
  function calculateEquity() {
    const pre = Number(preMoney);
    const invest = Number(investmentAmount);
    const optionPct = Number(optionPoolPercent) / 100;

    const postMoney = pre + invest;
    const investorOwnership = postMoney > 0 ? (invest / postMoney) * 100 : 0;

    // If option pool is post-money, founders will be diluted by option pool percentage
    const optionPoolShares = optionPct * postMoney; // conceptual
    const founderOwnership = Math.max(0, 100 - investorOwnership - Number(optionPoolPercent));

    setEquityResult({ postMoney, investorOwnership, founderOwnership, optionPoolPercent: Number(optionPoolPercent) });
  }

  function calculateInvestmentForDesiredEquity() {
    const desired = Number(desiredEquityPercent) / 100;
    const pre = Number(preMoney);
    if (desired <= 0 || desired >= 1) {
      setEquityResult({ error: "Desired equity must be between 0% and 100% (exclusive)." });
      return;
    }
    const requiredInvestment = (desired * pre) / (1 - desired);
    const postMoney = pre + requiredInvestment;
    const investorOwnership = (requiredInvestment / postMoney) * 100;
    setEquityResult({ requiredInvestment, postMoney, investorOwnership, desiredEquityPercent: Number(desiredEquityPercent) });
  }

  function resetEquity() {
    setPreMoney(2000000);
    setInvestmentAmount(250000);
    setOptionPoolPercent(10);
    setDesiredEquityPercent(10);
    setEquityResult(null);
  }

  return (
    <div style={{ backgroundColor: "#000000", color: "#ffffff", minHeight: "100vh" }}>
      <section className="py-4" style={{ backgroundColor: "#1a1a1a", borderBottom: "1px solid #333" }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Logo size="small" showText={false} />
              <span className="fw-bold" style={{ color: "#ffffff" }}>Investment & Equity Calculator</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Growth Calculator Column */}
            <div className="col-lg-6">
              <div className="card shadow-sm" style={{ backgroundColor: "#0f1620", border: "1px solid #222" }}>
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-3">Growth Projection</h4>
                  <p className="text-muted">Estimate future value with regular contributions and compounding.</p>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Initial Investment (USD)</label>
                      <input type="number" className="form-control" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Annual Return (%)</label>
                      <input type="number" className="form-control" value={rate} onChange={(e) => setRate(e.target.value)} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Regular Contribution</label>
                      <input type="number" className="form-control" value={contribution} onChange={(e) => setContribution(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Contribution Frequency</label>
                      <select className="form-select" value={contributionFreq} onChange={(e) => setContributionFreq(e.target.value)}>
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Compounding</label>
                      <select className="form-select" value={compounding} onChange={(e) => setCompounding(e.target.value)}>
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Duration (years)</label>
                      <input type="number" className="form-control" value={years} onChange={(e) => setYears(e.target.value)} />
                    </div>

                    <div className="col-12 d-flex gap-2 mt-3">
                      <button className="btn btn-primary" onClick={calculateGrowth}>Calculate</button>
                      <button className="btn btn-outline-light" onClick={resetGrowth}>Reset</button>
                    </div>
                  </div>

                  {growthResult && (
                    <div className="mt-4">
                      <h6 className="fw-bold">Projection Results</h6>
                      <div className="row g-3 mt-2">
                        <div className="col-md-6">
                          <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                            <small className="text-muted">Projected Value</small>
                            <div className="fw-bold" style={{ fontSize: "1.25rem" }}>{formatCurrency(growthResult.fv)}</div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                            <small className="text-muted">Total Contributions</small>
                            <div className="fw-bold" style={{ fontSize: "1.25rem" }}>{formatCurrency(growthResult.totalContributions)}</div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                            <small className="text-muted">Total Returns (Gain)</small>
                            <div className="fw-bold" style={{ fontSize: "1.25rem" }}>{formatCurrency(growthResult.totalReturns)}</div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                            <small className="text-muted">Approx. Annualized Return (CAGR)</small>
                            <div className="fw-bold" style={{ fontSize: "1.25rem" }}>{(growthResult.approxCAGR * 100).toFixed(2)}%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Equity Calculator Column */}
            <div className="col-lg-6">
              <div className="card shadow-sm" style={{ backgroundColor: "#0f1620", border: "1px solid #222" }}>
                <div className="card-body p-4">
                  <h4 className="fw-bold mb-3">Equity & Ownership Calculator</h4>
                  <p className="text-muted">Calculate investor ownership, post-money valuation, or required investment for a desired equity stake.</p>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Pre-money Valuation (USD)</label>
                      <input type="number" className="form-control" value={preMoney} onChange={(e) => setPreMoney(e.target.value)} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Investment Amount (USD)</label>
                      <input type="number" className="form-control" value={investmentAmount} onChange={(e) => setInvestmentAmount(e.target.value)} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Option Pool (% of post-money)</label>
                      <input type="number" className="form-control" value={optionPoolPercent} onChange={(e) => setOptionPoolPercent(e.target.value)} />
                    </div>

                    <div className="col-md-6 d-flex flex-column">
                      <label className="form-label">Desired Equity (%) — compute required investment</label>
                      <div className="d-flex gap-2">
                        <input type="number" className="form-control" value={desiredEquityPercent} onChange={(e) => setDesiredEquityPercent(e.target.value)} />
                        <button className="btn btn-outline-light" onClick={calculateInvestmentForDesiredEquity}>Compute</button>
                      </div>
                    </div>

                    <div className="col-12 d-flex gap-2 mt-3">
                      <button className="btn btn-primary" onClick={calculateEquity}>Calculate Ownership</button>
                      <button className="btn btn-outline-light" onClick={resetEquity}>Reset</button>
                    </div>
                  </div>

                  {equityResult && (
                    <div className="mt-4">
                      <h6 className="fw-bold">Equity Results</h6>
                      <div className="row g-3 mt-2">
                        {equityResult.error && (
                          <div className="col-12">
                            <div className="alert alert-danger">{equityResult.error}</div>
                          </div>
                        )}

                        {equityResult.postMoney && (
                          <>
                            <div className="col-md-6">
                              <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                                <small className="text-muted">Post-money Valuation</small>
                                <div className="fw-bold">{formatCurrency(equityResult.postMoney)}</div>
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                                <small className="text-muted">Investor Ownership</small>
                                <div className="fw-bold">{equityResult.investorOwnership ? equityResult.investorOwnership.toFixed(2) + "%" : "—"}</div>
                              </div>
                            </div>
                          </>
                        )}

                        {equityResult.requiredInvestment && (
                          <div className="col-md-6">
                            <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                              <small className="text-muted">Required Investment for {equityResult.desiredEquityPercent}%</small>
                              <div className="fw-bold">{formatCurrency(equityResult.requiredInvestment)}</div>
                            </div>
                          </div>
                        )}

                        {equityResult.founderOwnership !== undefined && (
                          <div className="col-md-6">
                            <div className="card p-3" style={{ backgroundColor: "#111827", border: "1px solid #222" }}>
                              <small className="text-muted">Founder Ownership (post-dilution)</small>
                              <div className="fw-bold">{equityResult.founderOwnership.toFixed(2)}%</div>
                            </div>
                          </div>
                        )}

                        <div className="col-12 mt-3">
                          <h6 className="fw-bold">Notes</h6>
                          <p className="text-muted">Calculations assume a simple pre-money financing with option pool expressed as percentage of post-money. Real term sheets may include pre-money option pools, anti-dilution provisions, or convertible instruments which are not modeled here. Use results as estimates for planning and consult legal/financial counsel for definitive calculations.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
