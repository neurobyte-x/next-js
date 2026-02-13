import { Card } from "@/app/components/card";
import Link from "next/link";

export default function NotificationsLayout(){
    return (
        <Card>
            <div>Notification Layout</div>
            <div>
                <Link href="/complex-dashboard/archived">Archived</Link>
            </div>
        </Card>

    );
}