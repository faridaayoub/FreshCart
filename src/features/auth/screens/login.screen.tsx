import LoginHero from "../components/login/loginhero";
import LoginForm from "../components/login/loginform";

export default function LoginScreen() {
  return (
    <section className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div>
          <LoginHero />
        </div>
        <div>
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
