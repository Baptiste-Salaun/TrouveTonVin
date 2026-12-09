import gascogneImg from "../assets/WineImage/Gascogne.avif"
import pouillyFumeImg from "../assets/WineImage/Pouilly-Fumé.avif"
import chablisImg from "../assets/WineImage/Chablis.avif"
import sauvignonImg from "../assets/WineImage/Sauvignon.avif"
import vicomteImg from "../assets/WineImage/Vicomté.avif"
import grandChavinImg from "../assets/WineImage/Grand Chavin Chardonnay.avif"
import grandChavinRoseImg from "../assets/WineImage/Grand Chavin Chardonnay Rosé.avif"
import pomereuilImg from "../assets/WineImage/Marquis de Pomereuil.avif"
import proseccoImg from "../assets/WineImage/Proseco.png"
import treillesImg from "../assets/WineImage/Domaine des Treilles.avif"
import vibratoImg from "../assets/WineImage/Vibrato.png"
import valadeImg from "../assets/WineImage/Valade.avif"
import cedreImg from "../assets/WineImage/Le Cèdre.avif"
import cigalesImg from "../assets/WineImage/Cigales Maïonnette.avif"
import plongeusesImg from "../assets/WineImage/Plongeuses.avif"
import pasDuCerfImg from "../assets/WineImage/Pas du Cerf.avif"

export type Wine = {
    name : string;
    image ?: string | null;
    type : "Rouge" | "Rosé" | "Blanc" ;
    price : number;
    taste ?: Taste[];
    servirAvec ?: CategoryAMangerAvec[];
    fromageAdapté ?: Fromage[]
    pétillant : boolean;
    description ?: string;
    linkProduct : string;
    bestForProduit ?: Products[];
    glassShape ?: GlassShape
}

export type CategoryAMangerAvec = 
 "Apéritif" |
 "Foie Gras" | 
 "Poisson blanc" | 
 "Poisson en sauce" | 
 "Saumon" | 
 "Fruits de mer" | 
 "Fromage" | 
 "Volaille" | 
 "Salade" | 
 "Plat en sauce" |
 "Viande rouge" | 
 "Agneau" | 
 "Charcuterie" | 
 "Dessert" | 
 "Plats asiatiques"

export type Taste = 
 "Sec" | 
 "Corsé" | 
 "Léger" | 
 "Minéral" | 
 "Doux" | 
 "Frais" | 
 "Acide" | 
 "Sucré" | 
 "Fruité" | 
 "Amer" | 
 "Boisé" | 
 "Épicé" | 
 "Agrumes" 
 
export type Fromage =
 "Comté" | 
 "Beaufort" | 
 "Brie" | 
 "Coulommiers" | 
 "Camembert" | 
 "St-Nectaire" | 
 "Reblochon" | 
 "Cantal" | 
 "Mimolette" | 
 "Gouda"

type Products = {
    image : string | null;
    link : string
}

type GlassShape = {
    name : string;
    image : string | null
}


