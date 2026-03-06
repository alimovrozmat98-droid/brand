import React from 'react'
import './Header.css'
import logo from './images/logo.png'

const Header = () => {
  return (
    <div className="header">
        <div className="container">
            <div className="header__container">
                <img className='header__logo' src={logo} alt="" />
                <div className="header__box">
                    <a className='header__link' href="#">About us</a>
                    <a className='header__link' href="#">Products</a>
                    <a className='header__link' href="#">Careers</a>
                    <button className='header__button'>Contact us</button>
                </div>
            </div>
        </div>
    </div>
  ) 
}

export default Header