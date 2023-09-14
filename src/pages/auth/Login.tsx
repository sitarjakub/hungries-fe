import { SubmitHandler, useForm } from "react-hook-form"
import Cookies from "js-cookie"
import { Credentials } from "../../services/user/user.interface"
import { UserService } from "../../services/user/user.service"

export const Login = () => {
    const { register, handleSubmit } = useForm<Credentials>()
    const onSubmit: SubmitHandler<Credentials> = async (data) => {
        UserService.login(data)
            .then(res => {
                Cookies.set("accessToken", res.accessToken)
                Cookies.set("refreshToken", res.refreshToken)
            })
    }

    return(
        <>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input {...register("email")} />
                <input {...register("password")} />
                <button>Login</button>
            </form>
        </>
    )
}