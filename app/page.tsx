"use client"

import Topbar from "@/components/topbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function() {
  return <div className="h-screen w-full flex justify-center items-center">
      <Topbar />
      <div>
        <p>talk to some friends, maybe?</p>
        <div className="flex justify-center gap-2 items-center">
          <Button onClick={() => redirect("/dashboard")}>
            <Link href="/auth/sign-up">Yes</Link>
          </Button>
          <Button onClick={() => alert("come on, click yes!")}>No</Button>          
        </div>
      </div>
  </div>
}