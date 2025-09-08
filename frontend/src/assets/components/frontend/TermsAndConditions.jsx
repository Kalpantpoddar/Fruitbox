import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'

const TermsAndConditions = () => {
return (
<>
<div className="page-wrapper">
<Header />
<section className="terms_section py-5">
    <div className="container">
        <div className="section_title text-center mb-5">
            <h2 className='text-white'>Terms & Conditions</h2>
            <div className="separate"></div>
            <div className="text text-white">Select a plan that best suits your needs. Freshness delivered daily. <span className='text-success'>These Prices can vary from cities!</span></div>
        </div>
    </div>
</section>
<Footer />
</div>
</>
)
}

export default TermsAndConditions