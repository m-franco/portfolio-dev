import type { Lang } from "./ui";

export const COMPANY_NAME = "Matias Franco S.A.S.";
export const CONTACT_EMAIL = "contact@matiasfranco.dev";
export const COMPANY_PATHS: Record<Lang, string> = { en: "/company/", es: "/es/company/" };

export const company = {
    en: {
        meta: {
            title: `${COMPANY_NAME} - Software development in Uruguay`,
            description: "Uruguayan software company. Websites, mobile apps and games, including Encastrio and Actuación Completa.",
        },
        intro: "Software company based in Montevideo, Uruguay. We build websites, mobile apps and games: our own products and projects for clients.",
        products: "Our products",
        list: [
            {
                title: "Encastrio",
                status: "Coming soon to Android and iPhone",
                description: "A puzzle game about fitting pieces together: turn them, match the shapes and fill the board. 100 levels, in 7 languages.",
                image: "/projects/encastrio.jpg",
                imageAlt: "The Encastrio logo, made of game pieces, above the board",
                links: [],
            },
            {
                title: "Actuación Completa",
                status: "Available on the web",
                description: "The archive of Uruguayan carnival: performance videos, credits, lyrics, results and the careers of the people who take part in it.",
                image: "/projects/actuacioncompleta.jpg",
                imageAlt: "Actuación Completa home page",
                links: [{ label: "Visit actuacioncompleta.com", href: "https://actuacioncompleta.com/" }],
            },
        ],
        details: "Company details",
        legalName: "Legal name",
        location: "Location",
        email: "Email",
        lead: "Led by",
    },
    es: {
        meta: {
            title: `${COMPANY_NAME} - Desarrollo de software en Uruguay`,
            description: "Empresa uruguaya de software. Sitios web, aplicaciones y juegos, como Encastrio y Actuación Completa.",
        },
        intro: "Empresa de software de Montevideo, Uruguay. Hacemos sitios web, aplicaciones y juegos: productos propios y proyectos para clientes.",
        products: "Nuestros productos",
        list: [
            {
                title: "Encastrio",
                status: "Próximamente en Android y iPhone",
                description: "Un juego de ingenio para encastrar fichas: girarlas, hacer coincidir las formas y completar el tablero. 100 niveles, en 7 idiomas.",
                image: "/projects/encastrio.jpg",
                imageAlt: "El logo de Encastrio, armado con fichas del juego, sobre el tablero",
                links: [],
            },
            {
                title: "Actuación Completa",
                status: "Disponible en la web",
                description: "El archivo del carnaval uruguayo: videos de las actuaciones, fichas técnicas, letras, resultados y las trayectorias de quienes lo hacen.",
                image: "/projects/actuacioncompleta.jpg",
                imageAlt: "Página de inicio de Actuación Completa",
                links: [{ label: "Ir a actuacioncompleta.com", href: "https://actuacioncompleta.com/" }],
            },
        ],
        details: "Datos de la empresa",
        legalName: "Nombre legal",
        location: "Ubicación",
        email: "Correo",
        lead: "A cargo de",
    },
};
