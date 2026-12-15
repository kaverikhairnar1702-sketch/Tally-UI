
import { Pencil, Trash2 } from "lucide-react";

export default function VoucherTable({
  vouchers,
  onEdit,
  onDelete
}) {
  return (
    <div className="dashboard-panel voucher-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Voucher No.</th>
            <th>Date</th>
            <th>Type</th>
            <th>Party</th>
            <th>Amount</th>
            <th>Payment Mode</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {vouchers.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: 30 }}>
                No vouchers found. Create your first voucher.
              </td>
            </tr>
          ) : (
            vouchers.map((voucher) => (
              <tr key={voucher.id}>
                <td>{voucher.voucherNo}</td>
                <td>{voucher.date}</td>
                <td>{voucher.type}</td>
                <td>{voucher.party}</td>
                <td>₹{Number(voucher.amount).toLocaleString("en-IN")}</td>
                <td>{voucher.paymentMode}</td>

                <td>
                  <button
                    onClick={() => onEdit(voucher)}
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onDelete(voucher.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
