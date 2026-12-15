
import { Pencil, Trash2 } from "lucide-react";

function PartyTable({ parties, onEdit, onDelete }) {
  if (parties.length === 0) {
    return (
      <div className="party-empty">
        <h3>No parties found</h3>
        <p>Add your first customer or supplier.</p>
      </div>
    );
  }

  return (
    <div className="party-table-wrapper">
      <table className="party-table">
        <thead>
          <tr>
            <th>Party Name</th>
            <th>Type</th>
            <th>Phone</th>
            <th>GSTIN</th>
            <th>Opening Balance</th>
            <th>Balance Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {parties.map((party) => (
            <tr key={party.id}>
              <td className="party-name">{party.name}</td>
              <td>
                <span className={`party-type ${party.type.toLowerCase()}`}>
                  {party.type}
                </span>
              </td>
              <td>{party.phone || "—"}</td>
              <td>{party.gstin || "—"}</td>
              <td>₹{Number(party.openingBalance || 0).toFixed(2)}</td>
              <td>{party.balanceType}</td>
              <td>
                <div className="party-actions">
                  <button
                    type="button"
                    className="icon-btn edit-btn"
                    onClick={() => onEdit(party)}
                    title="Edit party"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    className="icon-btn delete-btn"
                    onClick={() => onDelete(party.id)}
                    title="Delete party"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PartyTable;
