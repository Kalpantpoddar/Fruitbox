import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import { useForm } from 'react-hook-form';
import { apiUrl, token } from '../../common/Http';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const CreatePackageCategory = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm();
    const navigate = useNavigate()
    const [isDisable, setIsDisable] = useState(false);
    const onSubmit = async(data) => {
        const res = await fetch(apiUrl+'package-category', {
            'method': 'POST',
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
            navigate('/admin/package-category')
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
            <div className="col-md-6 col-sm-7 col-xs-12">
                <div className="dashboard_div card shadow border-0 p-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Create Package Category</h3>
                            <a className="btn btn-warning ml-auto" href="/admin/package_category">Go Back</a>
                        </div>
                        <div className="form_div">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="form-group">
                                    <label htmlFor="title">Title</label>
                                    <input { ...register("title", {required: "This field is required" }) }
                                    type="text" className={`form-control ${errors.title && 'is-invalid'}`} id="title" placeholder="Enter Title" />
                                    { errors.title && <span className='invalid-feedback'>{errors.title?.message}</span> }
                                </div>
                                <div className="form-group">
                                    <label htmlFor="slug">Slug</label>
                                    <input { ...register("slug", {required: "This field is required" }) }
                                     type="text" className={`form-control ${errors.slug && 'is-invalid'}`}  id="slug" placeholder="Enter Slug" />
                                    { errors.slug && <span className='invalid-feedback'>{errors.slug?.message}</span> }
                                </div>
                                <div className="form-group">
                                    <label htmlFor="tagline">Tagline</label>
                                    <input { ...register("tagline") }
                                     type="text" className="form-control"  id="tagline" placeholder="Enter tagline" />
                                    
                                </div>
                                
                                
                                
                                <div className="d-flex justify-content-between">
                                    <div className="form-group w-50 me-2">
                                        <label htmlFor="fruits">Fruits</label>
                                        <input { ...register("fruits", {required: "This field is required" }) }
                                        type="number" min={0} className={`form-control ${errors.fruits && 'is-invalid'}`}  placeholder="Enter number of fruits" />
                                        { errors.fruits && <span className='invalid-feedback'>{errors.fruits?.message}</span> }
                                    </div>
                                    <div className="form-group w-50">
                                        <label htmlFor="vegetables">Vegetables</label>
                                        <input { ...register("vegetables", {required: "This field is required" }) }
                                        type="number" min={0} className={`form-control ${errors.vegetables && 'is-invalid'}`}  placeholder="Enter number of Vegetables" />
                                        { errors.vegetables && <span className='invalid-feedback'>{errors.vegetables?.message}</span> }
                                    </div>
                                </div>
                                
                                <div className="d-flex justify-content-between ">
                                    <div className="form-group w-50 me-2">
                                        <label htmlFor="sprouts">Sprouts</label>
                                        <input { ...register("sprouts") }
                                        type="number" min={0} className={`form-control`}  placeholder="Enter number of sprouts" />
                                    </div>
                                    <div className="form-group w-50">
                                        <label htmlFor="dry_fruits">Dry Fruits</label>
                                        <input { ...register("dry_fruits")}
                                        type="number" min={0} className={`form-control`}  placeholder="Enter number of Dry Fruits" />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between">
                                    <div className="form-group w-50 me-2">
                                        <label htmlFor="price">Price</label>
                                        <input { ...register("price") }
                                        type="number" min={0} className={`form-control`}  placeholder="Enter price" />
                                    </div>
                                    <div className="form-group w-50">
                                        <label htmlFor="weight_range">Weight Range</label>
                                        <input { ...register("weight_range", {required: "This field is required" })}
                                        type="text" className={`form-control ${errors.weight_range && 'is-invalid'}`}   placeholder="Enter number of Weight Range" />
                                        { errors.weight_range && <span className='invalid-feedback'>{errors.weight_range?.message}</span> }
                                    </div>
                                </div>
                                

                                <div className="form-group">
                                    <label htmlFor="description">Description</label>
                                    <textarea { ...register("description") }
                                     className="form-control" id="description" rows="3" placeholder="Enter Description"></textarea>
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

export default CreatePackageCategory