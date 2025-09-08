import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { apiUrl, token, fileUrl } from '../../common/Http';
import { toast } from 'react-toastify';

const EditReviews = () => {
  const params = useParams();
    const navigate = useNavigate();
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);
    const [packData, setPackData] = useState(false);
    
    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm({
            defaultValues: async () => {
                const res = await fetch(apiUrl+'reviews/'+params.id, {
                    'method': 'GET',
                    'headers': {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token()}`
                    }
                })
                const result = await res.json();
                setPackData(result.data);
                return {
                    name: result.data.name,
                    address: result.data.address,
                    rating: result.data.rating,
                    review: result.data.review,
                    status: result.data.status,
                }
                
            }
        });

    const onSubmit = async(data) => {
        const res = await fetch(apiUrl+'reviews/'+params.id, {
            'method': 'PUT',
            'headers': {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token()}`
            },
            body: JSON.stringify(data)
        })
        const result = await res.json();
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
<section className='dashboard_section py-2'>
    <div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-sm-8 col-xs-12">
                <div className="dashboard_div card shadow border-0 p-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Update Package Category</h3>
                            <a className="btn btn-warning ml-auto" href="/admin/package-category">Go Back</a>
                        </div>
                        <div className="dashboard_form_div">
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

export default EditReviews