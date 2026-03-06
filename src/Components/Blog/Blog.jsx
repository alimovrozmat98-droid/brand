import React from 'react'
import './Blog.css'
import blogimg1 from './images/blog1.png'
import blogimg2 from './images/blog2.png'
import blogimg3 from './images/blog3.png'

const Blog = () => {
  return (
    <div className="blog">
        <div className="container">
            <div className="blog__container">
                <div className="blog__box">
                    <ul className='blog__list'>
                        <li className='blog__item'>
                            <img src={blogimg1} alt="" />
                            <div className="blog__one">
                                <h3 className='blog__title'>24/7 Support</h3>
                                <p className='blog__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                            </div>
                        </li>
                        <li className='blog__item'>
                            <img src={blogimg2} alt="" />
                            <div className="blog__one">
                                <h3 className='blog__title'>1000+ of reviews</h3>
                                <p className='blog__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                            </div>
                        </li>
                        <li className='blog__item'>
                            <img src={blogimg3} alt="" />
                            <div className="blog__one">
                                <h3 className='blog__title'>And more!</h3>
                                <p className='blog__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Blog