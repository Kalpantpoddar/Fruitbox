import React, { useEffect, useState } from 'react'
import AdminHeader from '../AdminHeader'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { apiUrl, token, fileUrl } from '../../common/Http';
import { toast } from 'react-toastify';

const EditFruitPackage = () => {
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
                const res = await fetch(apiUrl+'fruits-package/'+params.id, {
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
                    title: result.data.title,
                    slug: result.data.slug,
                    category_id: result.data.category_id,
                    description: result.data.description,
                    image: result.data.image,
                    status: result.data.status,
                }
            }
        });

    const [Category, setCategory] = useState([]);  
    const fetchCategory = async () => {
        try {
            const res = await fetch(apiUrl+'package-category', {
                'method': 'GET',
                'headers': {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                }
            })
            const result = await res.json();
            setCategory(result.data);
        }
        catch (error) {
            console.error('Error fetching category:', error);
        }
    }
        // console.log(destinations);
        useEffect(() => {
            fetchCategory();
        }, [])

    const onSubmit = async(data) => {
            const newData = { ...data, imageId: imageId }
            const res = await fetch(apiUrl+'fruits-package/'+params.id, {
                'method': 'PUT',
                'headers': {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                },
                body: JSON.stringify(newData)
            })
            const result = await res.json();
            if (result.status == true) {
                toast.success(result.message)
                navigate('/admin/fruit-packages')
            }else{
                toast.error(result.message)
            }
            
        }

    const handleFile = async(e) => {
            const formData = new FormData();
            const file = e.target.files[0]
            formData.append('image', file)
    
            await fetch(apiUrl+'temp-image', {
                'method': 'POST',
                'headers': {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                },
                body: formData
            })
            .then(response => response.json())
            .then(result => {
                if (result.status == false) {
                    toast.error(result.message.image[1])
                }else{
                    setImageId(result.data.id)
                }
            })
        }

return (
<>
< AdminHeader />
<main>
<section className='dashboard_section py-3'>
    <div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-sm-8 col-xs-12">
                <div className="dashboard_div card shadow border-0 p-3">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className='text-left text-primary'>Update Fruit Package</h3>
                            <a className="btn btn-warning ml-auto" href="/admin/fruit-packages">Go Back</a>
                        </div>
                        <div className="dashboard_form_div">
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
                                    <label htmlFor="category_id">Category</label>
                                     
                                    <select { ...register("category_id") } className={`form-control ${errors.category_id && 'is-invalid'}`}>
                                        <option value="">Select Category</option>
                                        {
                                            Category.map((item, index) => {
                                                return (
                                                    item.id == packData.category_id ? (
                                                        <option key={index} value={item.id} selected>{item.title}</option>
                                                    ) : (
                                                        <option key={index} value={item.id}>{item.title}</option>
                                                    )
                                                )
                                            })
                                        }
                                    </select>
                                    { errors.category_id && <span className='invalid-feedback'>{errors.category_id?.message}</span> }
                                </div>
                                {/* <div className="form-group">
                                    <label htmlFor="price">Price</label>
                                    <input { ...register("price") }
                                     type="number" min={0} className={`form-control`} placeholder="Enter price" />
                                </div> */}
                                <div className="form-group">
                                    <label htmlFor="description">Description</label>
                                    <textarea { ...register("description") }
                                     className="form-control" id="description" rows="3" placeholder="Enter Description"></textarea>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="image">Image</label>
                                    <input type="file" onChange={handleFile} className="form-control" />
                                    <div className="edit_img_div">
                                    {
                                        packData.image && <img src={fileUrl+'uploads/packages/'+packData.image} alt="data-image" className="edit_form_img"  />
                                    }
                                    </div>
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

export default EditFruitPackage