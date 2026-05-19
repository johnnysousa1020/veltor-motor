import "../styles/Header.css"

function Header(){
    return(
        <header className="header">

            <div className="logo">
                <h1>VELTOR</h1>
                <span>MOTORS</span>
            </div>

            <nav className="navbar">
                <a href="#">Home</a>
                <a href="#">Estoque</a>
                <a href="#">Premium</a>
                <a href="#">Sobre</a>
                <a href="#">Contato</a>
                <a href="#">Favoritos</a>
            </nav>

            <button className="test-drive-btn">Agentar Test Drive</button>
        </header>
    )
}

export default Header;