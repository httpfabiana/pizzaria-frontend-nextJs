"use server"
import { getToken } from "@/lib/auth"

export async function createOrderAction(table: number, name: string) {
  
   try{
    const token = await getToken();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order`, {
      method: "POST",
      headers: {
       Authorization: `Bearer ${token}`,
       "Content-Type": "application/json"
      },
      body: JSON.stringify({ table, name})
    })

    if(!response.ok){
      const error = await response.json();
      return { success: false, error: error.error} ;
      }

      const order = await response.json();

     return { success: true, order}
     
   }catch(error) {
    if(error instanceof Error){
     return { success: false, error: error.message}
    }

     return { success: false, error: "Error ao criar pedido"}
   }
}

 
 export async function addItemAction(order_id: string, product_id: string, amount: number) {
   
    try{
     const token = await getToken();

     await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order/add`, {
       method: "POST",
       headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
       },
        body: JSON.stringify({
          order_id, 
          product_id,
          amount
        })
     })
      return { success: true,}

    }catch(error){
      if(error instanceof Error) {
       return { success: false, error: error.message}
      }

      return { success: false, error: "Erro ao add item ao pedido"}
    }
 }


 export async function finishOrderAction(order_id: string){

   try{
     const token = await getToken();

     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order/finish`, {
      method: "PUT",
      headers: {
       Authorization: `Bearer ${token}`,
       "Content-Type": "application/json" 
      },
      body: JSON.stringify({ order_id})
    })

    if(!response.ok){
      const error = await response.json()
      return { success: false, error: error.error }
    }
     return { success: true}

   }catch(error) {
    if(error instanceof Error){
      return { success: false, error: error.message}
    }
    return { success: false, error: "Erro ao finalizar pedido" }
   }
 }