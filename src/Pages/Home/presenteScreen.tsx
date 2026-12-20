import "./presenteScreen.css";
import Header from "../../Components/Header/header";
import Footer from "../../Components/Footer/footer";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { IPresents } from "../../interface/IPresents";
import FuncoesTela from "../../Hooks/Presents/usePresents";

import PixBanner from "../../Components/PixBanner/pixBanner";

const CHAVE_PIX = "josehenriquecavichioli@gmail.com";
const POR_PAGINA = 15;


export default function PresenteScreen() {
    const navigate = useNavigate();

    const [presentes, setPresentes] = useState<IPresents[]>([]);
    const [loading, setLoading] = useState(true);
    const [paginaAtual, setPaginaAtual] = useState(1);
    const [copiado, setCopiado] = useState(false);

    // sempre existe pelo menos a página 1
    const totalPaginas = Math.max(1, Math.ceil(presentes.length / POR_PAGINA));
    const inicio = (paginaAtual - 1) * POR_PAGINA;
    const presentesDaPagina = presentes.slice(inicio, inicio + POR_PAGINA);

    function irParaPagina(pagina: number) {
        setPaginaAtual(pagina);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function BuscarDados() {
        try {
            const dados = await FuncoesTela().ListPresent();

            const ordenados = [...dados].sort(
                (a, b) => Number(b.available) - Number(a.available)
            );

            setPresentes(ordenados);
            setLoading(false);
        } catch (error) {
            console.error("Erro ao buscar presentes:", error);
        }
    }

    async function copiarPix() {
        try {
            await navigator.clipboard.writeText(CHAVE_PIX);
        } catch {
            // fallback para navegadores sem clipboard API
            const campo = document.createElement("textarea");
            campo.value = CHAVE_PIX;
            document.body.appendChild(campo);
            campo.select();
            document.execCommand("copy");
            document.body.removeChild(campo);
        }

        setCopiado(true);
        setTimeout(() => setCopiado(false), 2500);
    }

    useEffect(() => {
        BuscarDados();
    }, []);

    return (
        <section className="paginaPresentes">

            <header>
                <Header
                    onNavigate={() => navigate("/")}
                    cursor="pointer"
                />
            </header>

            {loading ? (
                <main className="loadingScreen">

                    <div className="loadingContent">

                        <div className="loadingIcon">
                            <div className="ring ringA"></div>
                            <div className="ring ringB"></div>
                            <div className="ringGlow"></div>
                        </div>

                        <h2>Carregando presentes</h2>

                        <div className="loadingDots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                    </div>

                </main>
            ) : (
                <main className="presentesMain">

                    <section className="containerPrincipal">

                        <section className="title-presents">
                            <h5>LISTA DE PRESENTES</h5>
                            <h2>ESCOLHA UM PRESENTE</h2>
                        </section>

                        <section className="pixWrapper">
                            <div className="cardPresente cardPix">

                                <div className="cardImagem">
                                    <PixBanner chave={CHAVE_PIX} />
                                </div>

                                <div className="cardInfo">

                                    <h3>Pix com valor livre</h3>

                                    <button
                                        className={`btnPresentear ${copiado ? "copiado" : ""}`}
                                        onClick={copiarPix}
                                    >
                                        {copiado ? "✓ Pix copiado" : "Copiar Pix"}
                                    </button>

                                </div>

                            </div>
                        </section>

                        <section className="cards">

                            {presentesDaPagina.map((presente) => (
                                <div
                                    className={`cardPresente ${!presente.available ? "indisponivel" : ""}`}
                                    key={presente.id}
                                >

                                    <div className="cardImagem">
                                        <img
                                            src={`http://casamento.runasp.net${presente.urlFoto}`}
                                            alt={presente.namePresent}
                                        />

                                        {!presente.available && (
                                            <span className="selo">
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    width="14"
                                                    height="14"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M20 6 9 17l-5-5" />
                                                </svg>
                                                Já presenteado
                                            </span>
                                        )}
                                    </div>

                                    <div className="cardInfo">

                                        <h3>{presente.namePresent}</h3>

                                        <p className="preco">R$ {presente.pricePresent}</p>

                                        {presente.available ? (
                                            <button
                                                className="btnPresentear"
                                                onClick={() => navigate(`/presente/${presente.id}`)}
                                            >
                                                Presentear
                                            </button>
                                        ) : (
                                            <div className="statusIndisponivel">Indisponível</div>
                                        )}

                                    </div>

                                </div>
                            ))}

                        </section>

                        {/* PAGINAÇÃO: sempre visível, fora do map */}
                        <nav className="paginacao" aria-label="Paginação dos presentes">

                            <button
                                className="pagBtn pagSeta"
                                onClick={() => irParaPagina(paginaAtual - 1)}
                                disabled={paginaAtual === 1}
                                aria-label="Página anterior"
                            >
                                ‹
                            </button>

                            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((numero) => (
                                <button
                                    key={numero}
                                    className={`pagBtn ${numero === paginaAtual ? "ativo" : ""}`}
                                    onClick={() => irParaPagina(numero)}
                                    aria-current={numero === paginaAtual ? "page" : undefined}
                                >
                                    {numero}
                                </button>
                            ))}

                            <button
                                className="pagBtn pagSeta"
                                onClick={() => irParaPagina(paginaAtual + 1)}
                                disabled={paginaAtual === totalPaginas}
                                aria-label="Próxima página"
                            >
                                ›
                            </button>

                        </nav>

                    </section>

                </main>
            )}

            <footer>
                <Footer />
            </footer>

        </section>
    );
}