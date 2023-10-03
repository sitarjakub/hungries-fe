import { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '@/services/firebase'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useToast } from '@/components/ui/use-toast'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '@/redux/store'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button/button'
import { doc, setDoc } from 'firebase/firestore'

interface Credentials {
    displayName: string,
    email: string
    password: string
    repeatPassword: string
}

export const Register = () => {
    const { register, handleSubmit } = useForm<Credentials>()
    const userId = useAppSelector((state) => state.user.id)
    const navigate = useNavigate()
    const { toast } = useToast()
    const [loading, setLoading] = useState<boolean>(false)

    const onSubmit: SubmitHandler<Credentials> = (data) => {
        if (data.password === data.repeatPassword) {
            setLoading(true)
            createUserWithEmailAndPassword(auth, data.email, data.password)
                .then((user) => {
                    setDoc(doc(db, 'users', user.user.uid), {
                        displayName: data.displayName,
                        email: data.email,
                        posts: [],
                    })
                        .then(() => {
                            toast({ title: 'Successfully registered' })
                        })
                        .catch((err) => {
                            toast({ title: err.message ?? 'Server error' })
                        })
                        .finally(() => {
                            setLoading(false)
                        })
                })
                .catch((err) => {
                    toast({ title: err.message ?? 'Server error' })
                    setLoading(false)
                })
        } else {
            toast({ title: "Passwords don't match" })
        }
    }

    useEffect(() => {
        userId !== undefined && navigate('/')
    }, [userId, navigate])

    return (
        <div className="flex flex-col h-full justify-center w-2/3 mx-auto">
            <h1 className="font-serif text-center text-4xl mb-10">Register</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Label>Name</Label>
                <Input
                    {...register('displayName')}
                    placeholder="How shoud we call you?"
                    className="mb-4"
                />
                <Label>Email</Label>
                <Input
                    {...register('email')}
                    placeholder="Your email..."
                    className="mb-4"
                />
                <Label>Password</Label>
                <Input
                    {...register('password')}
                    type="password"
                    placeholder="Your password..."
                    className="mb-4"
                />
                <Label>Repeat password</Label>
                <div className="flex items-center">
                    <Input
                        {...register('repeatPassword')}
                        type="password"
                        placeholder="Repeat password..."
                        className="rounded-r-none"
                    />
                    <Button
                        type="submit"
                        className="rounded-l-none px-10"
                        disabled={loading}
                    >
                        Register
                    </Button>
                </div>
            </form>
        </div>
    )
}
