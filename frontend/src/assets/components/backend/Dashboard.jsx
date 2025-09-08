import React, { useEffect, useState } from 'react'
import AdminHeader from './AdminHeader'
import { apiUrl, token } from '../common/Http';
import DataTable from 'react-data-table-component';
import moment from 'moment';
import DashboardDataList from './DashboardDataList';


const Dashboard = () => {
      const [enquiry, setEnquiry] = useState([]);
      const [filteredEnquiry, setFilteredEnquiry] = useState([]);
      const [searchText, setSearchText] = useState("");
    
      const fetchEnquiry = async () => {
        try {
          const res = await fetch(apiUrl + "order-enquiry-list", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: `Bearer ${token()}`,
            },
          });
          const result = await res.json();
          setEnquiry(result.data);
          setFilteredEnquiry(result.data);
        } catch (error) {
          console.error("Error fetching Order Enquiries:", error);
        }
      };
    
      useEffect(() => {
        fetchEnquiry();
      }, []);
    
      useEffect(() => {
        const lowerSearch = searchText.toLowerCase();
        const filtered = enquiry.filter((item) => {
          return (
            item.package_plan?.toLowerCase().includes(lowerSearch) ||
            item.name?.toLowerCase().includes(lowerSearch) ||
            item.email?.toLowerCase().includes(lowerSearch) ||
            item.phone?.toLowerCase().includes(lowerSearch)||
            item.state?.toLowerCase().includes(lowerSearch) ||
            item.city?.toLowerCase().includes(lowerSearch)
          );
        });
        setFilteredEnquiry(filtered);
      }, [searchText, enquiry]);
    
      const columns = [
        {name: "#",selector: (row, index) => index + 1,width: "60px",},
        {name: "Name",selector: (row) => row.name,sortable: true,},
        {name: "Email",selector: (row) => row.email,sortable: true,},
        {name: "Phone Number",selector: (row) => row.phone,sortable: true,},
        {name: "Subscription Package",selector: (row) => row.package_plan,sortable: true,},
        {name: "State",selector: (row) => row.state,sortable: true,},
        {name: "City",selector: (row) => row.city,sortable: true,},
        {name: "Address",selector: (row) => row.address,sortable: true,},
        {name: "Location",selector: (row) => row.location,sortable: true,},
        {name: "Sending Date",selector: (row) => moment(row.created_at).format("lll"),sortable: true,},
      ];
return (
<>
< AdminHeader />
<main>
<section className='dashboard_section py-4 px-3'>
    <div className="container-fluid">
        <div className="row">
            <div className="col-12">
                <div className="dashboard_div card shadow border-0 p-3">
                    <h2 className='text-left text-primary'>Welcome to the Dashboard Console</h2>
                    <p className='text-left'>Manage your content and settings from here.</p>
                    
                    < DashboardDataList />
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Contact Enquiries</h3>
                        </div>
                        <div className=" d-block mb-3 text-right">
                        <input
                            type="text"
                            className="form-control w-25 py-4"
                            placeholder="Search by name, email, phone or package..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                        <DataTable
                            columns={columns}
                            data={filteredEnquiry}
                            pagination
                            highlightOnHover
                            striped
                            responsive
                            />
                        </div>
                    </div>
                </div>
                
                    
            </div>
        </div>
    </div>
</section>
</main>
</>
)
}

export default Dashboard