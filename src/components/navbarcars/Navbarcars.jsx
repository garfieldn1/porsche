import React from 'react'
import "./Navbarcars.css"
import carsData from "../../data/data"

function Navbarcars() {
    return (
        <>
            {carsData.map((car) => (
                <div className='carddiv' key={car.id}>
                    <span className='carsspan'>
                        <h1 className='carhh1'>{car.name}</h1>
                        <img className='carrimage' src={car.image} alt="carimage" />
                        <button className='carbbtn'>{car.model}</button>
                    </span>
                </div>
            ))}
        </>

    );
}

export default Navbarcars