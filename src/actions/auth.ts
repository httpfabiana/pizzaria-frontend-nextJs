"use server"
import { apiClient } from "@/lib/api";
import { User } from "@/lib/types";
import { AuthSession } from "@/lib/types";
import { setToken, deleteToken } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function registerAction(prevStates: { success: boolean; error: string, redirect?: string} | null, formData: FormData) {
   
  try{
   const name = formData.get("name") as string;
   const email = formData.get("email") as string;
   const password = formData.get("password") as string;

     const data = {
     name: name,
     email: email,
     password: password
   }

   await apiClient<User>("/users", {
    method: "POST",
    body: JSON.stringify(data)
   })

    return { success: true, error: "", redirect: "/login"}

  }catch(error){
    if(error instanceof Error){
      return { success: false, error: error.message}
    }
    return { success: false, error: "Error ao criar conta"}
  }
}

export async function loginAction(prevStates: { success: boolean; error: string, redirect?: string} | null, formData: FormData) {
  
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const data = {
     email: email,
     password: password
    }

    const response =  await apiClient<AuthSession>("/session", {
     method: "POST",
     body: JSON.stringify(data)
    })

    await setToken(response.token)
    return { success: true, error: "", redirect: "/dashboard"}

  }catch(error) {
   if(error instanceof Error) {
    return { success: false, error: error.message}
   }
   return { success: false, error: "error ao fazer login"}
  }
}

export async function logoutAction() {
  
   await deleteToken();
   redirect("/login")
}