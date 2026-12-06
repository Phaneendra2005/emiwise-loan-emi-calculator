import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { formatINR } from '../utils/formatCurrency';

const ROWS_PER_PAGE = 12;

export default function AmortizationSchedule({ schedule }) {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(schedule.length / ROWS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const startIdx = (page - 1) * ROWS_PER_PAGE;
  const visibleRows = schedule.slice(startIdx, startIdx + ROWS_PER_PAGE);

  return (
    <section className="panel-card schedule-card" aria-label="Repayment schedule">
      <button
        type="button"
        className="schedule-toggle"
        aria-expanded={isOpen}
        aria-controls="amortization-panel"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <div>
          <div className="schedule-toggle-title">View repayment schedule</div>
          <div className="schedule-toggle-meta">
            Month-by-month principal and interest breakdown ({schedule.length}{' '}
            {schedule.length === 1 ? 'month' : 'months'})
          </div>
        </div>
        {isOpen ? (
          <ChevronUp size={20} aria-hidden="true" color="#697386" />
        ) : (
          <ChevronDown size={20} aria-hidden="true" color="#697386" />
        )}
      </button>

      {isOpen && (
        <div id="amortization-panel" className="schedule-body">
          <div className="table-scroll" tabIndex={0} aria-label="Amortization table">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Opening Balance</th>
                  <th scope="col">Monthly EMI</th>
                  <th scope="col">Principal Paid</th>
                  <th scope="col">Interest Paid</th>
                  <th scope="col">Remaining Balance</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.month} className="tabular-nums">
                    <td>Month {row.month}</td>
                    <td>{formatINR(row.openingBalance, { decimals: 2 })}</td>
                    <td>{formatINR(row.emi, { decimals: 2 })}</td>
                    <td>{formatINR(row.principalPaid, { decimals: 2 })}</td>
                    <td>{formatINR(row.interestPaid, { decimals: 2 })}</td>
                    <td>{formatINR(row.remainingBalance, { decimals: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination-bar">
              <span className="pagination-info">
                Showing months {startIdx + 1}–{Math.min(startIdx + ROWS_PER_PAGE, schedule.length)}{' '}
                of {schedule.length}
              </span>
              <div className="pagination-controls">
                <button
                  type="button"
                  className="page-btn"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="pagination-info tabular-nums">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  className="page-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  <span>Next</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
