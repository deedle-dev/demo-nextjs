import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { LoginForm } from "@/components/LoginForm";

export default function Login() {
  async function logIn(formData: FormData) {
    "use server";
    const next = formData.get("next") as string;
    await signIn("credentials", { email: formData.get("email"), password: formData.get("password"), redirect: false });
    redirect(next);
  }
  return (
    <>
      <form action={logIn}>
        <input name="email" />
        <input name="password" type="password" />
        <button>Log in</button>
      </form>
      <LoginForm />
    </>
  );
}
