import { Component } from "react";
import {offerData} from "./Data";
import KfcProps from "./KfcFile";
 class About extends Component{
    render(){
        return<>
        {/* <div id="about_paragraph">
            <span >SAVE MORE AS YOU ORDER</span>
        </div>
       <div id="about_container">
         <div id="about">
            <div>
              <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/CHKZINGER.jpg?ver=75.87" alt="" className="about_img" />
              <div className="offers">
                <span className="about_heads">FREE CLASSIC ZINGER</span>
                <p>Min.Order Value 499</p>
                <a href="" className="view_details">View Details</a>
                <button className="apply_button">Apply Offer</button>
              </div>
            </div>
            <div>
            <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/BIGSAVE.jpg?ver=75.87" alt="" className="about_img" />
              <div className="offers">
                <span className="about_heads"> UPTO RS 100 OFF</span>
                <p>Min.Order Value 699</p>
                <a href="" className="view_details">View Details</a>
                <button className="apply_button">Apply Offer</button>
              </div>
            </div>
            <div>
               <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/PHP75.jpg?ver=75.87" alt="" className="about_img" />
                 <div className="offers">
                <span className="about_heads">RS 75 OFF</span>
                <p>Min.Order Value 599</p>
                <a href="" className="view_details">View Details</a>
                <button  className="apply_button">Apply Offer</button>
              </div>
            </div>
            <div>
              <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/VEGZINGER.jpg?ver=75.87" alt="" className="about_img" />
               <div className="offers">
                <span className="about_heads">FREE VEG ZINGER</span>
                <p>Min.Order Value 499</p>
                <a href="" className="view_details">View Details</a>
                <button  className="apply_button">Apply Offer</button>
              </div> 
            </div>
            <div>
               <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/FREEROLL.jpg?ver=75.87" alt="" className="about_img" />
                <div className="offers">
                <span className="about_heads">FREE DOUBLE CHICKEN ROLL</span>
                <p>Min.Order Value 499</p>
                <a href="" className="view_details">View Details</a>
                <button  className="apply_button">Apply Offer</button>
              </div>
            </div>
        </div>
       </div> */}
        <div id="about_paragraph">
            <span >SAVE MORE AS YOU ORDER</span>
        </div>
            <hr />
        <div id="about_props">
            
             {offerData.map(offer=>{
            return <KfcProps img={offer.bannerImage}  title={offer.title} value={offer.minOrderValue}  detailsLink={offer.detailsLink} ctatext={offer.ctaText}  />
          }
        )}
        </div>

        </>
    }
} 
export default About