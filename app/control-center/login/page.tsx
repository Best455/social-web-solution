import { redirect } from "next/navigation"; import { getSession } from "@/lib/session"; import { AdminLogin } from "./login-form";
export default async function Login() { const s = await getSession(); if (s?.role === "admin") redirect("/control-center"); return <main className="shell narrow"><small>ADMIN ONLY</small><h1>Control center sign in</h1><AdminLogin/></main>; }
