import { redirect } from "next/navigation";

export default function Home() {//por defecto la pantala muestra esto y toca redireccionar al dashboard
  redirect("dashboard/home");
}
