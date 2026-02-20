"use client"
import { ShoppingCart, Package, Tags, Menu, LogOut } from "lucide-react"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../../ui/button";
import { logoutAction } from "@/actions/auth";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../../ui/sheet";
import { useState } from "react";

const menuItems = [
  {
    title: "Pedidos",
    herf:  "/dashboard",
    icon:  ShoppingCart
  },
  { 
    title: "Produtos",
    herf:  "/dashboard/products",
    icon:  Package
  },
   { 
    title: "Categorias",
    herf:  "/dashboard/categories",
    icon:  Tags
  },
]

interface SidebarName {
  name: string;
}

export function MobileSidebar({ name }: SidebarName){
   const pathname = usePathname();
   const [open, setOpen] = useState(false)

  return(
   <div className="lg:hidden">
    <header className="sticky top-0 z-50 border-b border-app-border bg-app-background">
     <div className="flex h-16 items-center justify-between px-4">
      <Sheet open={open} onOpenChange={setOpen}>
       <SheetTrigger>
        <Button variant='ghost' size='icon' asChild>
         <Menu className="w-6 h-6"/>
        </Button>
       </SheetTrigger>

         <SheetContent side="left" className="w-72 p-0 border-app-border bg-app-sidebar text-white">
         <SheetHeader className="border-b border-app-border p-6">
         <SheetTitle className="text-white text-xl">
           Menu
         </SheetTitle>
         <p className="font-semibold">Olá, {name}</p>
         </SheetHeader>

         {/* MENU DE NAVEGAÇÃO */}
         <nav className="flex-1 flex-col p-4 space-y-4">
         {menuItems.map( menu => {
          const Icon = menu.icon;
          const isActive = pathname === menu.herf

         return(
         <Link 
          href={menu.herf} 
          key={menu.herf} 
          className={cn("flex items-center gap-3 px-3 py-2 text-sm rounded-md text-white font-medium transition-colors duration-300",
           isActive ? "bg-brand-primary text-whire" : "hover:bg-gray-600"
          )}
          >
          <Icon className="w-5 h-5"/>
          {menu.title}
         </Link>
         )
         })}
          </nav>

         <div className="absolute bottom-0 w-full border-t border-app-border p-4">
         <form action={logoutAction}>
         <Button 
          type="submit" 
          variant="ghost" 
          className="w-full justify-start gap-3 text-white hover:text-white hover:bg-transparent cursor-pointer">
         <LogOut className="w-6 h-6"/>
          Sair
         </Button>
         </form>
          </div>
       </SheetContent>
      </Sheet> 

       <h1 className="text-white font-bold">
        la<span className="text-brand-primary">Fornalha🍕</span>
       </h1>
        <div className="w-10"></div>
     </div>
    </header>
   </div>
  )
}