"use client"
import { Button } from "@/components/ui/button"
import { EyeIcon, RefreshCcw } from "lucide-react"
import { useState, useEffect } from "react"
import { Order } from "@/lib/types"
import { apiClient } from "@/lib/api"
import { Card,CardTitle,CardContent, CardHeader } from "../../ui/card";
import { Badge } from "../../ui/badge"
import { OrderModal } from "./detail-order-modal"
import { CreateOrderModal } from "./modal-create-orders"
import { formatPrice } from "@/lib/format"
import { finishOrderAction } from "@/actions/order"
import { useRouter } from "next/navigation"

interface OrdersProps {
  token: string;  
}


export default function ContentOrders ({ token, }: OrdersProps){
   const router = useRouter();
   const [loading, setLoading] = useState(true);
   const [orders, setOrders] = useState<Order[]>([]);
   const [selecionaIdOrder, setSelecionaIdOrder] = useState<null | string>(null)

   const fetchOrders = async () => {
     try{
      const response = await apiClient<Order[]>("/orders?draft=true", {
        method: "GET",
        cache: "no-store",
        token: token
      })

      const pendingOrders = response.filter( order => !order.status)

       setOrders(pendingOrders)
       setLoading(false)

     }catch(error){
      setLoading(false)
     }
   }

   useEffect(() => {
     
      async function  loadOrders() {
        await fetchOrders()
      }

       loadOrders()
   },[])

     const calcularPedido = (order: Order) => {
     if(!order.items) return 0;

     return order.items.reduce(( total, item) => {
      return total + item.product.price * item.amount
     }, 0)
    }

     const handleFinish = async (orderId: string) => {
      await finishOrderAction(orderId);

      setOrders(prev => 
        prev.filter(order => order.id !== orderId)
      )
    }

  return(
    <div className="space-y-4 sm:space-y-6">
     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
       <h1 className="text-2xl sm:text-3xl font-bold text-white">Pedidos</h1>
       <p className="text-sm sm:text-base mt-1">Gerencie os pedidos da cozinha</p>
      </div>

      <div className="flex gap-2">
        <CreateOrderModal onCreated={fetchOrders} token={token}/>
    
       <Button onClick={async () => await fetchOrders()} className="bg-brand-primary text-white hover:bg-brand-primary">
        <RefreshCcw/>
       </Button>
      </div>
    </div>

      {loading ? (
       <div>
         <p className="text-center text-gray-500">Carregando pedidos</p>
       </div>
      ) : orders.length === 0 ? (
       <div>
         <p className="text-center text-gray-500">Nenhum pedido encontrado</p>
       </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {orders.map( order => (
           <Card key={order.id} className="bg-app-card border-app-border text-white">
            <CardHeader>
             <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-lg lg:text-xl font-bold flex items-center gap-2 justify-between">
                Mesa {order.table}
                <Badge variant='secondary' className="text-xs select-none">Produção</Badge>
              </CardTitle>
             </div>
            </CardHeader>

            <CardContent className="space-y-3 sm:space-y-4">
             <div>
              {order.items && order.items.length > 0 && (
                <div className="space-y-1">
                 {order.items.slice(0,2).map( item => (
                  <p key={item.id} className="text-xs sm:text-sm text-gray-200 truncate">
                   - {item.amount}x {item.product.name}
                  </p> 
                 ))}
                </div>
              )}
             </div>

             <div className="flex sm:flex-row items-center justify-between pt-4 border-t border-app-border gap-3">
              <div className="self-start ">
                <p className="text-sm text-gray-400 md:text-base">Total</p>
                <p className="text-base font-bold text-brand-primary">
                   {formatPrice(calcularPedido(order))}
                </p>
              </div>
     
             <Button
               className="bg-green-600 hover:bg-green-500 ml-1"
               onClick={() => handleFinish(order.id)}
            >
              Finalizar
            </Button>



              <Button onClick={() => setSelecionaIdOrder(order.id)} size='sm' className="bg-brand-primary hover:bg-brand-primary xl:mx-auto">
                <EyeIcon className="w-5 h-5"/>
                Detalhes
             </Button>
             </div>
            </CardContent>
           </Card>
          ))}
        </div>
      )}

      <OrderModal orderId={selecionaIdOrder} token={token!} onClose={ async () => {
       setSelecionaIdOrder(null);
       await fetchOrders();
      }}/>
    </div>
  )
}