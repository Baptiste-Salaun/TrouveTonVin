import { DISH_EMOJIS, TASTE_EMOJIS, WINE_TYPE_EMOJIS } from "./emojis"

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
        questionText: 'Vin rouge, blanc ou rosé ?',
        options : [
            { id: "rouge", text: "Rouge", emoji: WINE_TYPE_EMOJIS["Rouge"] },
            { id: "blanc", text: "Blanc", emoji: WINE_TYPE_EMOJIS["Blanc"] },
            { id: "rose", text: "Rosé", emoji: WINE_TYPE_EMOJIS["Rosé"] },
        ],
        multipleOptionSelection : true,
        canSelectNothing : false
    },
    {
        questionNumber: 2,
        questionText: 'Accompagné avec ?',
        options : [
            { id: "aperitif", text: "Apéritif", emoji: DISH_EMOJIS["Apéritif"] },
            { id: "foie_gras", text: "Foie Gras", emoji: DISH_EMOJIS["Foie Gras"] },
            { id: "poisson_blanc", text: "Poisson blanc", emoji: DISH_EMOJIS["Poisson blanc"] },
            { id: "poisson_en_sauce", text: "Poisson en sauce", emoji: DISH_EMOJIS["Poisson en sauce"] },
            { id: "saumon", text: "Saumon", emoji: DISH_EMOJIS["Saumon"] },
            { id: "fruits_de_mer", text: "Fruits de mer", emoji: DISH_EMOJIS["Fruits de mer"] },
            { id: "fromage", text: "Fromage", emoji: DISH_EMOJIS["Fromage"] },
            { id: "volaille", text: "Volaille", emoji: DISH_EMOJIS["Volaille"] },
            { id: "salade", text: "Salade", emoji: DISH_EMOJIS["Salade"] },
            { id: "plat_en_sauce", text: "Plat en sauce", emoji: DISH_EMOJIS["Plat en sauce"] },
            { id: "viande_rouge", text: "Viande rouge", emoji: DISH_EMOJIS["Viande rouge"] },
            { id: "agneau", text: "Agneau", emoji: DISH_EMOJIS["Agneau"] },
            { id: "charcuterie", text: "Charcuterie", emoji: DISH_EMOJIS["Charcuterie"] },
            { id: "dessert", text: "Dessert", emoji: DISH_EMOJIS["Dessert"] },
            { id: "plats_asiatiques", text: "Plats asiatiques", emoji: DISH_EMOJIS["Plats asiatiques"] },
        ],
        multipleOptionSelection : true,
        canSelectNothing : false
    },
    {
        questionNumber : 3,
        questionText : 'Quels sont les goûts recherchés ?',
        options : [
            { id: "sec", text: "Sec", emoji: TASTE_EMOJIS["Sec"] },
            { id: "corse", text: "Corsé", emoji: TASTE_EMOJIS["Corsé"] },
            { id: "leger", text: "Léger", emoji: TASTE_EMOJIS["Léger"] },
            { id: "mineral", text: "Minéral", emoji: TASTE_EMOJIS["Minéral"] },
            { id: "doux", text: "Doux", emoji: TASTE_EMOJIS["Doux"] },
            { id: "frais", text: "Frais", emoji: TASTE_EMOJIS["Frais"] },
            { id: "acide", text: "Acide", emoji: TASTE_EMOJIS["Acide"] },
            { id: "sucre", text: "Sucré", emoji: TASTE_EMOJIS["Sucré"] },
            { id: "fruite", text: "Fruité", emoji: TASTE_EMOJIS["Fruité"] },
            { id: "amer", text: "Amer", emoji: TASTE_EMOJIS["Amer"] },
            { id: "boise", text: "Boisé", emoji: TASTE_EMOJIS["Boisé"] },
            { id: "epice", text: "Épicé", emoji: TASTE_EMOJIS["Épicé"] },
            { id: "agrumes", text: "Agrumes", emoji: TASTE_EMOJIS["Agrumes"] },
        ],
        multipleOptionSelection : true,
        canSelectNothing : true,
    }
]