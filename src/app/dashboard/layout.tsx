import { requeriAdmin } from "@/lib/auth"
import { Sidebar } from "@/components/dashboard/sidebar/sidebar"
import { MobileSidebar } from "@/components/dashboard/sidebar/mobile-sidebar"

export default async function DashboardLayout({ children }:{ children: React.ReactNode}){

  const user = await requeriAdmin()

  return (
   <div className="flex h-screen overflow-hidden text-white">
     {/* HEADER DESKTOP */}
     <Sidebar name={user.name}/>
    
     <div className="flex flex-1 flex-col overflow-hidden">
      {/*HEADER MOBILE */}
      <MobileSidebar name={user.name}/>

      <main className="flex-1 overflow-y-auto bg-app-sidebar">
        <div className="container max-w-full px-4 py-6 ">
           {children}
        </div>
      </main>
     </div>
   </div>
  )
}