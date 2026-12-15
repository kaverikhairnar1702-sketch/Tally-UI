
import { Pencil, Trash2 } from "lucide-react";

function InventoryTable({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="inventory-empty">
        <h3>No inventory items found</h3>
        <p>Add your first stock item to get started.</p>
      </div>
    );
  }

  return (
    <div className="inventory-table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Item Name</th>
            <th>SKU</th>
            <th>Group</th>
            <th>Quantity</th>
            <th>Purchase Price</th>
            <th>Selling Price</th>
            <th>Stock Value</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => {
            const isLowStock = item.quantity <= item.reorderLevel;

            return (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.sku}</td>
                <td>{item.group}</td>
                <td>{item.quantity} {item.unit}</td>
                <td>₹{item.purchasePrice.toFixed(2)}</td>
                <td>₹{item.sellingPrice.toFixed(2)}</td>
                <td>
                  ₹{(item.quantity * item.purchasePrice).toFixed(2)}
                </td>
                <td>
                  <span className={isLowStock ? "stock-low" : "stock-available"}>
                    {isLowStock ? "Low Stock" : "In Stock"}
                  </span>
                </td>
                <td>
                  <div className="inventory-actions">
                    <button
                      type="button"
                      className="icon-btn edit-btn"
                      onClick={() => onEdit(item)}
                      title="Edit item"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className="icon-btn delete-btn"
                      onClick={() => onDelete(item.id)}
                      title="Delete item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default InventoryTable;
