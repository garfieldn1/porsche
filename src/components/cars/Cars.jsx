import React from 'react'
import "./Cars.css"

function Cars(props) {
  return (
    <div className='bigcars'>
        <img className='carsimage' src={props.carsimage} alt="carimage" />
        <p className='carsp'>{props.carsp}</p>
    </div>
  )
}

export default Cars