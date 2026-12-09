import { useState, type FormEvent } from "react";
import { forgotPassword } from "../api/services";

export const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchLink = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            const data = await forgotPassword(email);
            setMessage(data.message);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Er ging iets mis.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={fetchLink}>
            <label htmlFor="email">E-mailadres</label>
            <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
            />

            <button type="submit" disabled={loading}>
                {loading ? "Versturen..." : "Resetlink aanvragen"}
            </button>

            {message && <p>{message}</p>}
            {error && <p role="alert">{error}</p>}
        </form>
    );
};