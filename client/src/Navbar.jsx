import React from 'react'
import './navbar.css'
import { useNavigate } from 'react-router-dom'
const Navbar = () => {

    const navigate = useNavigate();

    return (
        <header>

            <h2>Invoice module</h2>

            <div className="links">
                <button onClick={()=>navigate('/')}>Invoice list</button>
                <button onClick={()=>navigate('/invoice_Add')}>Invoice Add</button>
            </div>
        </header>
    )
}

export default Navbar
