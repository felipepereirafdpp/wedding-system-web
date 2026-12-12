'use client';
import logo from "../../Assets/images/Tipografia.png";
import { useNavigate } from 'react-router-dom';
import "./footer.css";



export default function Footer() {
    const navigate = useNavigate();

    const irParaPresentes = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        navigate("/presenteScreen");
    };

    return (
        <footer className="footer">
            <div className="conteudoFooter">
                <div className="siglaFooter">
                    <img className="footerIMG" src={logo} alt="Logo" />
                </div>

                <div className="containerFooter">
                        

                       <div className="presentes">
                        <h2 className="tituloFooter">LISTA DE PRESENTES</h2>
                        <a className="linkPresentes" href="/presenteScreen" onClick={irParaPresentes}>
                            Ver lista de presentes ➝
                        </a>
                    </div>

                   
                </div>
            </div>

            <div className="baseFooter">
                <hr className="linhaFooter" />
                <p className="direitos">© 2026 Desenvolvido por EvoCode</p>
            </div>
        </footer>
    );
}