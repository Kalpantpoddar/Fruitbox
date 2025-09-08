import { FaUsers } from 'react-icons/fa'
import { ImHappy } from 'react-icons/im'
import { MdOutlineStarRate } from 'react-icons/md'
import { TbClockHour9 } from 'react-icons/tb'

const Services = () => {
return (
<>
<div className="service_section py-5">
    <div className="container">
        
        <div className="row">
            <div className="col-md-3 col-sm-3 col-xs-12">
                <div className="service_div">
                    <div className="service_img">
                        <FaUsers />
                    </div>
                    <div className="service_content">
                        <h3>10K+</h3>
                        <p>Happy Customers</p>
                    </div>
                </div>
            </div>
            <div className="col-md-3 col-sm-3 col-xs-12">
                <div className="service_div">
                    <div className="service_img">
                        <MdOutlineStarRate />
                    </div>
                    <div className="service_content">
                        <h3>4.9</h3>
                        <p>Average Rating</p>
                    </div>
                </div>
            </div>
            <div className="col-md-3 col-sm-3 col-xs-12">
                <div className="service_div">
                    <div className="service_img">
                        <TbClockHour9  />
                    </div>
                    <div className="service_content">
                        <h3>Before 9AM</h3>
                        <p>Daily one box</p>
                    </div>
                </div>
            </div>
            <div className="col-md-3 col-sm-3 col-xs-12">
                <div className="service_div">
                    <div className="service_img">
                        <ImHappy />
                    </div>
                    <div className="service_content">
                        <h3>Holiday</h3>
                        <p>Sunday Holiday, Festivals and leaves will be carry forwarded</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>
</>
)
}

export default Services