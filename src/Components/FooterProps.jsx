import { Component } from "react";
class FooterProps extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        
        return<>
               <div id="footer_props">
               <h1 id="headding">{this.props.heading}</h1>

               <ul id="list">{this.props.links.map((link)=>(

                   <li>{link}</li>
               ))}
               </ul>
              
               </div>
              
               
               
        </>
    }
}
export default FooterProps;