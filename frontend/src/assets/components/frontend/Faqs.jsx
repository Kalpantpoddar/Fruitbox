import React, { useEffect, useState } from 'react'
import { apiUrl } from '../common/Http';

const Faqs = () => {
    const [FaqData, setFaqData] = useState([]);
    const fetchFaqs = async () => {
        try {
        const res = await fetch(apiUrl + 'get-faqs', {
            method: 'GET',
            headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
            },
        });
        const result = await res.json();
        setFaqData(result.data);
        } catch (error) {
        console.error('Error fetching faqs:', error);
        }
    };
    useEffect(() => {
        fetchFaqs();
    }, []);
return (
<>
<div className="faq_section">
    <div className="inner_section py-5">
        <div className="container">
            <div className="section_title text-center mb-4">
                <h2 className='text-white'>FAQs</h2>
                <div className="text">Got questions? We've got answers. If you don't see what you're looking for, reach out to our team.</div>
            </div>
            <div className="row justify-content-md-center justify-content-sm-center">
                <div className="col-md-8 col-sm-9 col-xs-12">
                    <div className="faq_div">
                        <div className="accordion" id="accordionExample">
                            {
                            FaqData && FaqData.map((faq, index) => {
                                return (
                                    <div className="accordion-item" key={index}>
                                        <h2 className="accordion-header" id={`heading${faq.id}`}>
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${faq.id}`} aria-expanded="false" aria-controls={`collapse${faq.id}`}>
                                                #{index + 1} {faq.question}
                                            </button>
                                        </h2>
                                        <div id={`collapse${faq.id}`} className="accordion-collapse collapse" aria-labelledby={`heading${faq.id}`} data-bs-parent="#accordionExample">
                                            <div className="accordion-body">{faq.answer}</div>
                                        </div>
                                    </div>
                                )
                            })
                            }

                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
    
</div>
</>
)
}

export default Faqs