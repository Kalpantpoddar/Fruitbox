import React, { useEffect, useState } from "react";
import AdminHeader from "../AdminHeader";
import { Link, useParams } from "react-router-dom";
import { apiUrl, fileUrl, token } from "../../common/Http";
import { FaTrashCan } from "react-icons/fa6";
import { HiDotsHorizontal } from "react-icons/hi";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { Tooltip as ReactTooltip, Tooltip } from "react-tooltip";

const ViewFruitPackage = () => {
  const params = useParams();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [packData, setPackData] = useState([]);
  const fetchpackages = async () => {
    try {
      const res = await fetch(apiUrl + "fruits-package/" + params.id, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      // console.log(result)
      setPackData(result.data);
      const cateId = result.data.category_id;
    //   console.log(cateId);
      // await fetchFruitCategory(cateId);
    } catch (error) {
      console.error("Error fetching package:", error);
    }
  };

  useEffect(() => {
    // console.log("packData", packData);
    if (packData && packData.category_id) {
      fetchFruitCategory(packData.category_id);
    }
  }, [packData]);

  // console.log(cateId);

  const [CateData, setCateData] = useState();
  const fetchFruitCategory = async (catId) => {
    try {
      // console.log(apiUrl+'package-category/'+params.id);
      const res = await fetch(apiUrl + "package-category/" + catId, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setCateData(result.data);
      console.log("cat data: ", result.data);
    } catch (error) {
      console.error("Error fetching fruit Category:", error);
    }
  };

  useEffect(() => {
    fetchpackages();
  }, []);
  return (
    <>
      <AdminHeader />
      <main>
        <section className="dashboard_section py-5">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="dashboard_div card shadow border-0 p-3 ">
                  <div className="d-flex">
                    <div className="dashboard_title">
                      <h3 className="text-left text-primary">
                        Fruit Package Details
                      </h3>
                      <p className="text-left">
                        View Fruit Package Details & Manage Fruit Package
                        content.
                      </p>
                    </div>
                    <div className="navigate_div ml-auto">
                      <Link
                        to="/admin/fruit-packages"
                        className="btn btn-warning"
                      >
                        Go Back
                      </Link>
                    </div>
                  </div>

                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <table className="table table-striped dashboard_data_table">
                        <tbody>
                          <tr>
                            <th>Package ID:</th>
                            <td>{packData.id}</td>
                            <th>Name:</th>
                            <td>{packData.title}</td>
                          </tr>
                          <tr>
                            <th>Category:</th>
                            <td>{CateData ? CateData.title : ""}</td>
                            <th>Slug:</th>
                            <td>{packData.slug}</td>
                          </tr>
                          <tr>
                            <th colSpan={4}>Description:</th>
                          </tr>
                          <tr>
                            <td colSpan={4}>
                              <p>{ packData.description ? ( packData.description ) 
                              : ( <span className="alert-danger text-center p-2">No description available</span> )
                              }</p>
                            </td>
                          </tr>
                          <tr>
                            <th colSpan={4}>Image:</th>
                          </tr>
                          <tr>
                            <td colSpan={2}>
                              {packData.image == null ? (
                                <p className="alert-danger text-center">
                                  Upload an image
                                </p>
                              ) : (
                                <img
                                  src={
                                    fileUrl +
                                    "uploads/packages/" +
                                    packData.image
                                  }
                                  alt="data-image"
                                  className="view_data_img"
                                />
                              )}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Package Itinaries</h3>
                            <Link to={`/admin/package-itinerary/create/${packData.id}`} className="btn btn-primary">Create Itinerary</Link>
                        </div>

                        <table className="table table-striped dashboard_data_table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Title</th>
                                    <th>Day</th>
                                    <th>Description</th>
                                    <th>Image</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    itineryData && itineryData.map((alpha, index) => {
                                        return (
                                        <tr key={alpha.id}
                                        onMouseEnter={() => setOpenDropdown(alpha.id)}
                                        onMouseLeave={() => setOpenDropdown(null)}>
                                            <td>{index+1}</td>
                                            <td>{alpha.title}</td>
                                            <td>{alpha.day}</td>
                                            <td>{alpha.description}</td>
                                            <td>
                                            {
                                                (alpha.image == null) ?
                                                <p className='alert-danger text-center'>Upload an image</p> :
                                                <img src={fileUrl+'public/uploads/itinerary/'+alpha.image} alt="data-image" className="show_data_img"  /> 
                                            }
                                            </td>
                                            <td>
                                            {
                                                (alpha.status == 1) ?
                                                <span className="badge bg-success">Active</span> :
                                                <span className="badge bg-danger">Inactive</span>
                                            }
                                            </td>
                                            <td>
                                                <div className="view_more_div">
                                                    <div className="dropdown-container">
                                                        <button 
                                                            className="btn btn-sm btn-outline-primary rounded-5 dropdown-toggle"
                                                            onClick={(e) => e.preventDefault()}
                                                        > <HiDotsHorizontal /></button>
                                                        <div className={`dropdown-menu ${openDropdown === alpha.id ? 'show' : ''}`} >
                                                            <Link to={`/admin/package-itinerary/edit/${alpha.id}`} data-tooltip-id="my-tooltip" data-tooltip-content="Edit Itinerary" className="btn btn-success rounded-5"><MdOutlineDriveFileRenameOutline /></Link>
                                                            <Link to='' onClick={() => deleteFruitPackage(alpha.id)} data-tooltip-id="my-tooltip" data-tooltip-content="Delete Itinerary" className="btn btn-danger rounded-5"><FaTrashCan /></Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>  
                                        </tr>
                                        )
                                    })
                                }
                                
                            </tbody>
                        </table>
                    </div> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ViewFruitPackage;
