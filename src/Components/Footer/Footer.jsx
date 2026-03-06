import React from 'react'
import './Footer.css'
import footer from './images/footer1.png'

const Footer = () => {
  return (
    <div className="footer">
        <div className="container">
            <div className="footer__container">
                <img src={footer} alt="" />
                <div className="footer__box">
                    <a className='footer__link' href="#">About us</a>
                    <a className='footer__link' href="#">Products</a>
                    <a className='footer__link' href="#">Careers</a>
                    <button className='footer__button'>Contact us</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer