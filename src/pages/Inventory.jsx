
import { useEffect, useMemo, useState } from "react";
import { Plus, Package, Boxes, IndianRupee, AlertTriangle } from "lucide-react";

import InventoryForm from "../components/inventory/InventoryForm";
import InventoryTable from "../components/inventory/InventoryTable";

import {
  getInventory,
  saveInventory,
} from "../services/inventoryService";

import "./Inventory.css";

function Inventory() {
  const [items, setItems] = useState(() => getInventory());
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    saveInventory(items);
  }, [items]);

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalStockValue = items.reduce(
    (total, item) => total + item.quantity * item.purchasePrice,
    0
  );

  const lowStockCount = items.filter(
    (item) => item.quantity <= item.reorderLevel
  ).length;

  const groups = useMemo(
    () => ["All", ...new Set(items.map((item) => item.group))],
    [items]
  );

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());

    const matchesGroup =
      groupFilter === "All" || item.group === groupFilter;

    return matchesSearch && matchesGroup;
  });

  const handleSave = (formData) => {
    if (
      items.some(
        (item) =>
          item.sku.toLowerCase() === formData.sku.toLowerCase() &&
          item.id !== editingItem?.id
      )
    ) {
      alert("This SKU already exists. Please use a different SKU.");
      return;
    }

    if (editingItem) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...formData, id: editingItem.id }
            : item
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        { ...formData, id: String(Date.now()) },
      ]);
    }

    setShowForm(false);
    setEditingItem(null);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this inventory item?"
    );

    if (confirmed) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const openNewForm = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  return (
    <div className="inventory-page">
      <div className="inventory-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Manage your stock items, quantities and prices.</p>
        </div>

        <button className="inventory-add-btn" onClick={openNewForm}>
          <Plus size={18} />
          Add Stock Item
        </button>
      </div>

      <div className="inventory-summary">
        <div className="inventory-card">
          <div className="inventory-card-icon blue">
            <Package />
          </div>
          <div>
            <p>Total Items</p>
            <h2>{items.length}</h2>
          </div>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-icon purple">
            <Boxes />
          </div>
          <div>
            <p>Total Quantity</p>
            <h2>{totalQuantity}</h2>
          </div>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-icon green">
            <IndianRupee />
          </div>
          <div>
            <p>Stock Value</p>
            <h2>₹{totalStockValue.toFixed(2)}</h2>
          </div>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-icon orange">
            <AlertTriangle />
          </div>
          <div>
            <p>Low Stock Items</p>
            <h2>{lowStockCount}</h2>
          </div>
        </div>
      </div>

      <div className="inventory-content">
        <div className="inventory-toolbar">
          <input
            type="search"
            placeholder="Search by item name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
          >
            {groups.map((group) => (
              <option key={group} value={group}>
                {group === "All" ? "All Groups" : group}
              </option>
            ))}
          </select>
        </div>

        <InventoryTable
          items={filteredItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {showForm && (
        <div className="inventory-modal-overlay">
          <div className="inventory-modal">
            <div className="inventory-modal-header">
              <h2>{editingItem ? "Edit Stock Item" : "Add Stock Item"}</h2>
              <button type="button" onClick={closeForm} aria-label="Close">
                ×
              </button>
            </div>

            <InventoryForm
              initialData={editingItem}
              onSave={handleSave}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
