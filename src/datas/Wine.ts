export type Wine = {
    name : string;
    image ?: string | null;
    type : "Rouge" | "Rosé" | "Blanc";
    price : number;
    taste ?: taste[];
    servirAvec ?: categoryAMangerAvec[];
    pétillant : boolean;
    description : string;
    linkProduct : string
}

export type categoryAMangerAvec = "Apéritif" | "Foie Gras" | "Poisson blanc" | "Saumon" | "Fruits de mer" | "Fromage" | "Volaille" | "Salade" | "Viande rouge" | "Dessert"
export type taste = "Sec" | "Corsé" | "Minéral" | "Doux" | "Frais" | "Acide" | "Sucré" | "Fruité" | "Amer" | "Boisé" | "Épicé" | "Agrumes" 

export const PRODUCTLIST : Wine[] = [
    {
        name : "Côtes de Gascogne",
        image : null,
        type : "Blanc",
        price : 6.90,
        taste : ["Frais", "Fruité"],
        servirAvec: ["Dessert", "Foie Gras"],
        pétillant : false,
        description : "Frais et fruité, ce vin blanc de Gascogne apporte une touche de gourmandise à vos apéritifs comme à vos desserts. Un vin tout en simplicité, idéal pour les petits plaisirs du quotidien. ",
        linkProduct : "https://www.picard.fr/produits/igp-cotes-de-gascogne-000000000000010356.html"
    },
    {
        name : "Pouilly-Fumé",
        image : null,
        type : "Blanc",
        price : 17.99,
        taste : ["Frais", "Agrumes", "Sec"],
        servirAvec: ["Poisson blanc","Fruits de mer","Apéritif","Fromage"],
        pétillant : false,
        description : "Ce vin blanc de Loire élaboré à partir de Sauvignon Blanc dévoile de belles notes minérales et une fraîcheur élégante. Il accompagne à merveille les poissons, les fruits de mer et vos apéritifs raffinés.",
        linkProduct : "https://www.picard.fr/produits/aop-pouilly-fume-000000000000010372.html"
    },
    {
        name : "Chablis",
        image : null,
        type : "Blanc",
        price : 14.99,
        taste : ["Frais","Minéral","Agrumes"],
        servirAvec: ["Fruits de mer","Poisson blanc"],
        pétillant : false,
        description : "Issu du vignoble bourguignon, ce Chablis séduit par sa finesse et sa fraîcheur. Un vin blanc élégant pour sublimer vos poissons et fruits de mer, ou simplement pour se faire plaisir autour d'un bon repas.",
        linkProduct : "https://www.picard.fr/produits/aop-chablis-la-chablisienne-000000000000010369.html"
    },
]