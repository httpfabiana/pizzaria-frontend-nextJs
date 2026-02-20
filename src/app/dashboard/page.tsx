
import ContentOrders from "@/components/dashboard/orders/orders";
import { getToken } from "@/lib/auth";



export default async function Dashboard(){
  const token = await getToken();

  return(
   <div>
   <ContentOrders token={token!}/>
   </div>
  )
}