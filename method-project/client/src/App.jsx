import React, { useState } from "react";
import * as XLSX from "xlsx";
import { FaTrash } from "react-icons/fa";
import "./App.css";

export default function App() {
  // ---------------- LOGIN STATE ----------------
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "anusha" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid username or password");
    }
  };

  // ---------------- TABLE DATA ----------------
  const initialData = [
    { po: "4500000000", supplier: "18300010", date: "2025-09-25", status: "N/A" },
    { po: "4500000001", supplier: "18300010", date: "2025-09-26", status: "N/A" },
    { po: "4500000002", supplier: "18300001", date: "2025-09-29", status: "N/A" },
    { po: "4500000003", supplier: "18300010", date: "2025-10-06", status: "N/A" },
    { po: "4500000004", supplier: "18300096", date: "2025-10-07", status: "N/A" },
    { po: "4500000005", supplier: "18300096", date: "2025-10-08", status: "N/A" },
    { po: "4500000006", supplier: "18300002", date: "2025-11-07", status: "N/A" },
    { po: "4500000007", supplier: "18300010", date: "2025-11-07", status: "N/A" },
    { po: "4500000008", supplier: "18300010", date: "2025-11-07", status: "N/A" },
    { po: "4500000009", supplier: "18300010", date: "2025-11-11", status: "N/A" },
    { po: "4500000010", supplier: "18300010", date: "2025-11-11", status: "N/A" },
    { po: "4500000011", supplier: "18300010", date: "2025-11-11", status: "N/A" },
  ];

  const [data, setData] = useState(initialData);
  const [poFilter, setPoFilter] = useState("");
  const [supplierFilter, setSupplierFilter] = useState("");

  const handleSearch = () => {
    const filtered = initialData.filter(
      (x) => x.po.includes(poFilter) && x.supplier.includes(supplierFilter)
    );
    setData(filtered);
  };

  const handleReset = () => {
    setPoFilter("");
    setSupplierFilter("");
    setData(initialData);
  };

  const handleDelete = (po) => {
    const updated = data.filter((row) => row.po !== po);
    setData(updated);
  };

  const handleDownloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "PurchaseOrders");
    XLSX.writeFile(wb, "PurchaseOrders.xlsx");
  };

  // ---------------- LOGIN PAGE ----------------
  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <form className="login-box" onSubmit={handleLogin}>
          <h2 className="login-title">Login Page</h2>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    );
  }

  // ---------------- TABLE PAGE ----------------
  return (
    <div className="container">
      <div className="header-row">
        <h1 className="title">Purchase Orders</h1>

        <button className="excel-btn" onClick={handleDownloadExcel}>
          Download Excel
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search PO Number"
          value={poFilter}
          onChange={(e) => setPoFilter(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search Supplier"
          value={supplierFilter}
          onChange={(e) => setSupplierFilter(e.target.value)}
        />

        <button className="apply-btn" onClick={handleSearch}>
          Apply
        </button>
        <button className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <table className="styled-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Purchase Order</th>
            <th>Supplier</th>
            <th>Creation Date</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No matching records found
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={row.po}>
                <td>{index + 1}</td>
                <td>{row.po}</td>
                <td>{row.supplier}</td>
                <td>{row.date}</td>
                <td>{row.status}</td>
                <td>
                  <FaTrash
                    className="delete-icon"
                    onClick={() => handleDelete(row.po)}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
