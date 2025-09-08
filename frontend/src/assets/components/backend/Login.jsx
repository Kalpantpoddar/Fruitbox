import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './context/Auth';
import { toast } from 'react-toastify'
import { apiUrl } from '../common/Http';

const Login = () => {
    const {login} = useContext(AuthContext)
    const {register, formState: {errors}, handleSubmit} = useForm()
    const navigate = useNavigate()

    const onSubmit = async (data) => {
    const res = await fetch(apiUrl+'authenticate', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    const result = await res.json()

    if (result.status == false) {
      toast.error(result.message)
    }else{
      const userInfo = {
        id: result.id,
        token: result.token,
      }
  
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      login(userInfo)
      navigate('/admin/dashboard')
    }
    // console.log(result)
  }
    

return (
<>
<section className="login_section" id=''>
    <div className="inner_section">
        <div className="container">
                <div className="row">
                    <div className="col-lg-5 col-md-6 col-sm-8 col-xs-10 mx-auto">
                        <div className="login_div">
                            <h2 className='text-center'>Login</h2>
                            <p className='text-center'>Please enter your credentials to login.</p>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="input-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email"
                                        { ...register('email', {required: "this field is required",
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: 'Invalid email address'
                                            }
                                            }) }
                                        className={`form-control ${errors.email && 'is-invalid'}`} placeholder='Enter your email' />
                                    { errors.email && <span className='invalid-feedback'>{errors.email?.message}</span> }
                                </div>
                                <div className="input-group">
                                    <label htmlFor="password">password</label>
                                    <input type="password"
                                    { ...register('password', {required: "this field is required"}) }
                                     className={`form-control ${errors.password && 'is-invalid'}`} placeholder='Enter Password' />
                                    { errors.password && <span className='invalid-feedback'>{errors.password?.message}</span> }
                                </div>
                                <div className="input-group">
                                    <button type="submit" className='btn'>Login</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
        </div>
    </div>
  
</section>
</>
)
}

export default Login