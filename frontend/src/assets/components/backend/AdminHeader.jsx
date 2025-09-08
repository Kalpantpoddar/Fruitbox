import React, { useEffect, useState, useRef, useContext } from 'react';
import "../../css/AdminHeader.css";
import { ImagePath } from './../../../constants/ImagePath';
import { HiMiniBars3CenterLeft } from 'react-icons/hi2';
import { FaBars } from 'react-icons/fa6';
import { IoMdClose } from 'react-icons/io';
import { AuthContext } from './context/Auth'; 
import 'react-tooltip/dist/react-tooltip.css'
import "../../css/Dashboard.css";


const AdminHeader = () => {
    const {logout} = useContext(AuthContext);

    const [isOpen, setIsopen] = useState(false);
    const ToggleSidebar = () => {
        isOpen === true ? setIsopen(false) : setIsopen(true);
    }

return (
<>
<div className="admin_sidebarm-0">
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-md">
        <div className="container-fluid">
            
            <div className="form-inline ml-2">
                <div className="btn btn-outline-success" onClick={ToggleSidebar} >
                    < FaBars />
                </div>
            </div>
            <a className="navbar-brand text-primary ml-3 mr-auto" href='/'>
                <img src={ImagePath.Logo} alt="Logo" className="logo" />
            </a>
        </div>
    </nav>
    <div className={`sidebar ${isOpen == true ? 'active' : ''}`}>
        <div className="sd-header">
            <h4 className="mb-0">
            <img src={ImagePath.Logo} alt="Logo" className="logo" />
            </h4>
            <div className="btn btn-outline-success" onClick={ToggleSidebar}>< IoMdClose /></div>
        </div>
        <div className="sd-body">
            <ul>
                <li><a className="sd-link" href="/admin/dashboard">Dashboard</a></li>
                <li><a className="sd-link" href="/admin/fruit-packages">Fruits Package</a></li>
                <li><a className="sd-link" href="/admin/package-category">Package Category</a></li>
                <li><a className="sd-link" href="/admin/reviews">Reviews</a></li>
                <li><a className="sd-link" href="/admin/faqs">FAQs</a></li>
                
                {/* <li><a className="sd-link" href='/admin/order-enquiries'>Order Enquiry</a></li> */}
                {/* <li><a className="sd-link">Admin Details</a></li> */}
                <li><button onClick={logout} className="btn btn-warning">Log Out</button></li>
            </ul>
        </div>
    </div>
    <div className={`sidebar-overlay ${isOpen == true ? 'active' : ''}`} onClick={ToggleSidebar}></div>
</div>
</>
);
};

export default AdminHeader;
