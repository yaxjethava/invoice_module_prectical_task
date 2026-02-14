import React, { useState, useEffect } from "react";
import './Add_invoice.css'
import axios from "axios";
const Add_invoice = () => {


    const today = new Date().toISOString().split("T")[0];

    const [invoiceNumber, setInvoiceNumber] = useState("INV0001");
    const [invoiceDate, setInvoiceDate] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerNumber, setCustomerNumber] = useState("");
    const [gstPercentage, setGstPercentage] = useState(0);

    const [items, setItems] = useState([
        { description: "", price: 0, quantity: 0, total: 0 }
    ]);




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

    const subtotal = items.reduce((acc, item) => acc + item.total, 0);
    const gstAmount = (subtotal * gstPercentage) / 100;
    const grandTotal = subtotal + gstAmount;

    // reset form data
    const resetForm = () => {
        setInvoiceDate("");
        setCustomerName("");
        setCustomerNumber("");
        setGstPercentage(0);
        setItems([{ description: "", price: 0, quantity: 0, total: 0 }]);

        // Re-fetch next invoice number
        fetchInvoices();
    };


    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const invoiceData = {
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

        try {
            const sendData = await axios.post(
                "http://localhost:5050/addItemData",
                invoiceData
            );

            if (sendData.data) {
                alert("Invoice Submitted Successfully");
                resetForm();
            }

        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    };


    const fetchInvoices = async () => {
        try {
            const res = await axios.get("http://localhost:5050/");
            const invoices = res.data.data;

            // If no invoices in DB
            if (!invoices || invoices.length === 0) {
                setInvoiceNumber("INV0001");
                return;
            }

            // Extract numeric part
            const numbers = invoices.map(inv =>
                parseInt(inv.invoiceNumber.replace("INV", ""))
            );

            const maxNumber = Math.max(...numbers);
            const nextNumber = maxNumber + 1;

            const formattedNumber = `INV${nextNumber
                .toString()
                .padStart(4, "0")}`;

            setInvoiceNumber(formattedNumber);

        } catch (error) {
            console.error("Error fetching invoices:", error);
            setInvoiceNumber("INV0001"); // fallback safety
        }
    };

    useEffect(() => {


        fetchInvoices();
    }, []);


    return (

        <>
            <div className="add-invoice-container">
                <div className="invoice-card">
                    <h2>Create Invoice</h2>

                    <form onSubmit={handleSubmit}>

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

                            {/* Header Row */}
                            <div className="item-header">
                                <span>Description</span>
                                <span>Price</span>
                                <span>Quantity</span>
                                <span>Total</span>
                            </div>

                            {items.map((item, index) => (
                                <div key={index} className="item-row">

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            value={item.description}
                                            onChange={(e) =>
                                                handleItemChange(index, "description", e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="number"
                                            value={item.price}
                                            onChange={(e) =>
                                                handleItemChange(index, "price", Number(e.target.value))
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) =>
                                                handleItemChange(index, "quantity", Number(e.target.value))
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="number"
                                            value={item.total}
                                            readOnly
                                            className="readonly"
                                        />
                                    </div>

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
                            Submit Invoice
                        </button>

                    </form>
                </div>
            </div>
        </>
    );
};

export default Add_invoice;
