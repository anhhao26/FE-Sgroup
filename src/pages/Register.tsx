import * as React from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  return (
    <div style={{display:'flex', minHeight:'100vh', alignItems:'center', justifyContent:'center'}}>
      <div className="card" style={{width: '360px'}}>
        <h2>Đăng ký (Demo)</h2>
        <form onSubmit={(e)=>e.preventDefault()}>
          <div style={{marginBottom:12}}>
            <label className="small-muted">Email</label>
            <Input placeholder="you@example.com" type="email" required />
          </div>
          <div style={{marginBottom:12}}>
            <label className="small-muted">Mật khẩu</label>
            <Input placeholder="Mật khẩu" type="password" required />
          </div>
          <Button type="submit">Đăng ký</Button>
        </form>
      </div>
    </div>
  );
}
