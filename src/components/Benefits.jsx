import "../styles/Benefits.css"

function Benefits(){

    const benefits = [
        {
            icon: "🛡️",
            title: "GARANTIA PREMIUM",
            text: "Garantia de até 3 anos em todos os veículos."
        },
        {
            icon: "🎧",
            title: "ATENDIMENTO EXCLUSIVO",
            text: "Suporte dedicado para uma experiência única."
        },
        {
            icon: "⇄",
            title: "TROCA COM FACILIDADE",
            text: "Seu usado na troca com avaliação justa."
        },
        {
            icon: "💳",
            title: "FINANCIAMENTO",
            text: "Condições especiais e aprovação rápida."
        }
    ]

    return(
        <section className="benefits">
            {
                benefits.map((item, index) => (
                    <div className="benefit-card" key={index}>
                        <div className="benefit-icon">
                            {item.icon}
                        </div>

                        <div>
                            <h3>
                                {item.title}
                            </h3>

                            <p>
                                {item.text}
                            </p>
                        </div>
                    </div>
                ))
            }
        </section>
    )
}

export default Benefits;