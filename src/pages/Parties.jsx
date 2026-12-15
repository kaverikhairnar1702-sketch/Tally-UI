
import { useEffect, useMemo, useState } from "react";
import { Plus, Users, UserRound, Truck } from "lucide-react";

import PartyForm from "../components/parties/PartyForm";
import PartyTable from "../components/parties/PartyTable";
import { getParties, saveParties } from "../services/partyService";

import "./Parties.css";

function Parties() {
  const [parties, setParties] = useState(() => getParties());
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingParty, setEditingParty] = useState(null);

  useEffect(() => {
    saveParties(parties);
  }, [parties]);

  const customers = parties.filter((p) => p.type === "Customer");
  const suppliers = parties.filter((p) => p.type === "Supplier");

  const totalOpeningBalance = parties.reduce(
    (total, p) => total + Number(p.openingBalance || 0),
    0
  );

  const filteredParties = useMemo(() => {
    const term = search.toLowerCase();

    return parties.filter((party) => {
      const matchesSearch =
        party.name.toLowerCase().includes(term) ||
        (party.phone || "").toLowerCase().includes(term) ||
        (party.gstin || "").toLowerCase().includes(term);

      const matchesType =
        typeFilter === "All" || party.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [parties, search, typeFilter]);

  const handleSave = (formData) => {
    if (
      parties.some(
        (p) =>
          p.name.toLowerCase() === formData.name.toLowerCase() &&
          p.id !== editingParty?.id
      )
    ) {
      alert("A party with this name already exists.");
      return;
    }

    if (editingParty) {
      setParties((prev) =>
        prev.map((p) =>
          p.id === editingParty.id
            ? { ...formData, id: editingParty.id }
            : p
        )
      );
    } else {
      setParties((prev) => [
        ...prev,
        { ...formData, id: String(Date.now()) },
      ]);
    }

    setShowForm(false);
    setEditingParty(null);
  };

  const handleEdit = (party) => {
    setEditingParty(party);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this party?")) {
      setParties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const openNewForm = () => {
    setEditingParty(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingParty(null);
  };

  return (
    <div className="parties-page">
      <div className="parties-header">
        <div>
          <h1>Party Management</h1>
          <p>Manage your customers and suppliers.</p>
        </div>

        <button className="party-add-btn" onClick={openNewForm}>
          <Plus size={18} />
          Add Party
        </button>
      </div>

      <div className="party-summary">
        <div className="party-summary-card">
          <div className="party-summary-icon blue">
            <Users />
          </div>
          <div>
            <p>Total Parties</p>
            <h2>{parties.length}</h2>
          </div>
        </div>

        <div className="party-summary-card">
          <div className="party-summary-icon green">
            <UserRound />
          </div>
          <div>
            <p>Customers</p>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="party-summary-card">
          <div className="party-summary-icon orange">
            <Truck />
          </div>
          <div>
            <p>Suppliers</p>
            <h2>{suppliers.length}</h2>
          </div>
        </div>

        <div className="party-summary-card">
          <div className="party-summary-icon purple">
            <Users />
          </div>
          <div>
            <p>Total Opening Balance</p>
            <h2>₹{totalOpeningBalance.toFixed(2)}</h2>
          </div>
        </div>
      </div>

      <div className="party-content">
        <div className="party-toolbar">
          <input
            type="search"
            placeholder="Search name, phone or GSTIN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All Parties</option>
            <option value="Customer">Customers</option>
            <option value="Supplier">Suppliers</option>
          </select>
        </div>

        <PartyTable
          parties={filteredParties}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {showForm && (
        <div className="party-modal-overlay">
          <div className="party-modal">
            <div className="party-modal-header">
              <h2>{editingParty ? "Edit Party" : "Add New Party"}</h2>
              <button type="button" onClick={closeForm} aria-label="Close">
                ×
              </button>
            </div>

            <PartyForm
              initialData={editingParty}
              onSave={handleSave}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Parties;
