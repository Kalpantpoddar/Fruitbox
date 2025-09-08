import React from 'react'
import { ImagePath } from '../../../constants/ImagePath'

const Features = () => {
return (
<>
<div className="feature_section py-5" id='Features'>
    <div className="container">
        <div className="section_title text-center mb-4">
            <h2 className='text-white'>Featured Collection</h2>
            {/* <div className="separate"></div> */}
            <div className="text">Experience the future of fruit delivery with our curated boxes of premium, hand-picked fresh fruits.</div>
        </div>
        <div className="row">
            <div className="col-md-4 col-sm-4 col-xs-12">
                <div className="feature_div">
                    <div className="feature_img">
                        <img src={ImagePath.Feature1} alt="feature-img" />
                    </div>
                    <div className="feature_content">
                        <h3>Natural & Organic</h3>
                        <p>Our fruits are sourced from organic farms, ensuring you get the freshest produce.</p>
                    </div>
                </div>
            </div>
            <div className="col-md-4 col-sm-4 col-xs-12">
                <div className="feature_div">
                    <div className="feature_img">
                        <img src={ImagePath.Feature2} alt="feature-img" />
                    </div>
                    <div className="feature_content">
                        <h3>Fast Delivery</h3>
                        <p>We deliver your fruits right to your doorstep, ensuring a hassle-free shopping experience.</p>
                    </div>
                </div>
            </div>
            <div className="col-md-4 col-sm-4 col-xs-12">
                <div className="feature_div">
                    <div className="feature_img">
                        <img src={ImagePath.Feature3} alt="feature-img" />
                    </div>
                    <div className="feature_content">
                        <h3>Hygiene Boxes</h3>
                        <p>Our boxes are carefully packaged to ensure the freshness and quality of your fruits.</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>
</>
)
}

export default Features