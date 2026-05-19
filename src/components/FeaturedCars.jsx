import "../styles/FeaturedCars.css"

import car1 from "../assets/bmw.jpg"
import car2 from "../assets/porsche.jpg"
import car3 from "../assets/audi.jpg"
import car4 from "../assets/byd.jpg"
import car5 from "../assets/mercedes.jpg"
import car6 from "../assets/porschet.jpg"
import car7 from "../assets/bmwi.jpg"
import car8 from "../assets/bydh.jpg"
import { useState } from "react"

function FeaturedCars(){

    const [currentIndex, setCurrentIndex] = useState(0)

    const cars = [
        {
            image: car1,
            name: "BMW M4 Competition",
            year: "2024",
            engine: "3.0 TwinPower Turbo",
            price: "R$ 699.990"
        },
        {
            image: car2,
            name: "Porsche 9111 Carrera S",
            year: "2024",
            engine: "3.0 H6 Turbo",
            price: "R$ 849.990"
        },
        {
            image: car3,
            name: "Audi RS7 Sportback",
            year: "2024",
            engine: "4.0 V8 TFSI",
            price: "R$ 879.990"
        },
        {
            image: car4,
            name: "BYD Seal Performance",
            year: "2024",
            engine: "Elétrico",
            price: "R$ 299.990"
        },
        {
            image: car5,
            name: "Mercedes AMG GT",
            year: "2024",
            engine: "4.0 VB Biturbo",
            price: "R$ 799.990"
        },
        {
            image: car6,
            name: "Porscge Taycaan Turbo",
            year: "2024",
            engine: "Elétrico",
            price: "R$ 929.990"
        },
        {
            image: car7,
            name: "BMW i7 M70",
            year: "2024",
            engine: "Elétrico",
            price: "R$ 1.199.990"
        },
        {
            image: car8,
            name: "BYD Han EV",
            year: "2024",
            engine: "Elétrico",
            price: "R$ 539.990"
        },
    ]

    const nextCars = () => {
        if(currentIndex + 4 < cars.length){
            setCurrentIndex(currentIndex + 4)
        }
    }

    const prevCars = () => {
        if(currentIndex > 0){
            setCurrentIndex(currentIndex - 4)
        }
    }
    
    return(
        <section className="featured">
            <div className="featured-top">
                <div>
                    <span>
                        DESTAQUES
                    </span>

                    <h2>
                        VEÍCULOS EM DESTAQUE
                    </h2>
                </div>

                <button>
                    VER TODOS
                </button>
            </div>

            <div className="featured-grid">

                {
                    cars.slice(currentIndex, currentIndex + 4)
                    .map((car, index) => (
                        <div className="car-card" key={index}>
                            <div className="favorite">
                                ❤️
                            </div>

                            <img src={car.image} alt={car.name} />

                            <h3>
                                {car.name}
                            </h3>

                            <p>
                                {car.year} • {car.engine}
                            </p>

                            <span className="price">
                                {car.price}
                            </span>
                        </div>
                    ))
                }
            </div>

            <div className="featured-arroews">
                <button onClick={prevCars}> ⇠ </button>
                <button onClick={nextCars}> ⇢ </button>
            </div>
        </section>
    )
}

export default FeaturedCars;