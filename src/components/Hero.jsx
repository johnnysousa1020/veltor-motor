import { useState } from "react";
import banner1 from "../assets/hero.jpg"
import banner2 from "../assets/heroum.jpg"
import banner3 from "../assets/herodois.jpg"
import banner4 from "../assets/herotres.jpg"
import "../styles/Hero.css"

function Hero(){

    const heroData = [
        {
            title: "Drive Beyond The Future",
            description: "Descubra veículos premium com design moderno. e sofisticação incomparáveis",
            image: banner1,
            category: "PREMIUM COLLECTION"
        },

        {
            title: "Elegância em Cada Detalhe",
            description: "Luxo e conforto em uma esperiência automotiva única.",
            image: banner2,
            category: "LUXURY EDITION"
        },

        {
            title: "O Futuro Começa agora",
            description: "Tecnologia avançada e performance alétrica premium.",
            image: banner3,
            category: "ELECTRIC SERIES"
        },

        {
            title: "Exclusividade Sem Limites",
            description: "Modelos único desenvolvidos para quem busca excelência.",
            image: banner4,
            category: "LIMITED COLLECTION"
        }
    ]

    const [currentSlide, setCurrentSlide] = useState(0)

    function nextSlide(){

        if(currentSlide === heroData.length - 1){
            setCurrentSlide(0)
        }else{
            setCurrentSlide(currentSlide + 1)
        }
    }

    function prevSlide(){

        if(currentSlide === 0){
            setCurrentSlide(heroData.length - 1)
        }else{
            setCurrentSlide(currentSlide - 1)
        }
    }

    return(
        <section className="hero" style={{ backgroundImage: `url(${heroData[currentSlide].image})`}}>

            <div className="overlay"></div>

            <div className="hero-content">
                <span>{heroData[currentSlide].category}</span>

                <h1>
                    {heroData[currentSlide].title}
                </h1>

                <p>
                    {heroData[currentSlide].description}
                </p>

                <button>
                    Explorar Veículo
                </button>
            </div>

            <div className="hero-arrows">
                <button onClick={prevSlide}>{"←"}</button>
                <button onClick={nextSlide}>{"→"}</button>
            </div>
        </section>
    )
}

export default Hero;