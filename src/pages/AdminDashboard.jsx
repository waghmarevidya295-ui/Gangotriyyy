import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");

  const [refreshing, setRefreshing] = useState(false);

  const token = localStorage.getItem("adminAccessToken");


  /* =========================================================
     FETCH DASHBOARD
     ========================================================= */

  const fetchDashboard = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/dashboard/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.clear();
        navigate("/admin-login");
        return;
      }

      const result = await response.json();

      if (response.ok) {
        setData(result);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };


  /* =========================================================
     FETCH ENQUIRIES
     ========================================================= */

  const fetchEnquiries = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/enquiries/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.clear();
        navigate("/admin-login");
        return;
      }

      const result = await response.json();

      if (response.ok) {
        setEnquiries(result);
      }
    } catch (error) {
      console.error("Enquiries error:", error);
    }
  };


  /* =========================================================
     INITIAL LOAD
     ========================================================= */

  useEffect(() => {
    if (!token) {
      navigate("/admin-login");
      return;
    }

    fetchDashboard();
    fetchEnquiries();
  }, []);


  /* =========================================================
     REFRESH
     ========================================================= */

  const handleRefresh = async () => {
    setRefreshing(true);

    await Promise.all([
      fetchDashboard(),
      fetchEnquiries(),
    ]);

    setRefreshing(false);
  };


  /* =========================================================
     UPDATE STATUS
     ========================================================= */

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/enquiries/${id}/`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (response.status === 401) {
        localStorage.clear();
        navigate("/admin-login");
        return;
      }

      if (response.ok) {
        setEnquiries((prev) =>
          prev.map((enquiry) =>
            enquiry.id === id
              ? {
                  ...enquiry,
                  status: newStatus,
                }
              : enquiry
          )
        );

        if (selectedEnquiry?.id === id) {
          setSelectedEnquiry((prev) => ({
            ...prev,
            status: newStatus,
          }));
        }

        fetchDashboard();
      } else {
        alert("Unable to update enquiry status.");
      }
    } catch (error) {
      console.error("Status update error:", error);
      alert("Unable to connect to backend.");
    }
  };


  /* =========================================================
     DELETE ENQUIRY
     ========================================================= */

  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/enquiries/${id}/`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        localStorage.clear();
        navigate("/admin-login");
        return;
      }

      if (response.ok) {
        setEnquiries((prev) =>
          prev.filter((enquiry) => enquiry.id !== id)
        );

        setSelectedEnquiry(null);

        fetchDashboard();

        alert("Enquiry deleted successfully.");
      } else {
        alert("Unable to delete enquiry.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to connect to backend.");
    }
  };


  /* =========================================================
     LOGOUT
     ========================================================= */

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUsername");
    localStorage.removeItem("adminAccessToken");
    localStorage.removeItem("adminRefreshToken");

    navigate("/admin-login");
  };


  /* =========================================================
     SEARCH + FILTER
     ========================================================= */

  const filteredEnquiries = enquiries.filter((enquiry) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      enquiry.name?.toLowerCase().includes(search) ||
      enquiry.phone?.toLowerCase().includes(search) ||
      enquiry.email?.toLowerCase().includes(search) ||
      enquiry.location?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" ||
      enquiry.status === statusFilter;

    const matchesService =
      serviceFilter === "All" ||
      enquiry.service === serviceFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesService
    );
  });


  /* =========================================================
     LOADING
     ========================================================= */

  if (!data) {
    return (
      <div className="admin-loading">
        Loading Dashboard...
      </div>
    );
  }


  /* =========================================================
     DASHBOARD CARDS
     ========================================================= */

  const cards = [
    {
      title: "Total Enquiries",
      value: data.total,
      icon: "📊",
    },
    {
      title: "New",
      value: data.new,
      icon: "🆕",
    },
    {
      title: "Contacted",
      value: data.contacted,
      icon: "📞",
    },
    {
      title: "Site Visit",
      value: data.site_visit,
      icon: "📅",
    },
    {
      title: "Quotation Sent",
      value: data.quotation_sent,
      icon: "💰",
    },
    {
      title: "Completed",
      value: data.completed,
      icon: "✅",
    },
  ];


  return (
    <section className="admin-dashboard">

      {/* =====================================================
          HEADER
          ===================================================== */}

      <div className="admin-dashboard-header">

        <div>
          <p>GANGOTRI NURSERY</p>

          <h1>Admin Dashboard</h1>

          <span>
            Manage your customer enquiries
          </span>
        </div>


        <button
          className="admin-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>


      {/* =====================================================
          DASHBOARD CARDS
          ===================================================== */}

      <div className="dashboard-cards">

        {cards.map((card, index) => (

          <div
            className="dashboard-card"
            key={index}
          >

            <div className="dashboard-icon">
              {card.icon}
            </div>

            <div>

              <h3>{card.value}</h3>

              <p>{card.title}</p>

            </div>

          </div>

        ))}

      </div>


      {/* =====================================================
          CUSTOMER ENQUIRIES
          ===================================================== */}

      <div className="enquiries-section">

        <div className="enquiries-heading">

          <div className="enquiries-heading-top">

            <div>

              <p>LEAD MANAGEMENT</p>

              <h2>Customer Enquiries</h2>

              <span>
                View and manage enquiries received from your website.
              </span>

            </div>


            {/* REFRESH BUTTON */}

            <button
              className="refresh-enquiries-btn"
              onClick={handleRefresh}
              disabled={refreshing}
            >
              {refreshing
                ? "⏳ Refreshing..."
                : "🔄 Refresh"}
            </button>

          </div>

        </div>


        {/* ===================================================
            SEARCH + FILTER
            =================================================== */}

        <div className="enquiry-filters">

          <div className="search-box">

            <span>🔍</span>

            <input
              type="text"
              placeholder="Search customer, phone, email or location..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />

          </div>


          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="filter-select"
          >

            <option value="All">
              All Status
            </option>

            <option value="New">
              New
            </option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Site Visit">
              Site Visit
            </option>

            <option value="Quotation Sent">
              Quotation Sent
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Cancelled">
              Cancelled
            </option>

          </select>


          <select
            value={serviceFilter}
            onChange={(e) =>
              setServiceFilter(e.target.value)
            }
            className="filter-select"
          >

            <option value="All">
              All Services
            </option>

            <option value="Landscape Design">
              Landscape Design
            </option>

            <option value="Lawn Development">
              Lawn Development
            </option>

            <option value="Plantation & Greenery">
              Plantation & Greenery
            </option>

            <option value="Irrigation Systems">
              Irrigation Systems
            </option>

            <option value="Garden Lighting">
              Garden Lighting
            </option>

            <option value="Hardscape & Structures">
              Hardscape & Structures
            </option>

            <option value="EPDM Work">
              EPDM Work
            </option>

            <option value="Artificial Grass Work">
              Artificial Grass Work
            </option>

            <option value="Podium Garden Development">
              Podium Garden Development
            </option>

          </select>


          <button
            className="clear-filter-btn"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("All");
              setServiceFilter("All");
            }}
          >
            Clear
          </button>

        </div>


        {/* ===================================================
            RESULT COUNT
            =================================================== */}

        <div className="filter-result-count">

          Showing{" "}

          <strong>
            {filteredEnquiries.length}
          </strong>{" "}

          of{" "}

          <strong>
            {enquiries.length}
          </strong>{" "}

          enquiries

        </div>


        {/* ===================================================
            TABLE
            =================================================== */}

        <div className="enquiries-table-container">

          {filteredEnquiries.length === 0 ? (

            <div className="no-enquiries">

              <div className="no-enquiries-icon">
                🔍
              </div>

              <h3>
                No enquiries found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

            </div>

          ) : (

            <table className="enquiries-table">

              <thead>

                <tr>

                  <th>ID</th>

                  <th>Customer</th>

                  <th>Phone</th>

                  <th>Service</th>

                  <th>Location</th>

                  <th>Status</th>

                  <th>Date</th>

                  <th>Action</th>

                </tr>

              </thead>


              <tbody>

                {filteredEnquiries.map(
                  (enquiry) => (

                    <tr
  key={enquiry.id}
  className={enquiry.status === "New" ? "new-enquiry-row" : ""}
>

                      <td>
                        #{enquiry.id}
                      </td>


                      <td>

                        <strong
                          className="customer-name-click"
                          onClick={() =>
                            setSelectedEnquiry(
                              enquiry
                            )
                          }
                        >
                          {enquiry.name}
                        </strong>

                        <small>
                          {enquiry.email ||
                            "No email"}
                        </small>

                      </td>


                      <td>

                        <a
                          href={`tel:${enquiry.phone}`}
                          className="admin-phone"
                        >
                          {enquiry.phone}
                        </a>

                      </td>


                      <td>
                        {enquiry.service}
                      </td>


                      <td>
                        {enquiry.location ||
                          "—"}
                      </td>


                      <td>

                        <select
  className={`status-select ${
    enquiry.status === "New" ? "new-enquiry-status" : ""
  }`}
  value={enquiry.status}
  onChange={(e) =>
    updateStatus(enquiry.id, e.target.value)
  }
>

                          <option value="New">
                            New
                          </option>

                          <option value="Contacted">
                            Contacted
                          </option>

                          <option value="Site Visit">
                            Site Visit
                          </option>

                          <option value="Quotation Sent">
                            Quotation Sent
                          </option>

                          <option value="Completed">
                            Completed
                          </option>

                          <option value="Cancelled">
                            Cancelled
                          </option>

                        </select>

                      </td>


                      <td>

                        {new Date(
                          enquiry.created_at
                        ).toLocaleDateString(
                          "en-IN"
                        )}

                      </td>


                      <td>

                        <button
                          className="delete-enquiry-btn"
                          onClick={() =>
                            deleteEnquiry(
                              enquiry.id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          )}

        </div>

      </div>


      {/* =====================================================
          ENQUIRY DETAILS MODAL
          ===================================================== */}

      {selectedEnquiry && (

        <div
          className="enquiry-modal-overlay"
          onClick={() =>
            setSelectedEnquiry(null)
          }
        >

          <div
            className="enquiry-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >


            {/* MODAL HEADER */}

            <div className="enquiry-modal-header">

              <div>

                <p>
                  ENQUIRY DETAILS
                </p>

                <h2>
                  {selectedEnquiry.name}
                </h2>

              </div>


              <button
                className="close-modal-btn"
                onClick={() =>
                  setSelectedEnquiry(null)
                }
              >
                ×
              </button>

            </div>


            {/* DETAILS */}

            <div className="enquiry-details-grid">


              <div className="detail-item">

                <span>
                  Phone
                </span>

                <a
                  href={`tel:${selectedEnquiry.phone}`}
                >
                  {selectedEnquiry.phone}
                </a>

              </div>


              <div className="detail-item">

                <span>
                  Email
                </span>

                <p>
                  {selectedEnquiry.email ||
                    "No email"}
                </p>

              </div>


              <div className="detail-item">

                <span>
                  Service
                </span>

                <p>
                  {selectedEnquiry.service}
                </p>

              </div>


              <div className="detail-item">

                <span>
                  Location
                </span>

                <p>
                  {selectedEnquiry.location ||
                    "Not provided"}
                </p>

              </div>


              <div className="detail-item">

                <span>
                  Status
                </span>

                <select
                  value={
                    selectedEnquiry.status
                  }
                  onChange={(e) =>
                    updateStatus(
                      selectedEnquiry.id,
                      e.target.value
                    )
                  }
                  className="modal-status-select"
                >

                  <option value="New">
                    New
                  </option>

                  <option value="Contacted">
                    Contacted
                  </option>

                  <option value="Site Visit">
                    Site Visit
                  </option>

                  <option value="Quotation Sent">
                    Quotation Sent
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>

                </select>

              </div>


              <div className="detail-item">

                <span>
                  Date
                </span>

                <p>

                  {new Date(
                    selectedEnquiry.created_at
                  ).toLocaleDateString(
                    "en-IN"
                  )}

                </p>

              </div>

            </div>


            {/* PROJECT DETAILS */}

            <div className="project-details-box">

              <span>
                Project Details
              </span>

              <p>
                {selectedEnquiry.project_details}
              </p>

            </div>


            {/* MODAL ACTIONS */}

            <div className="enquiry-modal-actions">

              <a
                href={`tel:${selectedEnquiry.phone}`}
                className="modal-call-btn"
              >
                📞 Call Customer
              </a>


              <a
                href={`https://wa.me/91${selectedEnquiry.phone}`}
                target="_blank"
                rel="noreferrer"
                className="modal-whatsapp-btn"
              >
                💬 WhatsApp
              </a>


              <button
                className="modal-delete-btn"
                onClick={() =>
                  deleteEnquiry(
                    selectedEnquiry.id
                  )
                }
              >
                🗑️ Delete
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default AdminDashboard;