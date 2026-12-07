export type Question = {
    questionNumber : number
    questionText : string,
    options : string[]
}

export const QUESTIONS : Question[] = [
    {
        questionNumber: 1,
        questionText:'Vin rouge,blanc ou rosé ?',
        options : ["Rouge","Blanc","Rosé"]
    },
    {
        questionNumber: 2,
        questionText:'Accompagné avec ? : ',
        options : ["Apéritif","Foie Gras","Poisson blanc","Saumon","Fruits de mer","Fromage","Volaille","Salade","Viande rouge","Dessert"]
    }

]