import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Add_invoice.css";

const Edit_invoice = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const invoiceData = location.state;

    const today = new Date().toISOString().split("T")[0];

    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [invoiceDate, setInvoiceDate] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerNumber, setCustomerNumber] = useState("");
    const [gstPercentage, setGstPercentage] = useState(0);
    const [items, setItems] = useState([]);

    //  Prefill Data
    useEffect(() => {
        if (invoiceData) {
            setInvoiceNumber(invoiceData.invoiceNumber);
            setInvoiceDate(invoiceData.invoiceDate);
            setCustomerName(invoiceData.customerName);
            setCustomerNumber(invoiceData.customerNumber);
            setGstPercentage(invoiceData.gstPercentage);
            setItems(invoiceData.items);
        }
    }, [invoiceData]);

    // 🔹 Item Change
    const handleItemChange = (index, field, value) => {
        const updatedItems = [...items];
        updatedItems[index][field] = value;

        if (field === "price" || field === "quantity") {
            updatedItems[index].total =
                updatedItems[index].price * updatedItems[index].quantity;
        }

        setItems(updatedItems);
    };

    const addItem = () => {
        setItems([...items, { description: "", price: 0, quantity: 0, total: 0 }]);
    };

    const removeItem = (index) => {
        const updatedItems = items.filter((_, i) => i !== index);
        setItems(updatedItems);
    };

    // 🔹 Calculations
    const subtotal = items.reduce((acc, item) => acc + item.total, 0);
    const gstAmount = (subtotal * gstPercentage) / 100;
    const grandTotal = subtotal + gstAmount;

    // 🔹 Update Submit
    const handleUpdate = async (e) => {
        e.preventDefault();

        const updatedInvoice = {
            invoiceNumber,
            invoiceDate,
            customerName,
            customerNumber,
            items,
            subtotal,
            gstPercentage,
            gstAmount,
            grandTotal
        };

        console.log(updatedInvoice);

        try {

            const updatedData = await axios.put(`http://localhost:5050/update/${invoiceData._id}`, updatedInvoice);

            if (updatedData) {
                alert("Invoice Updated Successfully ");
                // back to invoice list page
                navigate("/");
            }
            else {
                alert("Invoice not Updated ");
            }


        } catch (error) {
            console.log(error.message);
            alert("Update Failed ");
        }
    };
    return (
        <>
            <div className="add-invoice-container">
                <div className="invoice-card">
                    <h2>Edit Invoice</h2>

                    <form onSubmit={handleUpdate}>

                        {/* Top Section */}
                        <div className="form-grid">

                            <div className="form-group">
                                <label>Invoice Number</label>
                                <input type="text" value={invoiceNumber} readOnly disabled />
                            </div>

                            <div className="form-group">
                                <label>Invoice Date</label>
                                <input
                                    type="date"
                                    value={invoiceDate}
                                    max={today}
                                    onChange={(e) => setInvoiceDate(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Customer Name</label>
                                <input
                                    type="text"
                                    value={customerName}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^[A-Za-z\s]*$/.test(value)) {
                                            setCustomerName(value);
                                        }
                                    }}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Customer Number</label>
                                <input
                                    type="tel"
                                    value={customerNumber}
                                    maxLength={10}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (/^\d*$/.test(value)) {
                                            setCustomerNumber(value);
                                        }
                                    }}
                                    required
                                />
                            </div>

                        </div>

                        {/* Items Section */}
                        <div className="items-section">
                            <h3>Items</h3>

                            <div className="item-header">
                                <span>Description</span>
                                <span>Price</span>
                                <span>Quantity</span>
                                <span>Total</span>
                            </div>

                            {items.map((item, index) => (
                                <div key={index} className="item-row">

                                    <input
                                        type="text"
                                        value={item.description}
                                        onChange={(e) =>
                                            handleItemChange(index, "description", e.target.value)
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        value={item.price}
                                        onChange={(e) =>
                                            handleItemChange(index, "price", Number(e.target.value))
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            handleItemChange(index, "quantity", Number(e.target.value))
                                        }
                                        required
                                    />

                                    <input
                                        type="number"
                                        value={item.total}
                                        readOnly
                                        className="readonly"
                                    />

                                    {items.length > 1 && (
                                        <button
                                            type="button"
                                            className="remove-btn"
                                            onClick={() => removeItem(index)}
                                        >
                                            Remove
                                        </button>
                                    )}

                                </div>
                            ))}

                            <button type="button" className="add-btn" onClick={addItem}>
                                + Add Item
                            </button>
                        </div>

                        {/* GST + Summary */}
                        <div className="summary-section">

                            <div className="gst-box">
                                <label>GST %</label>
                                <select
                                    value={gstPercentage}
                                    onChange={(e) => setGstPercentage(Number(e.target.value))}
                                >
                                    <option value="0">Select</option>
                                    <option value="5">5%</option>
                                    <option value="10">10%</option>
                                    <option value="18">18%</option>
                                </select>
                            </div>

                            <div className="total-box">
                                <p>Subtotal: ₹ {subtotal.toFixed(2)}</p>
                                <p>GST Amount: ₹ {gstAmount.toFixed(2)}</p>
                                <h3>Grand Total: ₹ {grandTotal.toFixed(2)}</h3>
                            </div>

                        </div>

                        <button type="submit" className="submit-btn">
                            Update Invoice
                        </button>

                    </form>
                </div>
            </div>
        </>
    );

};

export default Edit_invoice;
