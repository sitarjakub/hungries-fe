export interface IIngredient {
    name: string
}

export interface IIngredientData extends IIngredient {
    authorId: string
}

export interface IIngredientDetail extends IIngredientData {
    _id: string
}
