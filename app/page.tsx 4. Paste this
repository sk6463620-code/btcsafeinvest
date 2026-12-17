"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [amount, setAmount] = useState("");
  const [holdings, setHoldings] = useState<any[]>([]);
  const [btcPrice, setBtcPrice] = useState(0);
  const [usdInr, setUsdInr] = useState(0);
  const [message, setMessage] = useState("");

  async function loadPrices() {
    try {
      const response = await fetch("/api/prices");
      const data = await response.json();
      setBtcPrice(data.btc);
      setUsdInr(data.inr);
    } catch {
      setMessage("Unable to load prices.");
    }
  }

  async function loadHoldings() {
    const { data } = await supabase
      .from("btc_holdings")
      .select("*")
      .order("created_at", { ascending: false });

    setHoldings(data || []);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    );

    loadPrices();
    const timer = setInterval(loadPrices, 60000);

    return () => {
      listener.subscription.unsubscribe();
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (user) loadHoldings();
  }, [user]);

  async function login(signup = false) {
    setMessage("");
    const result = signup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) setMessage(result.error.message);
    else if (signup) setMessage("Check your email to confirm registration.");
  }

  async function addBitcoin() {
    const value = Number(amount);
    if (!value || value <= 0) {
      setMessage("Enter a valid BTC amount.");
      return;
    }

    const { error } = await supabase
      .from("btc_holdings")
      .insert({ user_id: user.id, btc_amount: value });

    if (error) setMessage(error.message);
    else {
      setAmount("");
      setMessage("Bitcoin added successfully!");
      loadHoldings();
    }
  }

  async function removeBitcoin(id: string) {
    await supabase.from("btc_holdings").delete().eq("id", id);
    loadHoldings();
  }

  const total = holdings.reduce(
    (sum, item) => sum + Number(item.btc_amount),
    0
  );

  if (!user) {
    return (
      <main className="container">
        <h1>₿ Bitfolio</h1>
        <p className="muted">Your personal Bitcoin portfolio tracker</p>
        <div className="card">
          <h2>Welcome to Bitfolio</h2>
          <input placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)} />
          <button onClick={() => login()}>Login</button>{" "}
          <button onClick={() => login(true)}>Create Account</button>
          <p>{message}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>₿ Bitfolio</h1>
      <p className="muted">Your Bitcoin portfolio</p>

      <div className="card">
        <p className="muted">Total Bitcoin Holdings</p>
        <h1>{total.toFixed(8)} BTC</h1>
        <p className="green">
          ${(total * btcPrice).toLocaleString("en-US", {
            maximumFractionDigits: 2
          })} USDT
        </p>
        <p className="green">
          ₹{(total * btcPrice * usdInr).toLocaleString("en-IN", {
            maximumFractionDigits: 2
          })} INR
        </p>
      </div>

      <div className="card">
        <h2>Add Bitcoin</h2>
        <input type="number" placeholder="Example: 0.034"
          value={amount} onChange={e => setAmount(e.target.value)} />
        <button onClick={addBitcoin}>Add BTC</button>
        <p>{message}</p>
      </div>

      <div className="card">
        <h2>Market Price</h2>
        <p>BTC: ${btcPrice.toLocaleString("en-US")} USDT</p>
        <p>USD/INR: ₹{usdInr}</p>
      </div>

      <div className="card">
        <h2>Your Entries</h2>
        {holdings.map(item => (
          <p key={item.id}>
            {item.btc_amount} BTC{" "}
            <button onClick={() => removeBitcoin(item.id)}>Delete</button>
          </p>
        ))}
      </div>

      <button onClick={() => supabase.auth.signOut()}>
        Logout
      </button>
    </main>
  );
}
