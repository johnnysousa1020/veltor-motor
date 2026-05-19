import "../styles/Footer.css"
import { FaInstagram, FaFacebook, FaWhatsapp, FaYoutube } from "react-icons/fa";

function Footer(){
    return(
        <footer className="footer">

            <div className="footer-container">
            <div className="footer-logo">
                <h1>
                    VELTOR <br />
                    MOTORS
                </h1>
            </div>
            <div className="footer-links">
                <h3>
                    LINKS RÁPIDOS
                </h3>
                <a href="#">Home</a>
                <a href="#">Estoque</a>
                <a href="#">Premium</a>
                <a href="#">Contato</a>
            </div>

            <div className="footer-content">
                <h3>
                    Contato
                </h3>
                <p>(11) 99999-9999</p>
                <p>contato@veltor.com.br</p>
                <p>Av. das Nações Unidas, 1200</p>
            </div>

            <div className="footer-social">

                <h3>
                    SIGA-NOS
                </h3>

                <div className="social-icons">
                    <i className="bx bxl-instagram">
                        <FaInstagram />
                    </i>
                    <i className="bx bxl-facebook">
                        <FaFacebook />
                    </i>
                    <i className="bx bxl-youtube">
                        <FaYoutube />
                    </i>
                    <i className="bx bxl-whatsapp">
                        <FaWhatsapp />
                    </i>
                </div>
            </div>
            </div>

            <div className="footer-bottom">
                <p>
                    {new Date().getFullYear()} VELTOR MOTORS.
                    Todos os direitos reservados
                </p>
            </div>
        </footer>
    )
}

export default Footer;