import Link from "next/link";
export default function Home() {
    return (
        <>
        <h1>This is Home</h1>
        <Link href="/about">About</Link><br/>
        <Link href="/products">Products</Link>
        </>
    );
}
