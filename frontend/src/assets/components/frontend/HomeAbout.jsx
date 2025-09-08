import { PiArrowBendDownRightBold } from 'react-icons/pi'
import { ImagePath } from '../../../constants/ImagePath'
import { useEffect, useRef, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const HomeAbout = () => {
    const settings = {
    dots: false,
    fade: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: false,
    nav: false,
    autoplay: true,
  };
return (
<>
<section className="juice-section">
    {/* <div className="section-text">yummy</div> */}
    {/* <div className="pattern-layer"></div>
    <div className="pattern-layer-two"></div> */}
    <div className="auto-container">
        <div className="row clearfix">
            <div className="image-column col-lg-6 col-md-6 col-sm-12">
                <div className="slider-container">
                    <Slider {...settings}>
                        <div>
                        <img src={ImagePath.FruitBanner1} />
                        </div>
                        <div>
                        <img src={ImagePath.FruitBanner2} />
                        </div>
                        <div>
                        <img src={ImagePath.FruitBanner3} />
                        </div>
                        {/* <div>
                        <img src={ImagePath.FruitBanner4} />
                        </div> */}
                    </Slider>
                </div>
            </div>
            
            
            <div className="content-column col-lg-6 col-md-6 col-sm-12">
                <div className="inner-column">
                    
                    <div className="sec-title">
                        <h2>Fresh Fruit for Delivery</h2>
                        <div className="separate"></div>
                        <div className="text">Experience the future of fruit delivery with our curated boxes of premium, hand-picked fresh fruits delivered right to your doorstep.</div>
                    </div>
                    <a href="" className="theme-btn btn-style-two clearfix"><span className="icon"><PiArrowBendDownRightBold /></span>Order Now</a>
                </div>
            </div>
            
        </div>
    </div>
</section>
</>
)
}

export default HomeAbout