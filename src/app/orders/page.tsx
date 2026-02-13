'use client';
import { useRouter } from "next/navigation";
export default function OrdersPage() {
    const router = useRouter();
    const handleClick = () => {
        console.log("Order placed!");
        router.push("/");
    };
    
    return (
        <>
        <h1>You can order from here</h1>
        <button type="button" onClick={handleClick}>Place Order</button>
        </>
    );
}