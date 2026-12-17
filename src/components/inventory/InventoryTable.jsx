
import { Pencil, Trash2, Package } from "lucide-react";

function InventoryTable({
  items,
  onEdit,
  onDelete,
  formatCurrency,
}) {
  if (items.length === 0) {
    return (
      <div className="inventory-empty">
        <div className="inventory-empty-icon">
          <Package size={25} />
        </div>
        <h3>No inventory items found</h3>
        <p>Try changing your search or stock group filter.</p>
      </div>
    );
  }

  return (
    <div className="inventory-table-wrapper">
      <table className="inventory-table">
        <thead>
          <tr>
            <th>STOCK ITEM</th>
            <th>SKU / CODE</th>
            <th>STOCK GROUP</th>
            <th>QUANTITY</th>
            <th>PURCHASE PRICE</th>
            <th>SELLING PRICE</th>
            <th>STOCK VALUE</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => {
            const quantity = Number(item.quantity || 0);
            const reorderLevel = Number(item.reorderLevel || 0);
            const purchasePrice = Number(item.purchasePrice || 0);
            const sellingPrice = Number(item.sellingPrice || 0);

            const isLowStock = quantity <= reorderLevel;

            return (
              <tr key={item.id}>
                <td>
                  <div className="inventory-item-name">
                    <div className="inventory-item-avatar">
                      {item.name.charAt(0).toUpperCase()}
                    </div>
                    <span>{item.name}</span>
                  </div>
                </td>

                <td>
                  <span className="inventory-sku">{item.sku}</span>
                </td>

                <td>
                  <span className="inventory-group-badge">
                    {item.group}
                  </span>
                </td>

                <td>
                  <span className="inventory-quantity">
                    {quantity.toLocaleString("en-IN")} {item.unit}
                  </span>
                </td>

                <td>{formatCurrency(purchasePrice)}</td>

                <td>{formatCurrency(sellingPrice)}</td>

                <td className="inventory-stock-value">
                  {formatCurrency(quantity * purchasePrice)}
                </td>

                <td>
                  <span
                    className={
                      isLowStock
                        ? "inventory-status low"
                        : "inventory-status available"
                    }
                  >
                    <span className="inventory-status-dot"></span>
                    {isLowStock ? "Low Stock" : "In Stock"}
                  </span>
                </td>

                <td>
                  <div className="inventory-actions">
                    <button
                      type="button"
                      className="inventory-edit-btn"
                      onClick={() => onEdit(item)}
                      title="Edit item"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      className="inventory-delete-btn"
                      onClick={() => onDelete(item.id)}
                      title="Delete item"
                    >
                      <Trash2 size={15} />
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
