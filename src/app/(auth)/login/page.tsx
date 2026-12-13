"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import authStyles from "../register/register.module.css";
import styles from "./login.module.css";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className={authStyles.registerPage}>
            <section className={authStyles.registerLeft} aria-label="Welcome to Vendora">
                <Link href="/" className={authStyles.logo} aria-label="Vendora home">
                    <Image
                        src="/images/logo-light.png"
                        alt="Vendora"
                        width={2000}
                        height={347}
                        priority
                    />
                </Link>

                <div className={authStyles.intro}>
                    <h1>
                        Your next favorite,
                        <span>starts here.</span>
                    </h1>
                    <div className={authStyles.underline} />
                    <p>
                        Welcome back to Vendora.
                        <br />
                        Your favorite brands are waiting.
                    </p>
                </div>
            </section>

            <section className={authStyles.registerRight} aria-labelledby="login-title">
                <div className={`${authStyles.formCard} ${styles.loginCard}`}>
                    <h2 id="login-title">Welcome back</h2>
                    <p className={authStyles.subtitle}>
                        Sign in to continue shopping.
                    </p>

                    <form className={authStyles.form}>
                        <label className={authStyles.inputRow}>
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

                        <label className={authStyles.inputRow}>
                            <Lock size={19} aria-hidden="true" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                aria-label="Password"
                                required
                            />
                            <button
                                className={authStyles.passwordToggle}
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </label>

                        <button className={authStyles.submitButton} type="submit">
                            Sign in <ArrowRight size={19} aria-hidden="true" />
                        </button>
                    </form>

                    <div className={authStyles.divider}>
                        <span>or continue with</span>
                    </div>

                    <button className={authStyles.googleButton} type="button">
                        <Image
                            src="/images/googleLogo.png"
                            alt=""
                            width={20}
                            height={20}
                        />
                        Continue with Google
                    </button>

                    <p className={authStyles.footer}>
                        New to Vendora? <Link href="/register">Create an account</Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
