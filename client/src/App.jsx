import React from 'react'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import InvoiceList from './InvoiceList'
import Navbar from './Navbar'
import Add_invoice from './Add_invoice'
import Edit_invoice from './Edit_invoice'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<InvoiceList />} />
        <Route path="/invoice_Add" element={<Add_invoice />} />
        <Route path="/edit-invoice" element={<Edit_invoice />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