export const WINELIST : Wine[] = [
    {
        name : "Côtes de Gascogne",
        image : gascogneImg,
        type : "Blanc",
        price : 6.90,
        taste : ["Frais", "Fruité"],
        servirAvec: ["Dessert", "Foie Gras"],
        pétillant : false,
        description : "Frais et fruité, ce vin blanc de Gascogne apporte une touche de gourmandise à vos apéritifs comme à vos desserts. Un vin tout en simplicité, idéal pour les petits plaisirs du quotidien.",
        linkProduct : "https://www.picard.fr/produits/igp-cotes-de-gascogne-000000000000010356.html"
    },
    {
        name : "Pouilly-Fumé",
        image : pouillyFumeImg,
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
        image : chablisImg,
        type : "Blanc",
        price : 14.99,
        taste : ["Sec","Frais","Minéral","Agrumes"],
        servirAvec: ["Fruits de mer","Poisson blanc"],
        pétillant : false,
        description : "Issu du vignoble bourguignon, ce Chablis séduit par sa finesse et sa fraîcheur. Un vin blanc élégant pour sublimer vos poissons et fruits de mer, ou simplement pour se faire plaisir autour d'un bon repas.",
        linkProduct : "https://www.picard.fr/produits/aop-chablis-la-chablisienne-000000000000010369.html"
    },
    {
        name:"Sauvignon",
        image : sauvignonImg,
        type: "Blanc",
        price: 8.99,
        taste: ["Sec","Frais","Agrumes",],
        servirAvec: ["Fruits de mer","Saumon","Apéritif","Fromage"],
        pétillant : false,
        description : "Blanc sec, frais et vif, avec des arômes d'agrumes et de fruits frais. Idéal pour accompagner l'apéritif, les poissons froids et les fruits de mer.",
        linkProduct : "https://www.picard.fr/produits/aop-touraine-sauvignon-000000000000085714.html"
    },
    {
        name : "IGP Pays d'Oc Chardonnay bio, La Vicomté",
        image : vicomteImg,
        type : "Blanc",
        price : 8.30,
        taste : ["Fruité"],
        servirAvec : ["Saumon","Poisson en sauce"],
        pétillant : false,
        description : "Blanc rond, souple et gourmand, avec des notes de fruits à chair blanche.",
        linkProduct : "https://www.picard.fr/produits/igp-pays-d-oc-bio-vicomte-000000000000085747.html"
    },
    {
        name : "Le Grand Chavin Chardonnay (sans alcool)",
        image : grandChavinImg,
        type : "Blanc",
        price : 12.90,
        taste : ["Frais","Fruité","Léger"],
        servirAvec : ["Poisson blanc","Volaille","Salade"],
        pétillant : true,
        description : "Ce vin désalcoolisé issu d’un cépage Chardonnay accompagnera harmonieusement une multitude de plats et recettes (apéritifs, volailles, poissons ou encore desserts).",
        linkProduct : "https://www.picard.fr/produits/le-grand-chavin-000000000000085511.html"
    },
    {
        name : "Champagne Brut Malard cuvée spéciale",
        image : null,
        type : "Blanc",
        price : 24.99,
        taste : ["Fruité"],
        servirAvec : ["Foie Gras","Fruits de mer","Apéritif"],
        pétillant : true,
        description : "Idéal pour les plats riches en goût.",
        linkProduct : "https://www.picard.fr/produits/champagne-brut-aop-000000000000085446.html"
    },
    {
        name : "Le Grand Chavin Rosé (sans alcool)",
        image : grandChavinRoseImg,
        type : "Rosé",
        price : 12.90,
        taste : ["Fruité","Frais"],
        servirAvec : ["Apéritif","Dessert"],
        pétillant : true,
        description : "Avec sa robe rosée et ses fines bulles, ce rosé effervescent sans alcool apporte une touche festive et élégante à vos célébrations. Une belle alternative pour trinquer à toutes les occasions !",
        linkProduct : "https://www.picard.fr/produits/le-grand-chavin-rose-vin-desalcoolise-000000000000010373.html"
    },
    {
        name : "Champagne brut, Marquis de Pomereuil",
        image : pomereuilImg,
        type : "Blanc",
        price : 20.99,
        taste : ["Frais","Sec","Agrumes"],
        servirAvec : ["Apéritif","Saumon","Fruits de mer"],
        pétillant : true,
        description : "Attaque fraîche et vive, sensation légère et aérienne. Ses bulles paraissent très dynamiques au palais avec un rendu plus sec grâce à sa fraîcheur.",
        linkProduct : "https://www.picard.fr/produits/aop-champ-brut-pomereuil-000000000000085445.html"
    },
    {
        name : "Prosecco Bosco Del Conte",
        image : proseccoImg,
        type : "Blanc",
        price : 7.99,
        taste : ["Fruité","Léger"],
        servirAvec : ["Apéritif","Fruits de mer","Volaille"],
        pétillant : true,
        description : "Vin pétillant frais, fruité et léger, avec des arômes de pomme verte, poire ou pêche fraîche et un petit côté fleuri/printanier.",
        linkProduct : "https://www.picard.fr/produits/prosecco-000000000000085655.html"
    },
    {
        name : "Côtes du Rhône Bio Domaine des Treilles",
        image : treillesImg,
        type : "Rouge",
        price : 7.99,
        taste : ["Corsé","Boisé"],
        servirAvec : ["Viande rouge","Agneau","Plat en sauce","Charcuterie","Fromage"],
        pétillant : false,
        description : "Idéal avec l'agneau, chaleureux, rond avec des tanins souples. Il donne du corps et du réconfort, avec une impression de douceur fruitée et une petite chaleur épicée/poivrée en fin de bouche.",
        linkProduct : "https://www.picard.fr/produits/aop-cotes-du-rhones-bio-000000000000085765.html"
    },
    {
        name : "Crozes Hermitage Vibrato R.Duvernay",
        image : vibratoImg,
        type : "Rouge",
        price : 12.99,
        taste : ["Fruité","Épicé"],
        servirAvec : ["Volaille","Viande rouge"],
        fromageAdapté : ["Comté","Beaufort","Brie","Coulommiers","Camembert","St-Nectaire","Reblochon"],
        pétillant : false,
        description : "Vin avec du relief et du caractère sans être lourd : on sent la matière, les fruits noirs et un côté poivré/épicé qui réveille le palais.",
        linkProduct : "https://www.picard.fr/produits/aop-crozes-hermitage-vib-000000000000085766.html"
    },
    {
        name : "AOP Bordeaux Supérieur, Château Valade",
        image : valadeImg,
        type : "Rouge",
        price : 8.99,
        taste : ["Fruité","Corsé"],
        servirAvec : ["Volaille","Viande rouge"],
        fromageAdapté : ["Cantal","Mimolette","Comté","Gouda"],
        pétillant : false,
        description : "Un rouge structuré, plus ferme et classique, avec des fruits noirs et une touche boisée/vanillée. Il a plus de poigne (de tanins) qu'un Côtes-du-Rhône.",
        linkProduct : "https://www.picard.fr/produits/aoc-bordeaux-sup-valade-000000000000085514.html",
    },
    {
        name : "AOP Saint Emilion Jean Faure - Le Cèdre",
        image : cedreImg,
        type : "Rouge",
        price : 14.90,
        taste : ["Fruité","Frais"],
        servirAvec : ["Volaille","Viande rouge"],
        fromageAdapté : ["Brie","Camembert","St-Nectaire","Comté"],
        pétillant : false,
        description : "Issu du prestigieux vignoble bordelais, ce vin rouge Saint-Émilion séduit par son caractère et son élégance. Idéal pour accompagner les viandes rouges et plats en sauce lors de vos repas conviviaux.",
        linkProduct : "https://www.picard.fr/produits/aop-saint-emilion-chateau-jean-faure-000000000000010397.html"
    },
    {
        name : "IGP Méditerranée Son Des Cigales Maïonnette",
        image : cigalesImg,
        type : "Rosé",
        price : 6.90,
        taste : ["Frais","Agrumes"],
        servirAvec : ["Fruits de mer","Poisson blanc","Salade","Volaille","Charcuterie"],
        pétillant : false,
        linkProduct : "https://www.picard.fr/produits/igp-mediterannee-cigales-000000000000085518.html"
    },
    {
        name : "AOP Coteaux d'Aix, Les Plongeuses",
        image : plongeusesImg,
        type : "Rosé",
        price : 7.99,
        taste : ["Sec","Fruité","Agrumes","Léger"],
        servirAvec : ["Poisson blanc","Fruits de mer","Plats asiatiques"],
        pétillant : false,
        linkProduct : "https://www.picard.fr/produits/aop-coteaux-d-aix-bio-000000000000010153.html"
    },
    {
        name : "AOP Côtes de Provence, Château Pas du Cerf",
        image : pasDuCerfImg,
        type : "Rosé",
        price : 8.99,
        taste : ["Fruité","Minéral"],
        servirAvec : ["Charcuterie","Agneau","Poisson blanc"],
        pétillant : false,
        linkProduct : "https://www.picard.fr/produits/aop-cote-provence-bio-000000000000085782.html"
    },
    
]

export const PRODUCTLIST : Products[] = [
    {
        image : null,
        link : ""
    }
]