import "../styles/Cta.css"

function Cta(){
    return(
        <section className="cta">
            <div className="cta-overlay"></div>

            <div className="cta-content">
                <h2>
                    PRONTO PARA DIRIGIR <br />
                    O EXTRAORDINÁRIO?
                </h2>

                <p>
                    Entre em contato com nossa equipe
                    e viva experiência Veltor Motors.
                </p>
            </div>

            <button>
                FALE CONOSCO
            </button>
        </section>
    )
}

export default Cta;