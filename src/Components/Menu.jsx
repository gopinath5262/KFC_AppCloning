import React from "react";
import { Component } from "react";
export default class Menu extends Component
{
    render(){
        return(
            <>
            <div id="main_conatiner">
                <div id="first_category">
                    <span id="browsw_menu_categories" className="first_cater">BROWSE MENU CATEGORIES</span>
                    <span id="line"></span>
                </div>
                <div id="first_menu_items">
                    <div id="first_list_item" className="items_names">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="" srcset="" id="bucket_img" /><div className="item_name" id="epic_text" >EPIC BUCKET OF THE DAY</div>
                    </div>
                    <br />
                <div id="second_side">
                    <div id="upper_img">
                      <div id="second_list_items" className="items_names">
                        <div id="golden_edition_container"><img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="" className="second_list_items_img" id="golden_edition_img" /><div className="item_name">GOLDEN EDITION</div>
                        </div>
                        <br />
                        <div id="box_meals_container" className="items_names">
                          <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="" className="second_list_items_img" /><div className="item_name">BOX MEALS</div>
                        </div>
                    </div>
                    <br />
                    <div id="bottom_img" className="items_names">
                        <div id="variety_bucket_container">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="" className="second_list_items_img " /><div className="item_name">VARIETY BUCKETS</div>
                    </div>
                    <br />
                        <div id="veg_container" className="items_names">
                         <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="" className="second_list_items_img " /><div className="item_name">VEG</div>
                        </div>
                    </div>
                </div>
            </div>
                </div>
                <div id="second_category">
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="" className="second_cat_images" /><div className="item_" id="chicken_buckte">CHICKEN BUCKETS</div>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="" className="second_cat_images" /><span className="item_" id="burger">BURGERS</span>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="" className="second_cat_images" /> <div className="item_" id="snack">SNACKS</div>
                    <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="" className="second_cat_images" /><div className="item_" id="rice_bowlz">RICE BOWLZ</div>
                </div>
                <div id="third_layer">
                    <div id="third_layer_first_container">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="" srcset="" id="third_layer_first_img"/>
                        <div id="thumbs_img">BEVERAGE & DESSERT</div>
                    </div>
                    <div id="third_layer_second_contaier">
                        <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" srcset="" id="third_layer_second_img"/>
                    </div>
                </div>
            </div>
                <div id="lines_container">
                    <div className="lines"></div>
                    <div className="lines"></div>
                    <div className="lines"></div>
                </div>
            </>
        );
    }
}