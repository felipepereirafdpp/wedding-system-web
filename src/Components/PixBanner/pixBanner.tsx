const SERIF = "'Cormorant Garamond', Georgia, serif";
const VERDE = "#1f4a2c";
const OURO = "#c9a227";
const CREME = "#fbf3df";

function Laco({ transform }: { transform: string }) {
    return (
        <g transform={transform} fill={VERDE} stroke={OURO} strokeWidth="2">
            <path d="M0 0 C-45 -35 -60 15 -35 35 C-20 45 -5 20 0 0Z" />
            <path d="M0 0 C45 -35 60 15 35 35 C20 45 5 20 0 0Z" />
            <path d="M-5 8 L-35 62 L-18 58 L-8 76 L5 10Z" />
            <path d="M5 8 L35 56 L18 56 L10 74 L-2 10Z" />
            <circle r="9" />
        </g>
    );
}

function Celular({ transform }: { transform: string }) {
    return (
        <g transform={transform}>
            <rect x="-44" y="-74" width="88" height="148" rx="16" fill={CREME} stroke={OURO} strokeWidth="9" />
            <rect x="-44" y="-74" width="88" height="148" rx="16" fill="none" stroke={VERDE} strokeWidth="5" />
            <g transform="translate(0,-28) rotate(45)" fill="#2bb39a">
                <rect x="-17" y="-17" width="15" height="15" rx="4" />
                <rect x="2" y="-17" width="15" height="15" rx="4" />
                <rect x="-17" y="2" width="15" height="15" rx="4" />
                <rect x="2" y="2" width="15" height="15" rx="4" />
            </g>
            <text x="0" y="24" textAnchor="middle" fontFamily={SERIF} fontSize="34" fill={VERDE}>pix</text>
            <path
                transform="translate(0,48)"
                d="M0 7 C-14 -5 -8 -15 0 -7 C8 -15 14 -5 0 7Z"
                fill="none" stroke={VERDE} strokeWidth="2.5"
            />
        </g>
    );
}

function Coracao({ transform, cor = OURO }: { transform: string; cor?: string }) {
    return (
        <path
            transform={transform}
            d="M0 7 C-14 -5 -8 -15 0 -7 C8 -15 14 -5 0 7Z"
            fill="none" stroke={cor} strokeWidth="2.5" strokeLinejoin="round"
        />
    );
}

function Moldura({ w, h }: { w: number; h: number }) {
    return (
        <>
            <rect width={w} height={h} fill={VERDE} />
            <rect x="10" y="10" width={w - 20} height={h - 20} rx="8" fill={CREME} />
            <rect x="18" y="18" width={w - 36} height={h - 36} rx="6" fill="none" stroke={OURO} strokeWidth="2" />
        </>
    );
}

interface PixBannerProps {
    chave: string;
}

export default function PixBanner({ chave }: PixBannerProps) {
    return (
        <>
            {/* ===== DESKTOP (largo) ===== */}
            <svg
                className="pixSvg pixSvgWide"
                viewBox="0 0 1200 240"
                role="img"
                aria-label="Pix com valor livre"
            >
                <Moldura w={1200} h={240} />
                <Laco transform="translate(85,62)" />
                <Celular transform="translate(190,128) rotate(-12)" />

                {/* título */}
                <path
                    d="M668 52 L1000 46 L992 104 L672 112 Z"
                    fill="#f6c935" opacity="0.9"
                />
                <text x="655" y="100" textAnchor="end" fontFamily={SERIF} fontSize="64" fontWeight="700" fontStyle="italic" fill={VERDE}>
                    Pix com
                </text>
                <text x="680" y="100" textAnchor="start" fontFamily={SERIF} fontSize="64" fontWeight="700" fontStyle="italic" fill={VERDE}>
                    Valor Livre
                </text>

                <text x="710" y="142" textAnchor="middle" fontFamily={SERIF} fontSize="24" fontStyle="italic" fontWeight="600" fill="#1a251b">
                    Prefere escolher o valor do seu presente? Fique à vontade!
                </text>

                {/* chave */}
                <rect x="430" y="162" width="560" height="52" rx="26" fill={VERDE} stroke={OURO} strokeWidth="2.5" />
                <text x="710" y="196" textAnchor="middle" fontFamily={SERIF} fontSize="23" fontWeight="600" fill="#ffffff">
                    Chave Pix: {chave}
                </text>

                {/* detalhes */}
                <Coracao transform="translate(1090,70) scale(2)" />
                <Coracao transform="translate(1090,130) scale(1)" />
                <path d="M1040 170 Q1090 150 1140 170" fill="none" stroke={OURO} strokeWidth="2.5" />
            </svg>

            {/* ===== CELULAR (compacto) ===== */}
            <svg
                className="pixSvg pixSvgCompact"
                viewBox="0 0 600 300"
                role="img"
                aria-label="Pix com valor livre"
            >
                <Moldura w={600} h={300} />
                <Laco transform="translate(70,58) scale(0.85)" />
                <Celular transform="translate(88,172) rotate(-12) scale(0.9)" />

                <path d="M232 100 L492 95 L486 152 L236 158 Z" fill="#f6c935" opacity="0.9" />
                <text x="360" y="84" textAnchor="middle" fontFamily={SERIF} fontSize="46" fontWeight="700" fontStyle="italic" fill={VERDE}>
                    Pix com
                </text>
                <text x="360" y="142" textAnchor="middle" fontFamily={SERIF} fontSize="54" fontWeight="700" fontStyle="italic" fill={VERDE}>
                    Valor Livre
                </text>

                <text x="360" y="184" textAnchor="middle" fontFamily={SERIF} fontSize="27" fontStyle="italic" fontWeight="600" fill="#1a251b">
                    Prefere escolher o valor do seu presente?
                </text>
                <text x="360" y="206" textAnchor="middle" fontFamily={SERIF} fontSize="26.5" fontStyle="italic" fontWeight="600" fill="#1a251b" >
                    Fique à vontade!
                </text>

                <rect x="150" y="226" width="425" height="44" rx="22" fill={VERDE} stroke={OURO} strokeWidth="2" />
                <text x="362" y="254" textAnchor="middle" fontFamily={SERIF} fontSize="21.5" fontWeight="600" fill="#ffffff">
                    Chave Pix: {chave}
                </text>

                <Coracao transform="translate(520,50) scale(1.6)" />
            </svg>
        </>
    );
}