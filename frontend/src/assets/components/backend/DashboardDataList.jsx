import React, { useEffect, useState } from "react";
import { apiUrl, axiosInstance, token } from "../common/Http";
import axios from "axios";

const DashboardDataList = () => {
    const [OrderEnquiry, setOrderEnquiry] = useState([]);
    const [Packages, setPackages] = useState([]);
    const [Category, setCategory] = useState([]);
    const [Faqs, setFaqs] = useState([]);
    const [Reviews, setReviews] = useState([]);

//   const fetchCategory = async () => {
//     try {
//         const res = await axiosInstance.get('get-category')
//         const resData = res.data;
//         console.log("Category Result", resData);
//     } catch (error) {
//         console.error("Error fetching Category List:", error);
//     }
//   };

    const fetchData = async (endPoint, setData) => {
        try {
            const data  = await axiosInstance.get(endPoint);
            console.log("All data: ", data?.data?.data);
            setData(data?.data?.data || []);
        } catch (error) {
            console.error(`Error fetching ${endPoint}:`, error);
            setData([]);
        }
    }

  useEffect(() => {
    const loadDashboardData = async () => {
    //   setLoading(true);
      await Promise.all([
        fetchData('fruits-package', setPackages),
        fetchData('package-category', setCategory),
        fetchData('order-enquiry-list', setOrderEnquiry),
        fetchData('faqs', setFaqs),
        fetchData('reviews', setReviews)
      ]);
    //   setLoading(false);
    };
    loadDashboardData();
  }, [ ]);
  return (
    <>
      <div className="dashboard_all_data">
        <div className="row">
            <DashboardCard title="All Fruits Packages" count={Packages?.length} className="text-success" />
            <DashboardCard title="All Package Categories" count={Category?.length} className="text-danger" />
            <DashboardCard title="All Order Enquiries" count={OrderEnquiry?.length} className="text-primary" />
            <DashboardCard title="All Faqs" count={Faqs?.length} className="text-primary" />
            <DashboardCard title="All Reviews" count={Reviews?.length} className="text-primary" />

          {/* <div className="col-lg-3 col-md-3 col-sm-3 col-xs-12">
            <div className="dashboard_table_data_div shadow text-dark mb-3">
              <h5 className="text-success">All Destinations</h5>
              <span>{destData.length}</span>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
};

const DashboardCard = ({ title, count, className }) => (
<div className="col-lg-3 col-md-3 col-sm-3 col-xs-12">
    <div className="dashboard_table_data_div shadow text-dark mb-3">
    <h5 className={className}>{title}</h5>
    <span>{count}</span>
    </div>
</div>
);

export default DashboardDataList;
