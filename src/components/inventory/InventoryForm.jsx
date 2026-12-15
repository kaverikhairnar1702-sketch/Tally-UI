
import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  sku: "",
  group: "General",
  unit: "Nos",
  quantity: "",
  purchasePrice: "",
  sellingPrice: "",
  reorderLevel: "5",
};

function InventoryForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(initialData ? { ...emptyForm, ...initialData } : emptyForm);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.sku.trim()) {
      alert("Please enter item name and SKU.");
      return;
    }

    const quantity = Number(form.quantity);
    const purchasePrice = Number(form.purchasePrice);
    const sellingPrice = Number(form.sellingPrice);
    const reorderLevel = Number(form.reorderLevel);

    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(purchasePrice) ||
      !Number.isFinite(sellingPrice) ||
      !Number.isFinite(reorderLevel) ||
      quantity < 0 ||
      purchasePrice < 0 ||
      sellingPrice < 0 ||
      reorderLevel < 0
    ) {
      alert("Enter valid non-negative numbers.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      sku: form.sku.trim(),
      quantity,
      purchasePrice,
      sellingPrice,
      reorderLevel,
    });
  };

  return (
    <form className="inventory-form" onSubmit={handleSubmit}>
      <div className="inventory-form-grid">
        <div className="form-group">
          <label>Item Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter item name"
            required
          />
        </div>

        <div className="form-group">
          <label>SKU / Item Code *</label>
          <input
            name="sku"
            value={form.sku}
            onChange={handleChange}
            placeholder="e.g. ITM001"
            required
          />
        </div>

        <div className="form-group">
          <label>Stock Group</label>
          <select name="group" value={form.group} onChange={handleChange}>
            <option>General</option>
            <option>Electronics</option>
            <option>Raw Materials</option>
            <option>Finished Goods</option>
            <option>Office Supplies</option>
            <option>Accessories</option>
          </select>
        </div>

        <div className="form-group">
          <label>Unit</label>
          <select name="unit" value={form.unit} onChange={handleChange}>
            <option value="Nos">Nos</option>
            <option value="Kg">Kg</option>
            <option value="Ltr">Ltr</option>
            <option value="Box">Box</option>
            <option value="Meter">Meter</option>
            <option value="Dozen">Dozen</option>
          </select>
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            min="0"
            step="any"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            placeholder="0"
          />
        </div>

        <div className="form-group">
          <label>Purchase Price (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            name="purchasePrice"
            value={form.purchasePrice}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label>Selling Price (₹)</label>
          <input
            type="number"
            min="0"
            step="any"
            name="sellingPrice"
            value={form.sellingPrice}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label>Reorder Level</label>
          <input
            type="number"
            min="0"
            step="any"
            name="reorderLevel"
            value={form.reorderLevel}
            onChange={handleChange}
            placeholder="5"
          />
        </div>
      </div>

      <div className="inventory-form-actions">
        <button type="button" className="btn-cancel" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="btn-primary">
          {initialData ? "Update Item" : "Save Item"}
        </button>
      </div>
    </form>
  );
}

export default InventoryForm;
