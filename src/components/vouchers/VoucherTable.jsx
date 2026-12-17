
import { Pencil, Trash2, FileText } from "lucide-react";

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2
  })}`;

export default function VoucherTable({ vouchers, onEdit, onDelete }) {
  return (
    <div className="voucher-table-wrapper">
      <table className="voucher-table">
        <thead>
          <tr>
            <th>VOUCHER NO.</th>
            <th>DATE</th>
            <th>VOUCHER TYPE</th>
            <th>PARTY / LEDGER</th>
            <th>AMOUNT</th>
            <th>PAYMENT MODE</th>
            <th className="voucher-action-heading">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {vouchers.length === 0 ? (
            <tr>
              <td colSpan="7">
                <div className="voucher-empty-state">
                  <div className="voucher-empty-icon">
                    <FileText size={26} />
                  </div>
                  <h3>No vouchers found</h3>
                  <p>Try another search or create a new voucher.</p>
                </div>
              </td>
            </tr>
          ) : (
            vouchers.map((voucher) => (
              <tr key={voucher.id}>
                <td>
                  <span className="voucher-number">
                    {voucher.voucherNo || `VCH-${voucher.id}`}
                  </span>
                </td>

                <td className="voucher-date">{voucher.date || "—"}</td>

                <td>
                  <span
                    className={`voucher-type-badge ${(voucher.type || "other")
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {voucher.type || "Other"}
                  </span>
                </td>

                <td>
                  <span className="voucher-party">
                    {voucher.party || "—"}
                  </span>
                </td>

                <td className="voucher-amount">
                  {formatCurrency(voucher.amount)}
                </td>

                <td>
                  <span className="voucher-payment-mode">
                    {voucher.paymentMode || "—"}
                  </span>
                </td>

                <td>
                  <div className="voucher-row-actions">
                    <button
                      className="voucher-edit-action"
                      onClick={() => onEdit(voucher)}
                      title="Edit voucher"
                      aria-label="Edit voucher"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="voucher-delete-action"
                      onClick={() => onDelete(voucher.id)}
                      title="Delete voucher"
                      aria-label="Delete voucher"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
