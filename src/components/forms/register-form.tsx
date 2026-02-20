"use client"
import { Card,CardContent,CardHeader,CardTitle } from "../ui/card"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import Link from "next/link"
import { useActionState, useEffect } from "react"
import { registerAction } from "@/actions/auth"
import { useRouter } from "next/navigation"

export default function RegisterForm(){

   const router = useRouter()
   const [state, formAction, isPending] = useActionState(registerAction, null)

   useEffect(() => {
     if(state?.success && state?.redirect) {
      router.replace(state.redirect)
     }
   }, [state, router])

  return (
   <Card className="bg-app-card border-app-border w-full max-w-md mx-auto">
    <CardHeader>
     <CardTitle className="text-white text-center text-3xl sm:text-4xl font-bold">
      La<span className="text-brand-primary">Fornalha🍕</span>
     </CardTitle>

     <CardContent>
      <form className="space-y-4" action={formAction}>
       <div className="space-y-3">
        <Label htmlFor="name" className="text-white">Nome</Label>
        <Input
         type="text"
         id="name"
         name="name"
         placeholder="Digite seu nome.."
         required
         minLength={3}
         className="text-white bg-app-background border border-app-border"
        />
       </div>

       <div className="space-y-3">
        <Label htmlFor="email" className="text-white">Email</Label>
        <Input
         type="email"
         id="email"
         name="email"
         placeholder="Digite seu email..."
         required
         className="text-white bg-app-background border border-app-border"
        />
       </div>

       <div className="space-y-3">
        <Label htmlFor="password" className="text-white">Senha</Label>
        <Input
         type="text"
         id="password"
         name="password"
         placeholder="Digite sua senha.."
         required
         minLength={3}
         className="text-white bg-app-background border border-app-border"
        />
       </div>

       <Button type="submit" className="w-full bg-brand-primary text-white hover:bg-brand-primary">
         { isPending ? "Criando conta..." : "Cadastrar" }
       </Button>

       <p className="text-center text-sm text-gray-100">
         Já tem uma conta? <Link href='/login' className="text-brand-primary font-semibold">Faça o login</Link>
       </p>
      </form>
     </CardContent>
    </CardHeader>
   </Card>
  )
}