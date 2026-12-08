export type Question = {
    questionNumber : number;
    questionText : string;
    options : Option[];
    multipleOptionSelection : boolean;
    canSelectNothing : boolean;
}

type Option = {
    id : string;
    text : string;
    emoji ?: string; 
}

export const QUESTIONS : Question[] = [
    {
        questionNumber: 1,
        questionText:'Vin rouge,blanc ou rosé ?',
        options : [
            {id : "rouge", text :"Rouge"},
            {id : "blanc" , text :"Blanc"},
            {id : "rose" , text :"Rosé"}
        ],
        multipleOptionSelection : true,
        canSelectNothing : false
    },
    {
        questionNumber: 2,
        questionText:'Accompagné avec ? : ',
        options :[
            { id: "aperitif", text: "Apéritif" },
            { id: "foie_gras", text: "Foie Gras" },
            { id: "poisson_blanc", text: "Poisson blanc" },
            { id: "poisson_en_sauce", text: "Poisson en sauce" },
            { id: "saumon", text: "Saumon" },
            { id: "fruits_de_mer", text: "Fruits de mer" },
            { id: "fromage", text: "Fromage" },
            { id: "volaille", text: "Volaille" },
            { id: "salade", text: "Salade" },
            { id: "plat_en_sauce", text: "Plat en sauce" },
            { id: "viande_rouge", text: "Viande rouge" },
            { id: "agneau", text: "Agneau" },
            { id: "charcuterie", text: "Charcuterie" },
            { id: "dessert", text: "Dessert" },
            { id: "plats_asiatiques", text: "Plats asiatiques" },
        ],
        multipleOptionSelection : true,
        canSelectNothing : false
    },
    {
        questionNumber : 3,
        questionText : 'Quel sont les gouts recherchés ? : ',
        options: [
            { id: "sec", text: "Sec" },
            { id: "corse", text: "Corsé" },
            { id: "leger", text: "Léger" },
            { id: "mineral", text: "Minéral" },
            { id: "doux", text: "Doux" },
            { id: "frais", text: "Frais" },
            { id: "acide", text: "Acide" },
            { id: "sucre", text: "Sucré" },
            { id: "fruite", text: "Fruité" },
            { id: "amer", text: "Amer" },
            { id: "boise", text: "Boisé" },
            { id: "epice", text: "Épicé" },
            { id: "agrumes", text: "Agrumes" }
        ],
        multipleOptionSelection : true,
        canSelectNothing : true,
    }
    

]