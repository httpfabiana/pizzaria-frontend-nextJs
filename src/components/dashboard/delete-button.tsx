"use client"

import { Trash } from "lucide-react"
import { Button } from "../ui/button"
import { deleteProductAction } from "@/actions/products"
import { useRouter } from "next/navigation"

interface DeleteButtonProps {
  productId: string;
}

export function DeleteButtonProduct({ productId }: DeleteButtonProps){
    const router = useRouter();

   async function handleDeleteProduct() {
    const result =  await deleteProductAction(productId)

    if(result.success){
      router.refresh()
      return;
    }
   }

  return(
   <Button className="bg-brand-primary" onClick={handleDeleteProduct}>
     <Trash className="h-5 w-5"/>
   </Button>
  )
}