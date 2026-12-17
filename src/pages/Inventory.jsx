
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Package,
  Boxes,
  IndianRupee,
  AlertTriangle,
  Search,
  Filter,
  TrendingUp,
} from "lucide-react";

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
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const totalStockValue = items.reduce(
    (total, item) =>
      total +
      Number(item.quantity || 0) *
        Number(item.purchasePrice || 0),
    0
  );

  const lowStockCount = items.filter(
    (item) =>
      Number(item.quantity || 0) <=
      Number(item.reorderLevel || 0)
  ).length;

  const groups = useMemo(
    () => ["All", ...new Set(items.map((item) => item.group))],
    [items]
  );

  const filteredItems = items.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.sku.toLowerCase().includes(searchText);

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

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="inventory-page">

      {/* Page Heading */}
      <div className="inventory-heading">
        <div>
          <div className="inventory-breadcrumb">
            INVENTORY / STOCK MANAGEMENT
          </div>

          <h1>Inventory</h1>
          <p>Manage your stock items, quantities and valuation.</p>
        </div>

        <button className="inventory-add-btn" onClick={openNewForm}>
          <Plus size={17} />
          Add Stock Item
        </button>
      </div>

      {/* Summary Cards */}
      <div className="inventory-summary">

        <div className="inventory-card">
          <div className="inventory-card-top">
            <span>Total Stock Items</span>
            <div className="inventory-card-icon blue">
              <Package size={19} />
            </div>
          </div>
          <h2>{items.length}</h2>
          <p>Registered stock items</p>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-top">
            <span>Total Quantity</span>
            <div className="inventory-card-icon purple">
              <Boxes size={19} />
            </div>
          </div>
          <h2>{totalQuantity.toLocaleString("en-IN")}</h2>
          <p>Units available in inventory</p>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-top">
            <span>Stock Valuation</span>
            <div className="inventory-card-icon green">
              <IndianRupee size={19} />
            </div>
          </div>
          <h2>{formatCurrency(totalStockValue)}</h2>
          <p>Based on purchase price</p>
        </div>

        <div className="inventory-card">
          <div className="inventory-card-top">
            <span>Low Stock Items</span>
            <div className="inventory-card-icon orange">
              <AlertTriangle size={19} />
            </div>
          </div>
          <h2>{lowStockCount}</h2>
          <p>Items at or below reorder level</p>
        </div>

      </div>

      {/* Inventory Register */}
      <div className="inventory-content">

        <div className="inventory-content-heading">
          <div>
            <h2>Stock Register</h2>
            <p>View and manage all your inventory items.</p>
          </div>

          <span className="inventory-record-count">
            {filteredItems.length} Records
          </span>
        </div>

        {/* Group Tabs */}
        <div className="inventory-group-tabs">
          {groups.map((group) => {
            const count =
              group === "All"
                ? items.length
                : items.filter((item) => item.group === group).length;

            return (
              <button
                key={group}
                className={groupFilter === group ? "active" : ""}
                onClick={() => setGroupFilter(group)}
              >
                {group === "All" ? "All Items" : group}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="inventory-toolbar">
          <div className="inventory-search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search item name or SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="inventory-filter-label">
            <Filter size={15} />
            <span>
              {groupFilter === "All" ? "All Groups" : groupFilter}
            </span>
          </div>
        </div>

        {/* Table */}
        <InventoryTable
          items={filteredItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
          formatCurrency={formatCurrency}
        />

        <div className="inventory-footer">
          <span>
            Showing {filteredItems.length} of {items.length} stock items
          </span>
          <span>
            <TrendingUp size={14} />
            Inventory Overview
          </span>
        </div>

      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="inventory-modal-overlay">
          <div className="inventory-modal">

            <div className="inventory-modal-header">
              <div>
                <span>INVENTORY MANAGEMENT</span>
                <h2>{editingItem ? "Edit Stock Item" : "Add Stock Item"}</h2>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close"
              >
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
