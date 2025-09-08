import React, { useEffect, useState } from 'react'
import { ImagePath } from './../../../constants/ImagePath';
import { FaArrowRight } from 'react-icons/fa';
import { apiUrl } from '../common/Http';

const Collection = () => {
  const [CateData, setCateData] = useState();
  const fetchFruitCategory = async () => {
    try {
      // console.log(apiUrl+'package-category/'+params.id);
      const res = await fetch(apiUrl + "get-category", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
      });
      const result = await res.json();
      setCateData(result.data);
      // console.log("cat data: ", result.data);
    } catch (error) {
      console.error("Error fetching fruit Category:", error);
    }
  };

  const [packData, setPackData] = useState([]);
  const fetchFruitPackages = async () => {
      try {
        const res = await fetch(apiUrl + 'get-fruit-packages', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
        });
        const result = await res.json();
        setPackData(result.data);
      } catch (error) {
        console.error('Error fetching fruit packages:', error);
      }
    };
    useEffect(() => {
      fetchFruitCategory();
      fetchFruitPackages();
    }, []);
return (
<>
<section className="collection_section py-5" id='Collection'>
  <div className="container">
    <div className="section_title text-center mb-3">
      <h2 className='text-white'>Featured Collection</h2>
      <div className="separate"></div>
      <div className="text text-white">Experience the future of fruit delivery with our curated boxes of premium, hand-picked fresh fruits.</div>
    </div>
      
    <div className="collection_div text-center">
      <ul className='list_inline mb-3'>
        <li className='list-inline-item'>
          <a className="btn btn-success" type="button" data-bs-toggle="collapse" 
          data-bs-target=".multi-collapse" aria-expanded="false" aria-controls="basicCollapse premiumCollapse eliteCollapse">All</a>
        </li>
        {
          CateData && CateData.map((cate, index) => {
            return (
              <li className='list-inline-item' key={index}>
                <a className="btn btn-success" data-bs-toggle="collapse" href={`#${cate.id}Collapse`} role="button" aria-expanded="false" 
                aria-controls={`${cate.id}Collapse`}>{cate.title}</a>
              </li>
            )
          })
        }
        
        {/* <li className='list-inline-item'>
          <a class="btn btn-success" data-bs-toggle="collapse" href="#premiumCollapse"  role="button" aria-expanded="false" 
          aria-controls="premiumCollapse">Premium</a>
        </li>
        <li className='list-inline-item'>
          <a class="btn btn-success" data-bs-toggle="collapse" href="#eliteCollapse"  role="button" aria-expanded="false" 
          aria-controls="eliteCollapse">Elite</a>
        </li> */}
      </ul>
      <div className="row">
        <div className="col-12">
          <div className="clearfix">
            <div className="collapse_collection row">
              {
                packData && packData.map((pack, index) => {
                  return (
                  <div className="collapse collapse_div col-lg-3 col-md-4 col-sm-6 col-xs-12 multi-collapse show" id={`${pack.category_id}Collapse`} key={index}>
                    <div className="card card-body">
                      <div className="card_img">
                        <img src={ImagePath.Product1} alt="" />
                      </div>
                      <div className="card_desc">
                        <h3>{pack.title}</h3>
                        <a href="#" className="btn">Order <FaArrowRight /></a>
                      </div>
                      
                    </div>
                  </div>
                  )
                })
              }
                
              {/* <div class="collapse collapse_div col-lg-3 col-md-4 col-sm-6 col-xs-12 multi-collapse show" id="eliteCollapse">
                <div class="card card-body">
                  <div className="card_img">
                    <img src={ImagePath.Product4} alt="" />
                  </div>
                  <div className="card_desc">
                    <h3>Elite Package</h3>
                    <a href="#" class="btn">Order <FaArrowRight /></a>
                  </div>
                </div>
              </div> */}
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

export default Collection