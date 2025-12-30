import React from "react";
import "./Carspage.css"
import { useLocation, useNavigate } from "react-router-dom";

const Product = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { car } = location.state || {};

    if (!car) {
        return (
            <div>
                <p>No car data available</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="product-page">
            <h1>{car.name}</h1>
            <img src={car.image} alt={car.name} />
            <h2>{car.model}</h2>
        </div>
    );
};

export default Product;
