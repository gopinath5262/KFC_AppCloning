import { Component } from "react";

class KfcFile extends Component{
    constructor(props)
    {
        super(props)
    }
    render(){
        return(
            <>
         <div id="about_container">
            <img src={this.props.img} alt="" />
            <div id="offer">
                <strong>{this.props.title}</strong>
                <p>Min. Order Value {this.props.value}</p> 
                <a>{this.props.detailsLink}</a>
                <button id="buttons">{this.props.ctatext}</button>
             </div>
        </div>
            </>
        )
    }
}
export default KfcFile;