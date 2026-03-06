import React from 'react'
import './About.css'
import aboutimg1 from './images/about1.png'
import aboutimg2 from './images/about2.png'
import aboutimg3 from './images/about3.png'

const About = () => {
  return (
    <div className="about">
        <div className="container">
            <div className="about__container">
                <div className="about__box">
                    <h1 className='about__title'>Trusted by</h1>
                    <p className='about__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Vitae, in tristique senectus dui pharetra sit.</p>
                </div>
                <div className="box__one">
                    <img src={aboutimg1} alt="" />
                    <img src={aboutimg2} alt="" />
                    <img src={aboutimg3} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default About