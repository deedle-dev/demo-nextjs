"use client";

export function LoginForm() {
  async function getToken() {
    const reply = await fetch("/api/token", { method: "POST" });
    const { token } = await reply.json();
    localStorage.setItem("token", token);
  }
  return <button onClick={getToken}>Get an API token</button>;
}
