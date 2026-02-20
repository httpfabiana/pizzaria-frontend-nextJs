"use Client"
import { Dialog, DialogContent,DialogHeader,DialogTitle,DialogTrigger } from "../../ui/dialog"
import { Button } from "../../ui/button"
import { Input } from "../../ui/input"
import { Label } from "../../ui/label"
import { Plus } from "lucide-react"
import { Product } from "@/lib/types"
import { createOrderAction, addItemAction} from "@/actions/order";
import { useEffect, useState } from "react"
import { apiClient } from "@/lib/api"
import { useRouter } from "next/navigation"

interface Props {
  onCreated: () => Promise<void>
  token: string;
}

export function CreateOrderModal({ onCreated, token}: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false)
  const [table, setTable] = useState("")
  const [name, setName] = useState("")
  const [orderId, setOrderId] = useState<string | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState("")
  const [amount, setAmount] = useState("1")
  const [amounts, setAmounts] = useState<Record<string, number>>({})


  useEffect(() => {
   async function carregarProducts() {
    const dados = await apiClient<Product[]>("/products", {
     method: "GET",
     token: token  
    })
    setProducts(dados)
   }
    if(open) carregarProducts()

  }, [open])

    async function handleCreateOrder() {
      const result = await createOrderAction(Number(table), name)

      if(!result.success){
       alert(result.error)
       return;
      }
      setOrderId(result.order.id)
    }

  
    async function handleAddItem(productId: string) {
     if(!orderId) return;

     const amount = amounts[productId] || 0;
     if(amount <= 0) return;

     await addItemAction(orderId, productId, amount)

     setAmounts(prev => ({ ...prev, [productId]: 0}))

     const result = await addItemAction(
      orderId,
      selectedProduct,
      Number(amount)
     )

     if(!result.success){
       alert(result.error)
      return;
     }

     alert("Item adicionado")
    }

    function increase(id: string) {
     setAmounts(prev => ({
      ...prev,
      [id]: (prev[id] || 0) +1
     }))
    }

     function decrease(id: string){
      setAmounts(prev => ({
       ...prev,
       [id]: Math.max((prev[id] || 0) - 1, 0)
      }))
     }

  
    async function handleFinish() {
     await onCreated()
     setOpen(false)
     router.refresh()

  
     setOrderId(null)
     setName("")
     setTable("")
    }


  return (
   <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
    <Button className="bg-brand-primary text-white hover:bg-brand-primary">
     <Plus className="h-5 w-5 text-white"/>
      Novo pedido
    </Button>
    </DialogTrigger>

    <DialogContent className="bg-app-card text-white">
     <DialogHeader>
      <DialogTitle>Criar novo pedidos</DialogTitle>
     </DialogHeader>

     {!orderId && (
     <div className="space-y-3">
      <Label>Nome do cliente</Label>
      <Input
       placeholder="Digite o nome do cliente.."
       value={name}
       onChange={ e => setName(e.target.value)}
      />

      <Label>Numero da mesa</Label>
      <Input
       placeholder="Digite o numero da mesa.."
       value={table}
       onChange={ e => setTable(e.target.value)}
      />

      <Button className="w-full bg-brand-primary" onClick={handleCreateOrder}>
        Criar pedido
      </Button>
     </div>
     )}

     {orderId && (
      <div className="space-y-4">
        <Label>Adicinar produtos </Label>

        <div className="space-y-2 max-h-60 overflow-y-auto">
          {products.map(product => (
           <div key={product.id} className="flex items-center justify-between border border-app-border p-2 rounded">
            <span className="text-sm">{product.name}</span>

            <div className="flex gap-2 items-center">
              <Button size='sm' onClick={() => decrease(product.id)}> - </Button>

              <span>{amounts[product.id] || 0}</span>

              <Button size='sm' onClick={() => increase(product.id)}> + </Button>

              <Button size='sm' onClick={() => handleAddItem(product.id)}>
                Adicionar
              </Button>
            </div>
           </div>
          ))} 
        </div>

        <Button variant='secondary' className="w-full" onClick={handleFinish}>
         Finalizar pedido   
        </Button>
      </div>
     )}
    </DialogContent>
   </Dialog>
  )
}
