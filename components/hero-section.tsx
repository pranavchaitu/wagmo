"use client"
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function() {
    return (
        <div className="h-screen w-full flex flex-col gap-2 justify-center items-center">
            <p>talk to some friends, maybe?</p>
            <div className="flex justify-center gap-2 items-center">
                <Button>
                    <Link href="/auth/sign-up">Yes</Link>
                </Button>
                <Button onClick={() => alert("just click yes nga!")}>No</Button>          
            </div>
        </div>
    )
}