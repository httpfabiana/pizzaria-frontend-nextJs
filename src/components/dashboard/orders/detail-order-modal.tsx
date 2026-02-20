import { apiClient } from "@/lib/api";
import { Order } from "@/lib/types";
import { useEffect, useState } from "react";
import { Dialog,DialogContent,DialogHeader,DialogTitle,DialogFooter } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { formatPrice } from "@/lib/format";
import { finishOrderAction } from "@/actions/order";


interface OrderIdProps {
  orderId: string | null;  
  onClose: () => void;
  token: string;
}

export function OrderModal({ orderId, onClose, token }: OrderIdProps){

   const [order, setOrder] = useState<Order | null>(null)
   const [loading, setLoading] = useState(false)

   const fetchOrder = async () => {
     if(!orderId){
      setOrder(null);
      return;
     };

     try{
      setLoading(true)

      const response = await apiClient<Order>(`/order/detail?order_id=${orderId}`, {
        method: "GET",
        token: token
      })

      setOrder(response);
      setLoading(false)

     }catch(error){
      setLoading(false);
     }
   }

    useEffect(() => {
     async function loadOrder() {
       await fetchOrder()  
     }
      loadOrder()
    }, [orderId])

    const calculateTotal = () => {
      if(!order?.items)  return 0;
      return order.items.reduce(( total, item) => {
      return total + item.product.price * item.amount;
      }, 0);
    }

   return(
    <Dialog open={orderId !== null} onOpenChange={() => onClose()}>
     <DialogContent className="p-6 bg-app-card text-white max-w-2xl">
      <DialogHeader>
       <DialogTitle className="text-2xl font-bold">Detalhe do pedido</DialogTitle> 
      </DialogHeader>

      {loading ? (
       <div className="flex items-center justify-center py-8">
         <p className="text-gray-500">Carregando...</p>
       </div> 
      ) : order ? (
        <div className="space-y-6">
         <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-400 mb-1">Nome da categoria</p>
            <p className="text-lg font-semibold">Mesa {order.table}</p>
          </div>

          <div>
           <p className="text-sm text-gray-400 mb-1">Cliente</p> 
           <p className="text-lg font-semibold">{order.name || "sem nome"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-1">Status</p>
            <span className="inline-block px-3 py-1 bg-orange-500/20 text-orange-500 rounded-full text-sm font-medium">
              Em produção
            </span>
          </div>
         </div>

         <div>
          <h3 className="text-lg font-semibold mb-3">Itens do pedido</h3>
          <div className="space-y-3">
           {order.items && order.items.length > 0 ? (
             order.items.map(( item ) => {
               const subtotal = item.product.price * item.amount;
               return (
                <div key={item.id} className="bg-app-background rounded-lg p-4 border border-app-border">
                 <div className="flex justify-between items-start">
                  <div className="flex-1">
                   <h4 className="font-semibold text-base mb-1">
                     {item.product.name}
                   </h4>
                   <p className="text-sm text-gray-500">
                     {item.product.description}
                   </p>
                   <p className="text-sm text-gray-500 mt-2">
                    {formatPrice(item.product.price)} x {item.amount}
                   </p>
                  </div>

                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-400 mb-1">
                      Quantidade: {item.amount}
                    </p>
                    <p className="font-semibold text-lg">
                     Subtotal: {formatPrice(subtotal)}
                    </p>
                  </div>
                 </div>
                </div>
               )
             })
           ) : (
             <p className="text-gray-400 text-center py-4">
               Nenhum item no pedido
             </p>
           )}
          </div>  
         </div>

          <div className="border-t border-app-border pt-4">
           <div className="flex justify-between items-center">
            <span className="text-xl font-bold">Total</span>
            <span className="text-2xl font-bold text-brand-primary">
              {formatPrice(calculateTotal())}
            </span>
           </div> 
          </div>
        </div>
      ): null}

     <Button
      className="w-full bg-green-600 hover:bg-green-700"
      onClick={async () => {
        if(!order)  return;

        const result = await finishOrderAction(order.id)

        if(result.success) {
          onClose()
        } else {
          alert(result.error)
        }
      }}
     >
       Finalizar pedido
     </Button>

      <DialogFooter>
       <Button 
        className="flex-1 bg-brand-primary hover:bg-brand-primary text-white font-semibold"
        variant='outline'
        onClick={() => onClose()}
       >
        Fechar
       </Button>
      </DialogFooter>
     </DialogContent>
    </Dialog>
   ) 
}