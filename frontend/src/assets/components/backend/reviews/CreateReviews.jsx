import React, { useState } from 'react'
import AdminHeader from '../AdminHeader'
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../common/Http';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CreateReviews = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm();
    const navigate = useNavigate()
    const [isDisable, setIsDisable] = useState(false);
    const onSubmit = async(data) => {
        // console.log(data)
        const res = await fetch(apiUrl+'reviews', {
            'method': 'POST',
            'headers': {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token()}`
            },
            body: JSON.stringify(data)
        })
        const result = await res.json();
        console.log(result)
        if (result.status == true) {
            toast.success(result.message)
            navigate('/admin/reviews')
        }else{
            toast.error(result.message)
        }
    }
return (
<>
< AdminHeader />
<main>
<section className='dashboard_section py-4 px-3'>
    <div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-md-6 col-sm-7 col-xs-12">
                <div className="dashboard_div card shadow border-0 p-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Create Tour Package</h3>
                            <a className="btn btn-warning ml-auto" href="/admin/tour-packages">Go Back</a>
                        </div>
                        <div className="form_div">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input { ...register("name", {required: "This field is required" }) }
                                    type="text" className={`form-control ${errors.name && 'is-invalid'}`} id="name" placeholder="Enter Name" />
                                    { errors.name && <span className='invalid-feedback'>{errors.name?.message}</span> }
                                </div>
                                <div className="form-group">
                                    <label htmlFor="address">Address</label>
                                    <input { ...register("address", {required: "This field is required" }) }
                                     type="text" className={`form-control ${errors.address && 'is-invalid'}`}  id="address" placeholder="Enter Address" />
                                    { errors.address && <span className='invalid-feedback'>{errors.address?.message}</span> }
                                </div>
                                <div className="form-group">
                                    <label htmlFor="rating">Rating</label>
                                    <input { ...register("rating", {required: "This field is required" }) }
                                     type="number" min={1} max={5} className={`form-control ${errors.slug && 'is-invalid'}`}  id="rating" placeholder="Enter rating (2 days 1 nights)" />
                                    { errors.rating && <span className='invalid-feedback'>{errors.rating?.message}</span> }
                                </div>
                                
                                <div className="form-group">
                                    <label htmlFor="review">Review</label>
                                    <textarea { ...register("review") }
                                     className="form-control" id="review" rows="3" placeholder="Enter Description"></textarea>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="status">Status</label>
                                    <select { ...register("status") } className="form-control" id="status">
                                        <option value="1">Active</option>
                                        <option value="0">Block</option>
                                    </select>
                                </div>
                                <button type='submit' disabled={isDisable} className='btn btn-primary'>Submit</button>

                            </form>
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

export default CreateReviews