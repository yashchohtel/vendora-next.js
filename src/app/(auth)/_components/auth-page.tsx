"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";

// type alias for props
type AuthPageProps = {
    mode: "login" | "register";
};

export default function AuthPage({ mode }: AuthPageProps) {

    // state for password visibility toggle
    const [showPassword, setShowPassword] = useState(false);

    // determine if the current mode is register or login
    const isRegister = mode === "register";

    // set the title ID based on the mode for accessibility
    const titleId = isRegister ? "register-title" : "login-title";

    return (

        <main className="auth-page">

            <div className="container auth-layout">

                {/* image and description  */}
                <section className="auth-left" aria-label="Welcome to Vendora">

                    <Link href="/" className="auth-logo" aria-label="Vendora home">
                        <Image
                            src="/images/logo-light.png"
                            alt="Vendora"
                            width={2000}
                            height={347}
                            priority
                        />
                    </Link>

                    <div className="auth-intro">
                        <h1>
                            Your next favorite,
                            <span>starts here.</span>
                        </h1>
                        <div className="auth-underline" />
                        <p>
                            {isRegister ? "Join Vendora and discover" : "Welcome back to Vendora."}
                            <br />
                            {isRegister ? "brands worth loving." : "Your favorite brands are waiting."}
                        </p>
                    </div>

                </section>

                {/* auth forms */}
                <section className="auth-right" aria-labelledby={titleId}>

                    <div className="auth-card">

                        <h2 id={titleId}>
                            {isRegister ? "Create your account" : "Welcome back"}
                        </h2>

                        <p className="auth-subtitle">
                            {isRegister ?
                                "Start shopping across your favorite brands."
                                :
                                "Sign in to continue shopping."
                            }

                        </p>

                        <form className="auth-form">

                            {/* full name - register */}
                            {isRegister && (

                                
                                <label className="auth-field">
                                    <UserRound size={19} aria-hidden="true" />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full name"
                                        autoComplete="name"
                                        aria-label="Full name"
                                        required
                                    />
                                </label>

                            )}

                            {/* email - register / login */}
                            <label className="auth-field">

                                <Mail size={19} aria-hidden="true" />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email address"
                                    autoComplete="email"
                                    aria-label="Email address"
                                    required
                                />

                            </label>

                            {/* password - login / register */}
                            <label className="auth-field">

                                <Lock size={19} aria-hidden="true" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Password"
                                    autoComplete={isRegister ? "new-password" : "current-password"}
                                    aria-label="Password"
                                    required
                                />

                                <button
                                    className="auth-password-toggle"
                                    type="button"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>

                            </label>

                            <button className="auth-button" type="submit">

                                {isRegister ? "Create account" : "Sign in"}
                                <ArrowRight size={19} aria-hidden="true" />

                            </button>

                        </form>

                        {/* continue with google button */}
                        <div className="auth-divider">
                            <span>or continue with</span>
                        </div>

                        <button className="auth-google-button" type="button">
                            <Image
                                src="/images/googleLogo.png"
                                alt=""
                                width={20}
                                height={20}
                            />
                            Continue with Google
                        </button>

                        <p className="auth-footer">
                            {isRegister ? "Already have an account?" : "New to Vendora?"}{" "}
                            <Link href={isRegister ? "/login" : "/register"}>
                                {isRegister ? "Sign in" : "Create an account"}
                            </Link>
                        </p>

                    </div>
                </section>
            </div>
        </main>
    );
}

