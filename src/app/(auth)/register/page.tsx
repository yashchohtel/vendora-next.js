"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
import styles from "./register.module.css";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <main className={styles.registerPage}>
            <section className={styles.registerLeft} aria-label="Welcome to Vendora">
                <Link href="/" className={styles.logo} aria-label="Vendora home">
                    <Image
                        src="/images/logo-light.png"
                        alt="Vendora"
                        width={2000}
                        height={347}
                        priority
                    />
                </Link>

                <div className={styles.intro}>
                    <h1>
                        Your next favorite,
                        <span>starts here.</span>
                    </h1>
                    <div className={styles.underline} />
                    <p>
                        Join Vendora and discover
                        <br />
                        brands worth loving.
                    </p>
                </div>
            </section>

            <section className={styles.registerRight} aria-labelledby="register-title">
                <div className={styles.formCard}>
                    <h2 id="register-title">Create your account</h2>
                    <p className={styles.subtitle}>
                        Start shopping across your favorite brands.
                    </p>

                    <form className={styles.form}>
                        <label className={styles.inputRow}>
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

                        <label className={styles.inputRow}>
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

                        <label className={styles.inputRow}>
                            <Lock size={19} aria-hidden="true" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                autoComplete="new-password"
                                aria-label="Password"
                                required
                            />
                            <button
                                className={styles.passwordToggle}
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </label>

                        <button className={styles.submitButton} type="submit">
                            Create account <ArrowRight size={19} aria-hidden="true" />
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span>or continue with</span>
                    </div>

                    <button className={styles.googleButton} type="button">
                        <Image
                            src="/images/googleLogo.png"
                            alt=""
                            width={20}
                            height={20}
                        />
                        Continue with Google
                    </button>

                    <p className={styles.footer}>
                        Already have an account? <Link href="/login">Sign in</Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
