import Footer from "../common/Footer";
import Header from "../common/Header";
import HomeAbout from "./HomeAbout";
import Collection from './Collection';
import Subscription from "./Subscription";
import PlaceOrder from "./PlaceOrder";
import Features from './Features';
import Services from "./Services";
import Faqs from "./Faqs";
import HappyQuote from "./HappyQuote";
import HomeSlider from "./HomeSlider";
import Reviews from "./Reviews";


const Home = () => {
return (
<>
<div className="page-wrapper">
    {/* <div className="preloader"></div> */}
<Header />
{/* <HomeSlider /> */}
<HomeAbout />
<Collection />
<Subscription />
<PlaceOrder />
<Features />
<Faqs />
<Services />
<Reviews />
<HappyQuote />

<Footer />
</div>
</>
);
}

export default Home

