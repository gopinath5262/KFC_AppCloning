import React from "react";
import Menu from "./Components/Menu.jsx";
import Navbar from "./Components/Navbar.jsx";
import  About from "./Components/About.jsx";
import Footer from "./Components/Footer.jsx";
import { Component } from "react";
export default class Kfc extends Component
{
    render()
    {
        return (
            <>
            <Navbar/> 
            <Menu/> 
            <About/>
            <Footer/>
            </>
        );
    }
}