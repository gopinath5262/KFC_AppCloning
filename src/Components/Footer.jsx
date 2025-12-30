import { Component } from "react";
import { footerData } from "./Data.js";
import FooterProps from "./FooterProps.jsx";
export default class Footer extends Component{
    render(){
        return<>
         {/* <div id="footer">
            <div id="footer_container">
            <div>
                <img src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill" alt="" id="kfc_img"/>
            </div>
            <div  className="content">
                <span className="legal_items  first_items">Legal</span>
                <span className="items">Terms and <br />Conditions</span>
                <span className="items">Privacy Center</span>
                <span className="items">Disclaimer</span>
                <span className="items">Caution Notice</span>
            </div>
            <div className="content">
                <span className="kfc_items first_items">KFC India</span>
                <span className="items">About KFC</span>
                <span className="items">KFC Care</span>
                <span className="items">Careers</span>
                <span className="items">Our Golden Past</span>
                <span className="items">Responsible</span>
                <span className="items">Disclosure</span>
            </div>
            <div className="content">
                <span className="kfc_food_item first_items">KFC Food</span>
                <span className="items">Menu</span>
                <span className="items">Order Lookup</span>
                <span className="items">Gift Card</span>
                <span className="items">Nutrition & Allergen</span>
            </div>
            <div className="content">
                <span className="support_items first_items"> Support</span>
                <span className="items">Get Help</span>
                <span className="items">Contact Us</span>
                <span className="items">KFC Feedback</span>
                <span className="items">Privacy Center</span>
            </div>
            <div id="location">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill" alt="" />
                <a href="#" className="first_items">Find A KFC</a>
            </div>
            <div id="footer_images">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill" alt="" className="footer_img"/>
                <img src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill" alt="" className="footer_img"/>
            </div>
        </div>
            <div id="footer_bottom"> 
                    <div id="copyright">
                    <span >Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423</span>
                </div>
                <div id="footer_icon">
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footer_icons"/>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footer_icons"/>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footer_icons"/>
                </div>
            </div>
        </div>  */}

         <div id="footer_container">
               <div id="footer">
                  <img src={footerData.brand.logo} alt="" style={{width:"50px" ,height:"50px"}} />
                    {footerData.columns.map(footer=>{ 
                    return <div>
                    <FooterProps heading= {footer.heading} links={footer.links}/>
                        </div> 
                        })}
                    <div>
                        <img src={footerData.extras.findStore.icon} alt="" />
                        <span> &nbsp;{footerData.extras.findStore.text}</span>
                    </div>

                    <div id="app_link">
                        {footerData.extras.appLinks.map((app)=>{ 
                            return<>
                            <img src={app.icon} alt="" />
                            </>
                        })}
                    </div>
                </div>
                   <div id="copyright">
                     <p id="copyright_pragraph">{footerData.copyright}</p>
                    <div>{footerData.socialLinks.map((icons)=>(
                        <img src={icons.icon} alt={icons.name} id="icons"/>
                    ))}</div>
                   </div>


                
         </div>
            
          
        
        </>
    }
}