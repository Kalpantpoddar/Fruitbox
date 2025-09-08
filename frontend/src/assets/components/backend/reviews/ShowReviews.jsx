import React, { useEffect, useState } from 'react';
import AdminHeader from '../AdminHeader';
import { apiUrl, fileUrl, token } from '../../common/Http';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { MdOutlineDriveFileRenameOutline } from 'react-icons/md';
import { FaEye, FaTrashCan } from 'react-icons/fa6';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import { HiDotsHorizontal } from 'react-icons/hi';
import DataTable from 'react-data-table-component';

const ShowReviews = () => {
      const [openDropdown, setOpenDropdown] = useState(null);
  const [packages, setPackages] = useState([]);

  const fetchReviews = async () => {
    try {
      const res = await fetch(apiUrl + 'reviews', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setPackages(result.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const deleteReviewData = async (id) => {
    if (confirm('Are you sure you want to delete this review?')) {
      const res = await fetch(apiUrl + 'reviews/' + id, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      if (result.status === true) {
        const newPackages = packages.filter((p) => p.id !== id);
        setPackages(newPackages);
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const columns = [
    {
      name: '#',
      selector: (row, index) => index + 1,
      width: '60px',
    },
    {
      name: 'Name',
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: 'review',
      selector: (row) => row.review,
      sortable: true,
    },
    {
      name: 'Address',
      selector: (row) => row.address,
      sortable: true,
    },
    {
      name: 'Rating',
      selector: (row) => row.rating,
    },
    {
      name: 'Status',
      cell: (row) =>
        row.status === 1 ? (
          <span className="badge bg-success">Active</span>
        ) : (
          <span className="badge bg-danger">Inactive</span>
        ),
    },
    {
      name: 'Action',
      cell: (row) => (
        <div
          className="position-relative view_more_div"
          onMouseEnter={() => setOpenDropdown(row.id)}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <button className="btn btn-sm btn-outline-primary rounded-5">
            <HiDotsHorizontal />
          </button>
          <div className={`dropdown-menu ${openDropdown === row.id ? 'show' : ''} mt-0`}>
            <Link
              to={`/admin/reviews/edit/${row.id}`}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Edit Package"
              className="btn btn-success rounded-5 me-1"
            >
              <MdOutlineDriveFileRenameOutline />
            </Link>
            <Link
              to="#"
              onClick={() => deleteReviewData(row.id)}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Delete Category"
              className="btn btn-danger rounded-5 me-1"
            >
              <FaTrashCan />
            </Link>
            <Link
              to={`/admin/reviews/view/${row.id}`}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="View Package"
              className="btn btn-primary rounded-5"
            >
              <FaEye />
            </Link>
          </div>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];
return (
<>
      <AdminHeader />
      <main>
        <section className="dashboard_section py-2">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="dashboard_div card shadow border-0 p-3">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h3 className="text-left text-primary">Welcome to Reviews List</h3>
                      <a className="btn btn-warning ml-auto" href="/admin/reviews/create">
                        Create New
                      </a>
                    </div>

                    <DataTable
                      columns={columns}
                      data={packages}
                      pagination
                      highlightOnHover
                      responsive
                      striped
                      fixedHeader
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ReactTooltip id="my-tooltip" />
</>
)
}

export default ShowReviews