import React from 'react'
import { ImagePath } from '../../../constants/ImagePath'
import { HiOutlineMenuAlt3 } from 'react-icons/hi'
import { FaAngleRight, FaArrowRight } from 'react-icons/fa'


export const Header = () => {
return (
<>
<header className="main-header header-style-one">
    <div className="header-upper">
    	<div className="auto-container clearfix">
        	
			<div className="pull-left logo-box">
				<div className="logo"><a href="/"><img src={ImagePath.Logo} alt="" title=""/></a></div>
			</div>
			
			<div className="nav-outer clearfix">
				{/* <div className="mobile-nav-toggler"><span className="icon flaticon-menu"></span></div> */}
				<nav className="main-menu navbar-expand">
					<div className="navbar-header">
						{/* <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
							<span className="icon-bar"></span>
						</button> */}
						<a className="btn btn-lg btn-dark" data-bs-toggle="offcanvas" href="#navbarSupportedContent" role="button" aria-controls="navbarSupportedContent">
							<HiOutlineMenuAlt3 />
						</a>
						
					</div>
					
					<div className="navbar-collapse collapse clearfix d-xs-none" id="">
						<ul className="navigation clearfix">
							<li><a href="/">Home</a></li>
							<li><a href="#About">About</a></li>
							<li><a href="#Collection">Collection</a></li>
							<li><a href="#Features">Features</a></li>
							<li><a href="#PlaceOrder">Contact us</a></li>
						</ul>						
					</div>
				</nav>
				
				{/* <!-- Main Menu End--> */}
				{/* <div className="outer-box clearfix">
					<div className="search-box-btn search-box-outer"><span className="icon fa fa-search"></span></div>
					<div className="nav-btn navSidebar-button"><span className="icon flaticon-menu-2"></span></div>
				</div> */}
			</div>
			
        </div>
    </div>
    {/* <div className="sticky-header">
        <div className="auto-container clearfix">
            <div className="logo pull-left">
                <a href="/" title=""><img src="images/logo-2.png" alt="" title=""/></a>
            </div>
            <div className="pull-right">
                <nav className="main-menu"></nav>

				<div className="outer-box clearfix">
					<div className="search-box-btn search-box-outer"><span className="icon fa fa-search"></span></div>
					<div className="nav-btn navSidebar-button"><span className="icon flaticon-menu-2"></span></div>
				</div>
				
            </div>
        </div>
    </div> */}

	<div className="offcanvas offcanvas-start" tabIndex="-1" id="navbarSupportedContent" aria-labelledby="navbarSupportedLabel">
		<div className="offcanvas-header">
			<h5 className="offcanvas-title" id="navbarSupportedLabel">
				<a href="/"><img src={ImagePath.Logo} alt="" title=""/></a>
			</h5>
			<button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
		</div>
		<div className="offcanvas-body">
			<div className="navbar_mobile">
				<ul >
					<li><a href="/" className="d-flex">
						<span className='angle_icon'><FaAngleRight /></span> Home</a></li>
					<li><a href="#About"><span className='angle_icon'><FaAngleRight /></span> About</a></li>
					<li><a href="#Collection"><span className='angle_icon'><FaAngleRight /></span> Collection</a></li>
					<li><a href="#Features"><span className='angle_icon'><FaAngleRight /></span> Features</a></li>
					<li><a href="#PlaceOrder"><span className='angle_icon'><FaAngleRight /></span> Contact us</a></li>
					<li><a href="#"><span className='angle_icon'><FaAngleRight /></span> Terms & Conditions</a></li>
					<li><a href="#"><span className='angle_icon'><FaAngleRight /></span> Privacy Policy</a></li>
				</ul>
			</div>
			
		</div>
	</div>

</header>
</>
)
}
export default Header
