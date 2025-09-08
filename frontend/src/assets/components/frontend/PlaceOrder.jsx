import React, { useEffect, useState } from 'react'
import { apiUrl } from '../common/Http';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { MdCurrencyRupee } from 'react-icons/md';

const PlaceOrder = () => {
    const {register, handleSubmit, formState: { errors }} = useForm();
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
        toast.error("Error fetching Category:", error);
    }
    };
    useEffect(() => {
        fetchFruitCategory();
    }, []);

    
    const navigate = useNavigate()
    const [isDisable, setIsDisable] = useState(false);
    const onSubmit = async(data) => {
        // console.log(data)
        const res = await fetch(apiUrl+'order-enquiry', {
            'method': 'POST',
            'headers': {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        })
        const result = await res.json();
        console.log(result)
        if (result.status == true) {
            toast.success(result.message)
            navigate('/')
        }else{
            toast.error(result.message)
        }
    }

return (
<>
<section className="order_section" id='PlaceOrder'>
    <div className="inner_section py-5">
        <div className="container">
            <div className="section_title text-center mb-5">
                <h2 className='text-white'>Order Now</h2>
                <div className="text">Have questions or special requirements? Our team is here to help you with anything you need.</div>
            </div>
            <div className="row">
                <div className="col-md-6 col-sm-12">
                    <div className="order_enquiry">
                        <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="row">
                            <div className="col-md-6 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="name">Name</label>
                                    <input { ...register("name", {required: "This field is required" }) } 
                                    type="text" className={`form-control ${errors.name && 'is-invalid'}`} placeholder="Enter your name" />
                                    { errors.name && <span className='invalid-feedback'>{errors.name?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="phone">Mobile/Phone Number</label>
                                    <input { ...register("phone", {required: "This field is required" }) } 
                                    type="tel" className={`form-control ${errors.phone && 'is-invalid'}`} placeholder="Enter Mobile/Phone Number" />
                                    { errors.phone && <span className='invalid-feedback'>{errors.phone?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="email">Email</label>
                                    <input { ...register("email", {required: "This field is required" }) } 
                                    type="email" className={`form-control ${errors.email && 'is-invalid'}`} placeholder="Enter Email Address" />
                                    { errors.email && <span className='invalid-feedback'>{errors.email?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="state">State</label>
                                    <input { ...register("state") } type="text" className="form-control" placeholder="Enter State" />
                                </div>
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="city">City</label>
                                    <input { ...register("city", {required: "This field is required" }) } 
                                    type="text" className={`form-control ${errors.city && 'is-invalid'}`} placeholder="Enter City" />
                                    { errors.city && <span className='invalid-feedback'>{errors.city?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="address">Address</label>
                                    <textarea { ...register("address", {required: "This field is required" }) } 
                                    type="text" className={`form-control ${errors.address && 'is-invalid'}`} placeholder="Enter Address" ></textarea>
                                    { errors.address && <span className='invalid-feedback'>{errors.address?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="location">Location</label>
                                    <input { ...register("location", {required: "This field is required" }) } 
                                    type="text" className={`form-control ${errors.location && 'is-invalid'}`} placeholder="Enter Location" />
                                    { errors.location && <span className='invalid-feedback'>{errors.location?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-12 col-sm-12">
                                <div className="input-group">
                                    <label htmlFor="package_plan">Package Plan*</label>
                                    <select { ...register("package_plan", {required: "This field is required" }) } className={`form-control ${errors.package_plan && 'is-invalid'}`}>
                                        <option value="">Select Plan</option>
                                        {
                                        CateData && CateData.map((cate, index) => {
                                            return (
                                                <option key={index} value={cate.title}>{cate.title} - <MdCurrencyRupee /> {cate.price} </option>
                                            )
                                        })
                                        }
                                    </select>
                                    { errors.package_plan && <span className='invalid-feedback'>{errors.package_plan?.message}</span> }
                                </div>
                            </div>
                            <div className="col-md-6 col-xs-12">
                                <div className="enquiry_btn">
                                    <button type="submit" disabled={isDisable} className="btn btn_liquid">
                                        <span>Send Enquiry</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        </form>
                        
                    </div>
                </div>

                <div className="col-md-6 col-sm-12">
                    <div className="contact_map">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.0640048421665!2d88.4177624!3d26.732342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e44178d0a2d13d%3A0x55f04e27c67b4269!2sFruit%20Box!5e1!3m2!1sen!2sin!4v1749715280814!5m2!1sen!2sin" 
                        style={{ width:'100%', height:'650px',border:'0', borderRadius:'20px' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe> 
                    </div>

                    {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.0640048421665!2d88.4177624!3d26.732342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e44178d0a2d13d%3A0x55f04e27c67b4269!2sFruit%20Box!5e1!3m2!1sen!2sin!4v1749715280814!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
                </div>
            </div>
        </div>
    </div>
    
</section>
</>
)
}

export default PlaceOrder