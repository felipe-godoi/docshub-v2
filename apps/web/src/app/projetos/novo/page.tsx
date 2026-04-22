import { redirect } from "next/navigation";

export default function NewProjectPage() {
  redirect("/projetos?new=1");
}
