import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { BsCurrencyRupee } from 'react-icons/bs'
import { FaArrowRight, FaCheck } from 'react-icons/fa'
import { GiCheckMark } from 'react-icons/gi'
import { apiUrl } from '../common/Http'

const Subscription = () => {
    const [CateData, setCateData] = useState();
    const fetchFruitCategory = async () => {
    try {
        // console.log(apiUrl+'package-category/'+params.id);
        const res = await fetch(apiUrl + "get-category", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
        },
        });
        const result = await res.json();
        setCateData(result.data);
        // console.log("cat data: ", result.data);
    } catch (error) {
        console.error("Error fetching Category:", error);
    }
    };
    useEffect(() => {
        fetchFruitCategory();
    }, []);
return (
<>
<section className='subscription_section py-5'>
<div className="container">
    <div className="section_title text-center mb-5">
        <h2 className='text-white'>Choose Your Plan</h2>
        <div className="separate"></div>
        <div className="text text-white">Select a plan that best suits your needs. Freshness delivered daily. <span className='text-success'>These Prices can vary from cities!</span></div>
    </div>
    <Row lg={4} md={3} sm={2} xs={1}>
        {
            CateData && CateData.map((cate, index) => {
                return (
                <Col key={index}>
                    <div className="card card-body sbscription_content">
                        <h3>{cate.title}</h3>
                        <span>Popular choice</span>
                        <h4><BsCurrencyRupee /> {cate.price} <span>/month</span></h4>
                        <ul className='list-unstyled mb-3'>
                            <li><GiCheckMark /> {cate.fruits} fruits</li>
                            <li><GiCheckMark /> {cate.vegetables} vegetables</li>
                            <li><GiCheckMark /> {cate.dry_fruits} dry fruits</li>
                            <li><GiCheckMark /> {cate.weight_range}g</li>
                        </ul>
                        <div className="btn_div text-center">
                            <a href="#" className='btn btn-success rounded-pill'>Get Started  <FaArrowRight /></a>
                        </div>
                    </div>
                </Col>
                )
            })
        }

        {/* <Col>
            <div className="card card-body sbscription_content">
                <h3>Basic</h3>
                <span>Best value</span>
                <h4><BsCurrencyRupee /> 2499 <span>/month</span></h4>
                <ul className='list-unstyled mb-3'>
                    <li><GiCheckMark /> 4 fruits</li>
                    <li><GiCheckMark /> 2 vegetables</li>
                    <li><GiCheckMark /> 2 dry fruits</li>
                    <li><GiCheckMark /> 500-600g</li>
                </ul>
                <div className="btn_div text-center">
                    <a href="#" className='btn btn-success rounded-pill'>Get Started  <FaArrowRight /></a>
                </div>
            </div>
        </Col>
        <Col>
            <div className="card card-body sbscription_content popular_tag">
                <span className="card_tag">Most Popular</span>
                <h3>Premium</h3>
                <span>Ultimate package</span>
                <h4><BsCurrencyRupee /> 2999 <span>/month</span></h4>
                <ul className='list-unstyled mb-3'>
                    <li><GiCheckMark /> 4 fruits</li>
                    <li><GiCheckMark /> 3 vegetables</li>
                    <li><GiCheckMark /> 2 dry fruits</li>
                    <li><GiCheckMark /> 500-650g</li>
                </ul>
                <div className="btn_div text-center">
                    <a href="#" className='btn btn-success rounded-pill'>Get Started  <FaArrowRight /></a>
                </div>
            </div>
        </Col> */}
    </Row>
</div>
</section>
</>
)
}

export default Subscription