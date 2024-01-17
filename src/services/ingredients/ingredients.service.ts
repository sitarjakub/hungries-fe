import { requests } from '@/services/http.no-auth'
import {
  IIngredient,
  IIngredientDto,
} from '@/services/ingredients/ingredients.interface'
import { requestsAuth } from '../http.auth'

export const IngredientsService = {
  getIngredients: (
    filter?: string,
    limit?: number,
    dontInclude?: string[]
  ): Promise<IIngredient[]> => {
    return requests.get(
      `ingredients?${filter === undefined ? '' : `filter=${filter}`}${
        limit === undefined
          ? ''
          : `&limit=${limit}${
              dontInclude === undefined
                ? ''
                : `&dontInclude=${dontInclude.join(',')}`
            }`
      }`
    )
  },
  postIngredient: (data: IIngredientDto): Promise<IIngredient> => {
    return requestsAuth.post('ingredients', data)
  },
}
