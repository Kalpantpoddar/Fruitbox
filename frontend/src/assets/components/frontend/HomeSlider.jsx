import React from 'react'
import { ImagePath } from '../../../constants/ImagePath'

const HomeSlider = () => {
return (
<>
<section className="banner-section">
	<div className="pattern-layer"></div>
	<div className="main-slider-carousel owl-carousel owl-theme">
        
        <div className="slide">
			<div className="icon-layer-one" ></div>
			<div className="icon-layer-two" style={{ backgroundImage: 'url(images/main-slider/icon-2.png)'}}></div>
			<div className="auto-container">
				<div className="row clearfix">

					<div className="content-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<h1><span className="first-letter">Heathly</span><span className="second-letter">Smoothie</span></h1>
							<div className="text">Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</div>
							<div className="btns-box">
								<a href="menu.html" className="theme-btn btn-style-one clearfix"><span className="icon"></span>Buy Now</a>
							</div>
							<div className="icons-box">
								<img src="images/main-slider/icons.png" alt="" />
							</div>
						</div>
					</div>
					
					
					<div className="image-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<div className="icon-layer-three" style="background-image: url(images/main-slider/icon-3.png)"></div>
							<div className="image">
								<img src="images/main-slider/content-image-1.png" alt="" />
							</div>
						</div>
					</div>
					
				</div>
			</div>
		</div>
		
		
        <div className="slide">
			<div className="icon-layer-one" style="background-image: url(images/main-slider/icon-1.png)"></div>
			<div className="icon-layer-two" style="background-image: url(images/main-slider/icon-6.png)"></div>
			<div className="auto-container">
				<div className="row clearfix">
				
					
					<div className="content-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<h1><span className="first-letter">Heathly</span><span className="second-letter">Smoothie</span></h1>
							<div className="text">Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</div>
							<div className="btns-box">
								<a href="menu.html" className="theme-btn btn-style-one clearfix"><span className="icon"></span>Buy Now</a>
							</div>
							<div className="icons-box">
								<img src="images/main-slider/icons.png" alt="" />
							</div>
						</div>
					</div>
					
					
					<div className="image-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<div className="icon-layer-three" style="background-image: url(images/main-slider/icon-3.png)"></div>
							<div className="image">
								<img src="images/main-slider/content-image-2.png" alt="" />
							</div>
						</div>
					</div>
					
				</div>
			</div>
		</div>
		
		
        <div className="slide style-two">
			<div className="icon-layer-one" style="background-image: url(images/main-slider/icon-1.png)"></div>
			<div className="icon-layer-two" style="background-image: url(images/main-slider/icon-7.png)"></div>
			<div className="auto-container">
				<div className="row clearfix">
				
					
					<div className="content-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<h1><span className="first-letter">Heathly</span><span className="second-letter">Smoothie</span></h1>
							<div className="text">Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</div>
							<div className="btns-box">
								<a href="menu.html" className="theme-btn btn-style-one clearfix"><span className="icon"></span>Buy Now</a>
							</div>
							<div className="icons-box">
								<img src="images/main-slider/icons.png" alt="" />
							</div>
						</div>
					</div>
					
					
					<div className="image-column col-lg-6 col-md-12 col-sm-12">
						<div className="inner-column">
							<div className="icon-layer-three" style="background-image: url(images/main-slider/icon-3.png)"></div>
							<div className="image">
								<img src="images/main-slider/content-image-3.png" alt="" />
							</div>
						</div>
					</div>
					
				</div>
			</div>
		</div>	
	</div>
</section>
</>
)
}

export default HomeSlider