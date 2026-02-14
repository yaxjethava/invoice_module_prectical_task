import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./InvoiceList.css";

const InvoiceList = () => {

    const [allData, setAllData] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [entriesPerPage, setEntriesPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const navigate = useNavigate();

    const getData = async () => {
        try {
            const res = await axios.get("http://localhost:5050/");
            setAllData(res.data.data);
        } catch (error) {
            console.log(error.message);
            setAllData([]);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5050/deleteData/${id}`);
            alert("Deleted Successfully");
            getData();
        } catch (error) {
            console.log(error.message);
        }
    };

    const handleEdit = (item) => {
        navigate("/edit-invoice", { state: item });
    };

    // Search Filter
    const filteredData = allData.filter((item) =>
        item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customerNumber.includes(searchTerm)
    );

    //  Pagination Logic
    const indexOfLast = currentPage * entriesPerPage;
    const indexOfFirst = indexOfLast - entriesPerPage;
    const currentData = filteredData.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filteredData.length / entriesPerPage);

    return (
        <div className="invoice-container">
            <h2>Invoice List</h2>

            <div className="table-top">
                <div>
                    Show
                    <select
                        value={entriesPerPage}
                        onChange={(e) => {
                            setEntriesPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        <option value={1}>1</option>
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                    entries
                </div>

                <div>
                    Search:
                    <input
                        type="text"
                        placeholder="Search name or number"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            <div className="table-wrapper">
                <table className="invoice-table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Invoice No</th>
                            <th>Date</th>
                            <th>Customer</th>
                            <th>Number</th>
                            <th>GST %</th>
                            <th>GST Amount</th>
                            <th>Grand Total</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentData.length > 0 ? (
                            currentData.map((item, index) => (
                                <tr key={item._id}>
                                    <td>{indexOfFirst + index + 1}</td>
                                    <td>{item.invoiceNumber}</td>
                                    <td>{item.invoiceDate}</td>
                                    <td>{item.customerName}</td>
                                    <td>{item.customerNumber}</td>
                                    <td>{item.gstPercentage}%</td>
                                    <td>₹ {item.gstAmount}</td>
                                    <td>₹ {item.grandTotal}</td>
                                    <td className="action-icons">
                                        <FaEdit
                                            className="edit-icon"
                                            onClick={() => handleEdit(item)}
                                        />
                                        <FaTrash
                                            className="delete-icon"
                                            onClick={() => handleDelete(item._id)}
                                        />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="no-data">
                                    No Data Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    Previous
                </button>

                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        className={currentPage === i + 1 ? "active" : ""}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default InvoiceList;
