import React, { Component } from "react";
export default class Navbar extends Component{
    render()
    {
        return(
            <>
                <div id="main_container">
                    <div id="location_access">
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill" alt=""  id="top_location_logo"/>
                    <span id="location_content">Allow Location access for local store menu and promos</span>
                    <span id="setlocation_bt"><input type="button" value="set Location" id="setlocation_btn" /></span>
                    </div>
                    <hr />
                    <div id="second_layer_navbar">
                        <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="" srcset="" id="kfc_img_logo" className="second_layer_list_items"/>
                        <div className="second_layer_list_items first_list">Menu</div>
                        <div className="second_layer_list_items first_list">Deals</div>
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill" alt="" srcset="" className="second_layer_list_items second_list" id="signin_logo" />
                        <span className="second_layer_list_items " id="signin_content">Sign in</span>
                        <span id="o">0</span>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBVrY1YEaQhMd5BuwJHtAYwPKqS6VlowC1ke3SHFqdjKwbxH37mWrM7VNeyNSfUP4lw_U&usqp=CAU" alt="" srcset="" className="second_layer_list_items" id="bucket_logo"/>
                    </div>
                    <hr />
                    <div id="order_info_container">
                        <span id="order_info">LET'S ORDER FOR DELIVERY,PICKUP,OR DINE-IN</span>
                        <button id="start_order">Start Order</button>
                    </div>
                        <br />
                </div>
            </>
        );
    }
}