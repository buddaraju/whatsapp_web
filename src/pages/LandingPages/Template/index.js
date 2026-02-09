import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

// 🔹 Backend API
const CON_API_URL = "http://13.232.75.168:8000/contact/create/";

function Template() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Add Contact Modal
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactError, setContactError] = useState("");

  const [form, setForm] = useState({
    First_Name: "",
    Last_Name: "",
    phone: "",
    email: "",
    whatsapp_enabled: "No",
  });

  // 🔹 Send WhatsApp Message
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      setError("Please enter a message");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await axios.post("http://127.0.0.1:8000/whatsapp/send", {
        message,
      });

      alert("Message sent successfully ✅");
      setMessage("");
    } catch (err) {
      setError("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  const clearMessage = () => {
    setMessage("");
    setError("");
  };

  const saveMessage = () => {
    if (!message.trim()) {
      setError("Cannot save empty message");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("saved_messages")) || [];
    const updated = [{ id: Date.now(), text: message }, ...existing];
    localStorage.setItem("saved_messages", JSON.stringify(updated));

    alert("Message saved ✅");
    setMessage("");
  };

  // 🔹 ADD CONTACT API
  const handleAddContact = async () => {
    if (!form.First_Name.trim()) {
      setContactError("First name is required");
      return;
    }

    if (!form.phone.trim()) {
      setContactError("Phone number is required");
      return;
    }

    try {
      await axios.post(CON_API_URL, {
        First_Name: form.First_Name,
        Last_Name: form.Last_Name,
        phone: form.phone,
        email: form.email,
        whatsapp_enabled: form.whatsapp_enabled,
      });

      setForm({
        First_Name: "",
        Last_Name: "",
        phone: "",
        email: "",
        whatsapp_enabled: "No",
      });

      setContactError("");
      setShowContactModal(false);
      alert("Contact added successfully ✅");
    } catch (err) {
      console.error(err);
      setContactError("Failed to add contact ❌");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #43cea2, #185a9d)" }}
    >
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{ maxWidth: "600px", width: "100%" }}
      >
        <h3 className="text-center mb-4 fw-bold" style={{ color: "#185a9d" }}>
          📲 WhatsApp Template
        </h3>

        {/* Message Input */}
        <div className="mb-3">
          <label className="form-label fw-semibold text-success">Template Message</label>
          <textarea
            className="form-control rounded-3 border-success"
            rows="5"
            placeholder="Type your WhatsApp template message..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError("");
            }}
          />
          <small className="text-muted">{message.length} characters</small>
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        {/* Buttons */}
        <div className="d-flex justify-content-between mt-4">
          <button
            className="btn text-white fw-semibold"
            style={{ backgroundColor: "#6a11cb" }}
            onClick={() => setShowContactModal(true)}
          >
            ➕ Add Contact
          </button>

          <div className="d-flex gap-2">
            <button
              className="btn text-white fw-semibold"
              style={{ backgroundColor: "#ff6f61" }}
              onClick={clearMessage}
              disabled={!message}
            >
              🧹 Clear
            </button>

            <button
              className="btn text-white fw-semibold"
              style={{ backgroundColor: "#43cea2" }}
              onClick={sendMessage}
              disabled={loading || !message.trim()}
            >
              {loading ? "⏳ Sending..." : "📤 Send"}
            </button>

            <button
              className="btn text-white fw-semibold"
              style={{ backgroundColor: "#f9a825" }}
              onClick={saveMessage}
            >
              💾 Save
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 Add Contact Modal */}
      {showContactModal && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Add Contact</h5>
                <button className="btn-close" onClick={() => setShowContactModal(false)} />
              </div>

              <div className="modal-body">
                {contactError && <p className="text-danger">{contactError}</p>}

                <input
                  className="form-control mb-2"
                  placeholder="First Name"
                  value={form.First_Name}
                  onChange={(e) => setForm({ ...form, First_Name: e.target.value })}
                />

                <input
                  className="form-control mb-2"
                  placeholder="Last Name"
                  value={form.Last_Name}
                  onChange={(e) => setForm({ ...form, Last_Name: e.target.value })}
                />

                <input
                  className="form-control mb-2"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />

                <input
                  className="form-control mb-2"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <select
                  className="form-control mb-2"
                  value={form.whatsapp_enabled}
                  onChange={(e) => setForm({ ...form, whatsapp_enabled: e.target.value })}
                >
                  <option value="No">Whatsapp No</option>
                  <option value="Yes">Whatsapp Yes</option>
                </select>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowContactModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleAddContact}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Template;
