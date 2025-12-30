import React from 'react'
import porsche from "../../assets/porsche.webp"
import "./Home.css"
import Cars from '../../components/cars/Cars'
import carimage from "../../assets/cars5.webp"
import carimage2 from "../../assets/cars3.webp"
import carimage3 from "../../assets/cars2.webp"
// import Bigcartcars from '../../components/Bigcartcars/Bigcartcars'
import cars6 from "../../assets/cars6.webp"
import cars4 from "../../assets/cars4.webp"
import cars7 from "../../assets/cars7.webp"
import cars8 from "../../assets/cars8.webp"
import cars9 from "../../assets/cars9.webp"
import cars10 from "../../assets/cars10.webp"
import cars11 from "../../assets/cars11.webp"
import cars12 from "../../assets/cars12.webp"
import cars13 from "../../assets/cars13.webp"
import { useEffect } from 'react'

const Home = () => {
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            if (scrollY < 600) {
                document.body.style.backgroundColor = "#ffffff";
                document.getElementById("discover").style.color = "#ffffff"
                document.body.style.transition = "1s"
                document.getElementById("yourporche").style.color = "#000"
                document.getElementById("discover").style.color = "#000"
            } else if (scrollY >= 1100 && scrollY < 2800) {
                document.body.style.backgroundColor = "#000";
                document.body.style.transition = "1s"
                document.getElementById("yourporche").style.color = "#ffffff"
                document.getElementById("discover").style.color = "#ffffff"
            } else {
                document.body.style.backgroundColor = "#ffffff";
                document.body.style.transition = "1s"
                document.getElementById("yourporche").style.color = "#000"
                document.getElementById("discover").style.color = "#000"

            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    return (
        <div>
            <div className="header">
                <span className='home-span'>
                    <h1 className='home-h1'>
                        The new 911 GT3 <br />
                        90 F.A. Porsche
                    </h1>
                    <br />
                    <button className='home-btn'>Discover more</button>
                </span>
            </div>
            <br /><br /><br /><br />
            <div className="carsdiv">
                <Cars carsimage={carimage} carsp="Macan 4 electric." />
                <Cars carsimage={carimage2} carsp="Macan 4 electric." />
                <Cars carsimage={carimage3} carsp="Macan 4 electric." />
            </div>
            <br /><br />
            <p className='carspp'>
                Macan 4 Electric: Electric energy consumption combined (model range): 20.4 – 17.8 kWh/100 km, CO₂-emissions combined (model range): 0 g/km | Cayenne: Fuel consumption combined (model range): 11.7 <br />
                – 10.6 l/100 km, CO₂-emissions combined (model range): 266 – 242 g/km | Taycan Turbo Cross Turismo: Electric energy consumption combined (model range): 21.4 – 18.9 kWh/100 km, CO₂-emissions <br />
                combined (model range): 0 g/km
            </p>
            <br /><br /><br /><br />
            <h1 className='yourporsche' id='yourporche'>Your Porsche journey starts now.</h1>
            <br /><br /><br /><br />
            <div className="bigcartcarshomediv">
                {/* <Bigcartcars Bigcartcarsimage={cars4} Bigcartcarsp="Iconic sports car with rear engine: 2 doors, 2+2 seats." />
                <Bigcartcars Bigcartcarsimage={cars6} Bigcartcarsp="Precise mid-engine sports car: 2 doors, 2 seats." />
                <Bigcartcars Bigcartcarsimage={cars7} Bigcartcarsp="Electric sports car: 4 doors, 4/5 seats." />
                <Bigcartcars Bigcartcarsimage={cars8} Bigcartcarsp="Luxury sedan with a high level of comfort: 4 doors, 4/5 seats." />
                <Bigcartcars Bigcartcarsimage={cars9} Bigcartcarsp="Sporty compact SUV: 4 doors, 5 seats." />
                <Bigcartcars Bigcartcarsimage={cars10} Bigcartcarsp="Versatile SUV: 4 doors, up to 5 seats." /> */}
            </div>
            <br /><br /><br /><br />
            <p className='discover' id='discover'>Discover</p>
            <br /><br /><br /><br />
            <div className="carsdiv">
                <Cars carsimage={cars11} carsp="Porsche Experience." />
                <Cars carsimage={cars12} carsp="E-Performance — Sustainable mobility" />
                <Cars carsimage={cars13} carsp="Porsche Finder." />
            </div>
            <br /><br /><br /><br /><br /><br /><br /><br />
        </div>
    )
}

export default Home