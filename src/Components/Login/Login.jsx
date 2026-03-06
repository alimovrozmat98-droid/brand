import React from 'react'
import './Login.css'
import login from './images/login1.png'

const Login = () => {
  return (
    <div className="login">
        <div className="container">
            <img src={login} alt="" />
            <div className="login__box">
                <form>
                    <h1 className='login__title'>Register interest</h1>
                    <p className='login__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae, in tristique senectus dui pharetra sit.</p>
                    <label htmlFor="">Name *</label>
                    <input type="text" placeholder='Enter your name' />
                    <label htmlFor="">Company</label>
                    <input type="text" placeholder='Enter your company name' />
                    <label htmlFor="">Email address *</label>
                    <input type="text" placeholder='Enter your email address' />
                    <button className='login__button'>Submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default Login