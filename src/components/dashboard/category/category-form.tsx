"use client"
import { Plus } from "lucide-react";
import { Button } from "../../ui/button";
import { Dialog,DialogClose,DialogContent,DialogDescription,DialogFooter,DialogHeader,DialogTitle,DialogTrigger } from "../../ui/dialog"
import React, { useState } from "react"
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { createCategory } from "@/actions/categories";
import { useRouter } from "next/navigation";

export function CategoryForm(){
  const router = useRouter()
  const [open, setOpen] = useState(false);

  async function handleCreateCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget)
    const resultado = await createCategory(formData)

    if(resultado.success){
      setOpen(false)
      router.refresh()
      return;
    }else {
      
    }
  }

 return(
  <Dialog open={open} onOpenChange={setOpen}>
   <DialogTrigger asChild>
    <Button className="bg-brand-primary hover:bg-brand-primary font-semibold">
     <Plus className="h-5 w-5"/>
      Nova categoria
    </Button>
   </DialogTrigger>

   <DialogContent className="p-6 bg-app-card text-white">
    <DialogHeader>
     <DialogTitle className="text-white">Criar nova categoria</DialogTitle>
     <DialogDescription>Criando nova categoria...</DialogDescription>
    </DialogHeader>

     <form className="space-y-4" onSubmit={handleCreateCategory}>
      <div>
        <Label htmlFor="category" className="mb-3">Nome da categoria</Label>
        <Input
          id="name"
          name="name"
          required
          placeholder="Digite o nome da categoria..."
          className="border-app-border bg-app-background text-white"
        />
      </div>

      <Button type="submit" className="w-full bg-brand-primary text-white hover:bg-brand-primary">
        Criar categoria
      </Button>
     </form>
   </DialogContent>
  </Dialog>
 )
}