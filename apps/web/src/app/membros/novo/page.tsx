import { redirect } from "next/navigation";

export default function NewMemberPage() {
  redirect("/membros?new=1");
}
