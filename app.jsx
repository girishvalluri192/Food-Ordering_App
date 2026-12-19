import React from "react";
import ReactDOM from "react-dom/client";


const Header = ()=>{
    return (
        <div className="header">
            <div className="logo">
                <img src="https://img.magnific.com/premium-vector/burger-delivery-logo-vector-icon_1015832-3934.jpg?semt=ais_hybrid&w=740&q=80" alt="Logo_Img" />
            </div>

            <div className="nav-items">
                <ul>
                   <li>Home</li>
                   <li>About Us</li>
                   <li>Contact Us</li>
                   <li>Profile</li>
                </ul>
            </div>
        </div>
    )
};


const RestroCard = ()=>{
    return (
        <div className="res-card">
            
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS35hOHXD7qCCfagkN4hTl8LTAWGnnVgE_TMhkZq7pwvA&s=10" alt="" />
            <h3>Meghana Foods</h3>
            <p>North Indian, Asian Foods</p>
            <h5>4.3 Stars</h5>
        </div>
    )
}


const Body = ()=>{
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">

                <RestroCard/>

            </div>
        </div>
    )
}


const AppLayout = ()=>{
    return (
        <div className="app">
            {/* Header Component */}
            <Header /> 

            {/* Body Component*/}
            <Body />

            {/* Footer Component */}

        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout />);