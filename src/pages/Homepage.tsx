import { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"

export const Homepage = () => {
    const [ingredients, setIngredients] = useState<string[]>([])

    const { toast } = useToast()
    const { register, handleSubmit, reset } = useForm<{ingredient: string}>()

    const onSubmit: SubmitHandler<{ingredient: string}> = async (data) => {
        if(ingredients.includes(data.ingredient)){
            toast({ title: "Ingredient already included" })
        }else{
            setIngredients(prev => [...prev, data.ingredient])
            reset()
        }
    }

    const removeIngredient = (ingr: string) => {
        const newIngredients = ingredients.filter(item => item !== ingr)
        setIngredients(newIngredients)
    }

    return(
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="text-center text-4xl mb-10">Hungries</h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>Type available ingredients:</Label>
                <div className="flex items-center mt-1">
                    <Input {...register("ingredient")} placeholder="Eggs.." className="rounded-r-none" />
                    <Button type="submit" className="rounded-l-none px-10">Add</Button>
                </div>
            </form>

            {ingredients.length > 0 && (
                <div className="flex items-center gap-3 mt-3">
                    {ingredients.map(ingr => {
                        return(
                            <p className="text-xs cursor-pointer" key={ingr} onClick={() => removeIngredient(ingr)}>{ingr}</p>
                        )
                    })}
                </div>
            )}
        </div>
    )
}