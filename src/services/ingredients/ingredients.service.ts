import { requests } from '@/services/http.no-auth'
import {
    IIngredientData,
    IIngredientDetail,
    IIngredientsResponse,
} from '@/services/ingredients/ingredients.interface'
import { requestsAuth } from '../http.auth'

export const IngredientsService = {
    getIngredients: (filter?: string): Promise<IIngredientsResponse> => {
        return requests.get(
            `ingredients${filter === undefined ? '' : `?filters=${filter}`}`
        )
    },
    postIngredient: (data: IIngredientData): Promise<IIngredientDetail> => {
        return requestsAuth.post('ingredients', data)
    },
}
