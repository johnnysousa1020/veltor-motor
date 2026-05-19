import "../styles/Brands.css"

function Brands(){

    const brands = [
        "BMW",
        "Mercedes",
        "Audi",
        "Porsche",
        "BYD"
    ]

    return(
        <section className="brands">
            {
                brands.map((brand, index) => (
                    <div className="brand-item" key={index}>
                        <h2>{brand}</h2>
                    </div>
                ))
            }
        </section>
    )
}

export default Brands;