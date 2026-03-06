import React from 'react'
import './Hero.css'
import './Hero.jsx'
import heroimmg1 from './images/hero1.png'
import heroimmg2 from './images/hero2.png'
import heroimmg3 from './images/hero3.png'
import heroimmg4 from './images/hero4.png'

const Hero = () => {
    return (
        <div className="hero">
            <div className="container">
                <div className="hero__container">
                    <div className="hero__box">
                        <h1 className='hero__box'>Lorem ipsum  <span className='hero__span'>dolor</span> sit <br /> amet yo 👋</h1>
                        <ul className='hero__list'>
                            <li className='hero__item'>
                                <img src={heroimmg2} alt="" />
                                <div className="hero__one">
                                    <h3 className='hero__sytitle'>Andrew Schultz</h3>
                                    <p className='hero__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae, in tristique senectus dui pharetra sit.</p>
                                </div>
                            </li>
                            <li className='hero__item'>
                                <img src={heroimmg3} alt="" />
                                <div className="hero__one">
                                    <h3 className='hero__sytitle'>Andrew Schultz</h3>
                                    <p className='hero__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae, in tristique senectus dui pharetra sit.</p>
                                </div>
                            </li>
                            <li className='hero__item'>
                                <img src={heroimmg4} alt="" />
                                <div className="hero__one">
                                    <h3 className='hero__sytitle'>Andrew Schultz</h3>
                                    <p className='hero__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae, in tristique senectus dui pharetra sit.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <img src={heroimmg1} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Hero