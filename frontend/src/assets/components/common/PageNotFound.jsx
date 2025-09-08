import React from 'react'

const PageNotFound = () => {
return (
<>
<section className="page_not_found_sec">
    <div className="container">
        <div className="page_not_found_div">
            <h1 className='page_not_found_title'>404</h1>
            <p>Oops! Sorry, Page not found.</p>
            <a href='/' className='home_bttn'>Back to Home</a>
        </div>
    </div>
</section>
</>
)
}

export default PageNotFound