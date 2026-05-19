import "../styles/Configurador.css"
import { useState } from "react"
import carImage from "../assets/car-red.png"
import carazul from "../assets/car-azul.png"
import carpreto from "../assets/car-preto.png"
import carbranco from "../assets/car-branco.png"
import carslive from "../assets/car-slive.png"

function Configurador(){
    const [selectedCar, setSelectedCar] = useState(carImage)
    const [activeColor, setActiveColor] = useState("red")

    return(
        <section className="configurador">

            <div className="configurador-content">

                <span>
                    MONTE DO SEU JEITO
                </span>

                <h2>
                    ESCOLHE A COR <br />
                    PERFEITA
                </h2>

                <p>
                    Personalize seu próximo carro com a cor
                    que mais combina com você
                </p>

                <div className="colors">

                    <button 
                    onClick={() => {
                        setSelectedCar(carpreto)
                        setActiveColor("black")
                    }} 
                    className={`color black ${activeColor === "black" ? "active" : ""}`}></button>

                    <button 
                    onClick={() => {
                        setSelectedCar(carbranco)
                        setActiveColor("white")
                    }} 
                    className={`color white ${activeColor === "white" ? "active" : ""}`}></button>

                    <button 
                    onClick={() => {
                        setSelectedCar(carslive)
                        setActiveColor("slive")
                    }} 
                    className={`color slive ${activeColor === "slive" ? "active" : ""}`}></button>

                    <button 
                    onClick={() => {
                        setSelectedCar(carImage)
                        setActiveColor("red")
                    }} 
                    className={`color red ${activeColor === "red" ? "active" : ""}`}></button>

                    <button 
                    onClick={() => {
                        setSelectedCar(carazul)
                        setActiveColor("blue")
                    }} 
                    className={`color blue ${activeColor === "blue" ? "active" : ""}`}></button>

                </div>

                <button className="details-btn">
                    VER DETALHES
                </button>
            </div>

            <div className="confugurador-car">

                <img src={selectedCar} alt="Carro" />
            </div>
        </section>
    )
}

export default Configurador

/*
<span className="rotate-text">
                    360°
                </span>
*/