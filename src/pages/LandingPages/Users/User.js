import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUpload, FaDownload, FaSearch } from "react-icons/fa";
import Papa from "papaparse";

import Navbar from "./Navbar";
import "./UserAdd.css";
import "./user.css";

// APIs
const PUBLIC_URL = process.env.REACT_APP_API_URL;
const API_URL = `${PUBLIC_URL}/contact/contact/`;
const UPLOAD_API_URL = "http://13.232.75.168:8000/contact/contact/upload/";

// AUTH HEADER
const getAuthHeader = () => ({
  Authorization:
    "Basic " + btoa(`${localStorage.getItem("email")}:${localStorage.getItem("password")}`),
});

function User() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(); // Ref for CSV file input

  useEffect(() => {
    loadUsers();
  }, []);

  // LOAD USERS
  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL, { headers: getAuthHeader() });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // SEARCH FILTER
  const filteredUsers = users.filter(
    (u) =>
      (u.First_Name && u.First_Name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.Last_Name && u.Last_Name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.phone && u.phone.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // HANDLE CSV FILE SELECTION AND BULK UPLOAD
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
      alert("Please select a CSV file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // assuming your backend expects 'file'

    setLoading(true);
    axios
      .post(UPLOAD_API_URL, formData, {
        headers: { ...getAuthHeader(), "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        // Assuming backend returns the list of uploaded users
        if (res.data && Array.isArray(res.data)) {
          setUsers((prev) => [...prev, ...res.data]);
        }
        alert("CSV uploaded successfully!");
      })
      .catch((err) => {
        console.error("CSV upload failed:", err);
        alert("CSV upload failed");
      })
      .finally(() => setLoading(false));
  };

  // DOWNLOAD CSV
  const downloadCSV = () => {
    if (users.length === 0) {
      alert("No users to download");
      return;
    }

    const csvData = users.map((user) => {
      const copy = { ...user };
      delete copy.id; // remove id for CSV
      return copy;
    });

    const csv = Papa.unparse(csvData);

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h3 className="mb-4">Users</h3>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="card shadow-sm">
            {/* CARD HEADER */}
            <div className="card-header bg-white">
              <div className="row align-items-center g-2">
                <div className="col-12 col-md-6 position-relative mb-2 mb-md-0">
                  <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary" />
                  <input
                    className="form-control ps-5"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="col-12 col-md-6 text-end d-flex justify-content-md-end gap-2">
                  <button
                    className="btn btn-success rounded-pill px-4"
                    onClick={() => fileInputRef.current.click()}
                  >
                    <FaUpload className="me-2" /> Import CSV
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    accept=".csv"
                    onChange={handleFileSelect}
                  />

                  <button className="btn btn-primary rounded-pill px-4" onClick={downloadCSV}>
                    <FaDownload className="me-2" /> Download CSV
                  </button>
                </div>
              </div>
            </div>

            {/* CARD BODY */}
            <div className="card-body p-0 table-responsive">
              <table className="table table-bordered table-hover text-center mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>First</th>
                    <th>Last</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Organization</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan="7">No contacts found</td>
                    </tr>
                  ) : (
                    filteredUsers.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>{u.First_Name}</td>
                        <td>{u.Last_Name}</td>
                        <td>{u.email}</td>
                        <td>{u.phone}</td>
                        <td>{u.organization}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default User;
