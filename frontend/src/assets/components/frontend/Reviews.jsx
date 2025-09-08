import { ImagePath } from '../../../constants/ImagePath'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoStarSharp } from 'react-icons/io5';
import { apiUrl } from '../common/Http';
import { useEffect, useState } from 'react';

const Reviews = () => {
    const [ReviewData, setReviewData] = useState([]);
    const fetchReviews = async () => {
        try {
        const res = await fetch(apiUrl + 'get-reviews', {
            method: 'GET',
            headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
            },
        });
        const result = await res.json();
        setReviewData(result.data);
        } catch (error) {
        console.error('Error fetching reviews:', error);
        }
    };
    useEffect(() => {
        fetchReviews();
    }, []);

    const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    margin: 20,
    slidesToShow: 3,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
return (
<>
<section className="review_section">
    <div className="inner_section py-5">
        <div className="container">
            <div className="section_title text-center mb-4">
                <h2 className='text-white'>What Our Customers Say</h2>
                <div className="text">Don't just take our word for it. Here's what our happy customers have said about their PhalBites experience.</div>
            </div>
            <div className="row clearfix">
                <div className="col-lg-12 col-md-12 col-sm-12">
                    <div className="slider-container review_slider">
                        <Slider {...settings}>
                            {
                            ReviewData && ReviewData.map((review, index) => {
                                return (
                                    <div>
                                        <div className="review_div">
                                            <div className="review_rating">
                                                <ul className="list-inline">
                                                    <li className="list-inline-item"><IoStarSharp /></li>
                                                    <li className="list-inline-item"><IoStarSharp /></li>
                                                    <li className="list-inline-item"><IoStarSharp /></li>
                                                    <li className="list-inline-item"><IoStarSharp /></li>
                                                    <li className="list-inline-item"><IoStarSharp /></li>
                                                </ul>
                                            </div>
                                            <div className="review_content">
                                                <p>{review.review}</p>
                                            </div>
                                            <div className="review_title">
                                                <h5 className='text-white'>{review.name}</h5>
                                                <span className='text-white'>{review.address}</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                            }
                           


                            {/* <div>
                                <div className="review_div">
                                    <div className="review_rating">
                                        <ul className="list-inline">
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                        </ul>
                                    </div>
                                    <div className="review_content">
                                        <p>Delivering on time that's a great thing keep it up</p>
                                    </div>
                                    <div className="review_title">
                                        <h5 className='text-white'>Mrinal Biswas</h5>
                                        <span className='text-white'>Siliguri</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="review_div">
                                    <div className="review_rating">
                                        <ul className="list-inline">
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                            <li className="list-inline-item"><IoStarSharp /></li>
                                        </ul>
                                    </div>
                                    <div className="review_content">
                                        <p>Tried your services when i was working from home, now going to Mumbai for work please start your services in Mumbai too</p>
                                    </div>
                                    <div className="review_title">
                                        <h5 className='text-white'>Binay Sharma</h5>
                                        <span className='text-white'>Siliguri</span>
                                    </div>
                                </div>
                            </div> */}
                            
                        </Slider>
                    </div>
                </div>
                
            </div>
        </div>
    </div>
    
</section>
</>
)
}

export default Reviews