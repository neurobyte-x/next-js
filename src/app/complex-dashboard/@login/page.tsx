import { Card } from "@/app/components/card";
import Link from "next/link";

export default function login(){
    return (
        <Card>
            Please Login to Continue
            <Link href="/">Go to Dashboard</Link>
        </Card>
    )
}