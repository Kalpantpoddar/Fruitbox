import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import { Link, useParams } from 'react-router-dom';
import { apiUrl, fileUrl, token } from '../../common/Http';
import { FaTrashCan } from 'react-icons/fa6';
import { HiDotsHorizontal } from 'react-icons/hi';
import { MdOutlineDriveFileRenameOutline } from 'react-icons/md';
import { Tooltip as ReactTooltip, Tooltip } from 'react-tooltip'

const ViewReviews = () => {
        const params = useParams();
    const [openDropdown, setOpenDropdown] = useState(null);
    const [packData, setPackData] = useState([]);
    const fetchpackages = async () => {
        try {
            const res = await fetch(apiUrl+'reviews/'+params.id, {
                'method': 'GET',
                'headers': {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                }
            })
            const result = await res.json();
            // console.log(result)
            setPackData(result.data);
        } catch (error) {
            console.error('Error fetching package category:', error);
        }
    }

    useEffect(() => {
        fetchpackages();
    }, [])
return (
<>
<AdminHeader />
<main>
<section className='dashboard_section py-5'>
    <div className="container">
        <div className="row">
            <div className="col-12">
                <div className="dashboard_div card shadow border-0 p-3 ">
                    <div className="d-flex">
                        <div className="dashboard_title">
                            <h3 className='text-left text-primary'>Reviews Details</h3>
                            <p className='text-left'>View Reviews content.</p>
                        </div>
                        <div className="navigate_div ml-auto">
                            <Link to='/admin/reviews' className="btn btn-warning">Go Back</Link>
                        </div>
                    </div>
                    

                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <table className="table table-striped dashboard_data_table">
                                <tbody> 
                                    <tr>
                                        <th>Name:</th><td>{packData.name}</td>
                                        <th>Address:</th><td>{packData.address}</td>
                                    </tr>
                                    <tr>
                                        <th>Rating:</th><td>{packData.rating}</td>
                                    </tr>
                                    <tr>
                                        <th colSpan={4}>Review:</th>
                                    </tr>
                                    <tr>
                                        <td colSpan={4}><p>{packData.review}</p></td>
                                    </tr>
                                        
                                </tbody>
                            </table>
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

export default ViewReviews