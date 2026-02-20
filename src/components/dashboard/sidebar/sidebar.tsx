"use client"
import { ShoppingCart, Package, Tags, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../../ui/button";
import { logoutAction } from "@/actions/auth";


interface SidebarProps {
  name: string;
}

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

export function Sidebar({ name }: SidebarProps){
   const pathname = usePathname();

  return(
   <aside className=" hidden lg:flex flex-col h-screen w-64 border-r border-app-border bg-app-sidebar">

    <div className="border-b border-app-border p-6">
      <h2 className="text-white text-xl font-bold">
        la<span className="text-brand-primary">Fornalha🍕</span>
      </h2>
       <p className="text-sm text-gray-200 mt-1">Olá, {name}</p>
    </div>


     <nav className="flex-1 p-4 space-y-4">
      {menuItems.map( menu => {
        const Icon = menu.icon;
        const isActive = pathname === menu.herf

       return(
        <Link 
          href={menu.herf} 
          key={menu.herf} 
          className={cn("flex items-center gap-3 px-3 py-2 text-sm rounded-md font-medium transition-colors duration-300",
           isActive ? "bg-brand-primary text-whire" : "hover:bg-gray-600"
          )}
          >
          <Icon className="w-5 h-5"/>
          {menu.title}
        </Link>
       )
      })}
    </nav>
    <div className="border-t border-app-border p-4">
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
   </aside>
  )
}