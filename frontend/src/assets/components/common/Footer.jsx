import React from 'react'

const Footer = () => {
return (
<>
<footer className="main-footer">
    <div className="pattern-layer-one"
    // style="background-image: url(images/resource/footer-pattern-1.png)"
    ></div>
    <div className="pattern-layer-two"></div>
    <div className="pattern-layer-three"></div>
    <div className="auto-container">
        {/* <!-- Widgets Section --> */}
        <div className="widgets-section">
            <div className="row clearfix">
                
                {/* <!-- Big Column --> */}
                <div className="big-column col-lg-6 col-md-6 col-sm-12">
                    <div className="row clearfix">
                        
                        {/* <!--Footer Column--> */}
                        <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                            <div className="footer-widget contact-widget">
                                <h6>Contact Us</h6>
                                <div className="text">Nivedita Rd, Ward 2, Pradhan Nagar, Siliguri, West Bengal 734003</div>
                                <ul className="contact-list">
                                    <li><span className="icon fa fa-send"></span>Your mail @ gmail.com</li>
                                    <li><span className="icon fa fa-phone"></span><a href="tel:+123-4567-89000">(123) 4567 89000</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        {/* <!--Footer Column--> */}
                        <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                            <div className="footer-widget links-widget">
                                <h6>Useful Links</h6>
                                <ul className="footer-list">
                                    <li><a href="/">Home</a></li>
                                    <li><a href="#About">About us</a></li>
                                    <li><a href="#PlaceOrder">Contact</a></li>
                                    <li><a href="/terms-conditions">Terms Of Service</a></li>
                                    <li><a href="/privacy-policy">Privacy Policy</a></li>
                                </ul>
                            </div>
                        </div>
                        
                    </div>
                </div>
                
                {/* <!-- Big Column --> */}
                <div className="big-column col-lg-6 col-md-6 col-sm-12">
                    <div className="row clearfix">
                        
                        {/* <!--Footer Column--> */}
                        <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                            <div className="footer-widget social-widget">
                                <h6>Follow Us Now</h6>
                                <ul className="social-list">
                                    <li><a href="#"><span className="icon fa fa-facebook"></span>facebook</a></li>
                                    <li><a href="#"><span className="icon fa fa-twitter"></span>twitter</a></li>
                                    <li><a href="#"><span className="icon fa fa-instagram"></span>instagram</a></li>
                                    <li><a href="#"><span className="icon fa fa-dribbble"></span>dribbble</a></li>
                                </ul>
                            </div>
                        </div>
                        
                        {/* <!-- Footer Column --> */}
                        <div className="footer-column col-lg-6 col-md-6 col-sm-12">
                            <div className="footer-widget newsletter-widget">
                                <h6>Subscribe</h6>
                                <div className="newsletter-form">
                                    <form method="post" action="#">
                                        <div className="form-group">
                                            <input type="email" name="email" placeholder="Your Email" required=""/>
                                            <button type="submit" className="theme-btn submit-btn">Subscribe Now</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
                
            </div>
        </div>
        <div className="footer-bottom w-100">
            <div className="copyright">&copy; 2025 Fruitbox All Rights Reserved.</div>
            <div className="created_by text-white">Created by <a href="https://digisocialco.in" target='_blank'>digisocial</a></div>
        </div>
    </div>
</footer>

<div className="mobile-menu">
    <div className="menu-backdrop"></div>
    <div className="close-btn"><span className="icon flaticon-multiply"></span></div>
    
    <nav className="menu-box">
        <div className="nav-logo"><a href="index-2.html"><img src="images/logo-2.png" alt="" title=""/></a></div>
        <div className="menu-outer">
            {/* <!--Here Menu Will Come Automatically Via Javascript / Same Menu as in Header--> */}
        </div>
    </nav>
</div>


<div className="scroll-to-top scroll-to-target" data-target="html"><span className="fa fa-arrow-up"></span></div>
</>
)
}

export default Footer