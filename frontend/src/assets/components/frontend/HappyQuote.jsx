import React from 'react'
import { BiSolidQuoteAltLeft, BiSolidQuoteAltRight } from 'react-icons/bi'
import { ImagePath } from '../../../constants/ImagePath'

const HappyQuote = () => {
return (
<>
<div className="happyQuote_section">
    <div className="container">
        <div className="HappyQuote_div text-center mb-4">
            <div className="hq_img">
                <img src={ImagePath.Stars} alt="" />
            </div>
            <h2 className=''><BiSolidQuoteAltLeft /> Healthy Family is Wealthy Family. <BiSolidQuoteAltRight /></h2>
                
            <p className="text">Start your Healthy life journey with Fruitbox!</p>
            <div className="logo_title">
                <span></span>
                <span>Fruitbox</span>
            </div>

        </div>
        
    </div>
</div>
</>
)
}

export default HappyQuote