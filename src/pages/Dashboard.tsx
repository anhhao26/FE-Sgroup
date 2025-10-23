import * as React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, logout, token } = useAuth();
  return (
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h1>Dashboard</h1>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <div className="small-muted">Đăng nhập: {user?.email}</div>
          <Button onClick={()=>logout()} className="button">Đăng xuất</Button>
        </div>
      </div>
      <div className="card">
        <h3>Session info</h3>
        <pre>{JSON.stringify({ token, user }, null, 2)}</pre>
      </div>
    </div>
  );
}
