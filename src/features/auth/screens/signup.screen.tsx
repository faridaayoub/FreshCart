import SignUpForm from "../components/signup/signupform";
import SignUpHero from "../components/signup/signuphero";

export default function SignUpScreen() {
    return (<>
    <div className="container lg:grid lg:grid-cols-2 gap-10 py-10">
                {/* hero section */}
                <div>
                    <SignUpHero />
                </div>
                {/* form section */}
                <div>
                    <SignUpForm />
                </div>
            </div>
    </>
    );
}