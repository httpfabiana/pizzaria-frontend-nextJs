"use client"
import { Dialog,DialogContent,DialogTrigger,DialogHeader,DialogTitle,DialogDescription } from "@/components/ui/dialog"
import { Select,SelectContent,SelectItem,SelectTrigger,SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { Category } from "@/lib/types"
import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { createProductAction } from "@/actions/products"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"
import { Upload } from "lucide-react"


interface ProductFormProps {
  categories: Category[];
}


export function ProductForm({ categories }: ProductFormProps){
   const router = useRouter();
   const [open, setOpen] = useState(false);
   const [selectedCategory, setSelectedCategory] = useState("")
   const [isLoading, setIsLoading] = useState(false);
   const [priceValue, setPriceValue] = useState("")
   const [imagePreview, setImagePreview] = useState<string | null>(null)
   const [imageFile, setImageFile] = useState<File | null>(null)

   function convertToCentavos(value: string): number {
    const clearValue = value.replace(/[R$\s]/g, "").replace(/\./g,"").replace(",", ".")

    const reais = parseFloat(clearValue) || 0;

    return Math.round(reais * 100)
   }

   async function handleCreateProducts(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
     setIsLoading(true)

     if(!imageFile){
      setIsLoading(false)
      return;
     }

     const formData = new FormData();
     const formElement = e.currentTarget;

     const name = (formElement.elements.namedItem("name") as HTMLInputElement)?.value
     const description = (formElement.elements.namedItem("description") as HTMLInputElement)?.value
     const priceInCents = convertToCentavos(priceValue)
   
     formData.append("name", name)
     formData.append("price", priceInCents.toString())
     formData.append("description", description)
     formData.append("category_id", selectedCategory)
     formData.append("file", imageFile)

     const resultado = await createProductAction(formData)

     setIsLoading(false)

     if(resultado.success){
       setOpen(false);
       setSelectedCategory("")
       router.refresh()
     }else{
      alert(resultado.error)  
     }
   }

    function formatToBrz(value: string) {
      //REMOVE TUDO QUE NÃO E NUMERO
      const numbers = value.replace(/\D/g, "")

      if(!numbers) return "" ;

      //CONVERTE PARA NUMEROS 
      const amount = parseInt(numbers) / 100;

      return amount.toLocaleString("pt-BR", {
       style: "currency",
       currency: "BRL"
      })
    }

   function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>){
     const formatedPrice = formatToBrz(e.target.value)
     setPriceValue(formatedPrice)
   }

   function handleImagePreview(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]

    if(file){
      if(file.size > 5 * 1024 * 1024) {
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
       setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
   }

   function clearImage(){
    setImageFile(null)
    setImagePreview(null)
   }

  return (
   <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
    <Button className="bg-brand-primary hover:bg-brand-primary font-semibold">
     <Plus className="h-6 w-6"/>
     Novo produto
    </Button>
    </DialogTrigger>

    <DialogContent className="p-6 bg-app-card text-white max-h-[90vh] overflow-y-auto">
     <DialogHeader>
      <DialogTitle>Criar novo produto</DialogTitle>
      <DialogDescription>Criando novo produto...</DialogDescription>
     </DialogHeader>  

     <form onSubmit={handleCreateProducts}>
      <div>
       <Label htmlFor="name" className="mb-3">Nome do produto</Label>
       <Input
        id="name"
        name="name"
        required
        placeholder="Digite o nome do produto..."
        className="border-app-border bg-app-background text-white"
       />
      </div>

      <div>
       <Label htmlFor="name" className="mb-2 mt-2">Preço</Label>
       <Input
        id="price"
        name="price"
        required
        placeholder="EX: 35,00"
        className="border-app-border bg-app-background text-white"
        value={priceValue}
        onChange={handlePriceChange}
       />
      </div>

       <div>
       <Label htmlFor="name" className="mb-2 mt-2">Descrição</Label>
       <Textarea
        id="description"
        name="description"
        required
        placeholder="Digite a descrição do produto..."
        className="border-app-border bg-app-background text-white"
       />
      </div>

       <div>
       <Label htmlFor="categoria" className="mb-2 mt-2">Categoria</Label>
       <Select value={selectedCategory} onValueChange={setSelectedCategory} required>
        <SelectTrigger className="border-app-border bg-app-background text-white">
         <SelectValue placeholder="Selecione uma categoria"/>
        </SelectTrigger>

        <SelectContent className="bg-app-card border-app-border">
          {categories.map(( category ) => (
           <SelectItem key={category.id} value={category.id} 
           className="text-white hover:bg-transparent focus:text-white focus:bg-app-background cursor-pointer">
             {category.name}
           </SelectItem>
          ))}
        </SelectContent>
       </Select>
      </div>

       <div className="space-y-2">
       <Label htmlFor="name" className="mb-2 mt-2">Imagem do produto</Label>
        {imagePreview ? (
          <div className="relative w-full h-48 border rounded-lg overflow-hidden">
           <Image
             src={imagePreview}
             alt=""
             fill
             className="object-cover"
           />

           <Button 
             type="submit" 
             variant="destructive" 
             onClick={clearImage}
             className="absolute to-2 right-2 z-20 mt-2"
             >
             Excluir
           </Button>
          </div>
         ) : (
          <div className="border-2 border-dashed rounded-md p-8 flex flex-col items-center">
            <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2"/>
            <Label htmlFor="file">Clique pra seleciona uma image</Label>
             <Input
             id="file"
             name="file"
             type="file"
             accept="image/jpeg, image/jpg, image/png"
             onChange={handleImagePreview}
             required
             className="hidden"
             />
          </div>  
         )} 
      </div>

      <Button type="submit" disabled={isLoading || !selectedCategory}
        className="w-full bg-brand-primary text-white hover:bg-brand-primary disabled:opacity-50"
      >
        {isLoading ? "Criando..." : "Criar produto"}
      </Button>
     </form>
    </DialogContent>
   </Dialog>
  )
}