import * as React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginForm(){
  const { login } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string|null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.message || "Đăng nhập thất bại");
    }
  };

  return (
    <div style={{display:'flex', minHeight:'100vh', alignItems:'center', justifyContent:'center'}}>
      <div className="card" style={{width:360}}>
        <h2>Đăng nhập</h2>
        <form onSubmit={onSubmit}>
          {error ? <div style={{color:'red', marginBottom:8}}>{error}</div> : null}
          <div style={{marginBottom:8}}>
            <label className="small-muted">Email</label>
            <Input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" type="email" required />
          </div>
          <div style={{marginBottom:8}}>
            <label className="small-muted">Mật khẩu</label>
            <Input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Mật khẩu" type="password" required />
          </div>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <input id="remember" type="checkbox" />
              <label htmlFor="remember" className="small-muted">Ghi nhớ</label>
            </div>
            <a className="small-muted" href="#">Quên mật khẩu?</a>
          </div>
          <Button type="submit" className="button">{loading ? "Đang..." : "Đăng nhập"}</Button>
        </form>
      </div>
    </div>
  );
}
