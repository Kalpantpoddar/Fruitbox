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

const ShowFruitPackages = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [packages, setPackages] = useState([]);

  const fetchFruitPackages = async () => {
    try {
      const res = await fetch(apiUrl + 'fruits-package', {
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
      console.error('Error fetching fruit packages:', error);
    }
  };

  const deleteFruitPackages = async (id) => {
    if (confirm('Are you sure you want to delete this fruit package?')) {
      const res = await fetch(apiUrl + 'fruits-package/' + id, {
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
    fetchFruitPackages();
  }, []);

  const columns = [
    {
      name: '#',
      selector: (row, index) => index + 1,
      width: '60px',
    },
    {
      name: 'Title',
      selector: (row) => row.title,
      sortable: true,
    },
    {
      name: 'Slug',
      selector: (row) => row.slug,
      sortable: true,
    },
    {
      name: 'Description',
      selector: (row) => 
        row.description ? (
          <p className="m-0 p-1">{row.description.substring(0, 50)}...</p>
        ) : (
          <p className="alert-danger text-center m-0 p-1">No description available</p>
        ),
    },
    // {
    //   name: 'Category',
    //   selector: (row) => row.category_id,
    //   sortable: true,
    // },
    // {
    //   name: 'Image',
    //   cell: (row) =>
    //     row.image ? (
    //       <img
    //         src={fileUrl + 'public/uploads/packages/' + row.image}
    //         alt="Package Image"
    //         className="show_data_img"/>
    //     ) : (
    //       <p className="alert-danger text-center m-0 p-1">Upload an image</p>
    //     ),
    // },
    {
      name: 'Status',
      cell: (row) =>
        row.status === 1 ? (
          <span className="badge bg-success p-2">Active</span>
        ) : (
          <span className="badge bg-danger p-2">Inactive</span>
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
              to={`/admin/fruit-packages/edit/${row.id}`}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Edit Package"
              className="btn btn-success rounded-5 me-1"
            >
              <MdOutlineDriveFileRenameOutline />
            </Link>
            <Link
              to="#"
              onClick={() => deleteFruitPackages(row.id)}
              data-tooltip-id="my-tooltip"
              data-tooltip-content="Delete Package"
              className="btn btn-danger rounded-5 me-1"
            >
              <FaTrashCan />
            </Link>
            <Link
              to={`/admin/fruit-packages/view/${row.id}`}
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
        <section className="dashboard_section py-4 px-3">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="dashboard_div card shadow border-0 p-3">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h3 className="text-left text-primary">Welcome to Fruit Packages</h3>
                      <a className="btn btn-warning ml-auto" href="/admin/fruit-packages/create">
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
  );
};

export default ShowFruitPackages;
