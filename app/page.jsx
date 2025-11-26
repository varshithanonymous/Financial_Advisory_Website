"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"name": "", "email": "", "age": "", "assets": "", "financial_goals": "", "planning_concerns": ""});
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setDone(true);
        setForm({"name": "", "email": "", "age": "", "assets": "", "financial_goals": "", "planning_concerns": ""});
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div style={{ minHeight: "100vh" }}>
      <nav style={{
        position: "fixed",
        top: 0,
        width: "100%",
        background: "rgba(15, 23, 42, 0.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        padding: "16px 0",
        zIndex: 50
      }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h1 className="gradient-text" style={{ fontSize: 24, fontWeight: 700 }}>Financial Advisory Website</h1>
          <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
            <a href="#features" style={{ color: "white", textDecoration: "none" }}>Features</a>
            <a href="#testimonials" style={{ color: "white", textDecoration: "none" }}>Reviews</a>
            <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{ paddingTop: 80 }}>
        <section style={{
          textAlign: "center",
          padding: "120px 24px",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{ maxWidth: 1024 }}>
            <h1 style={{ fontSize: 64, fontWeight: 700, marginBottom: 24 }}>
              Your Trusted Partner in Financial Success
            </h1>
            <p style={{ fontSize: 24, opacity: 0.9, marginBottom: 40 }}>
              Tailored solutions for retirement planning, investment management, taxes, and estate strategies.
            </p>
            <button style={{
              background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
              color: "white",
              padding: "16px 48px",
              fontSize: 18,
              fontWeight: 700,
              border: "none",
              borderRadius: 12,
              cursor: "pointer"
            }}>
              Schedule Your Free Consultation →
            </button>
          </div>
        </section>

        <section id="features" style={{ padding: "80px 24px", maxWidth: 1280, margin: "0 auto" }}>
          <h2 className="gradient-text" style={{ fontSize: 48, fontWeight: 700, textAlign: "center", marginBottom: 16 }}>
            Features
          </h2>
          <p style={{ fontSize: 20, textAlign: "center", opacity: 0.8, marginBottom: 48 }}>
            Everything you need
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 32
          }}>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Retirement Planning</h3><p style={{opacity:0.8}}>Build a sustainable plan that helps you retire comfortably and achieve your financial goals.</p></div>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Investment Management</h3><p style={{opacity:0.8}}>Grow your wealth through strategic investment insights and personalized portfolio management.</p></div>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Tax Strategies</h3><p style={{opacity:0.8}}>Minimize tax liabilities and maximize savings with expert financial guidance.</p></div>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Estate Planning</h3><p style={{opacity:0.8}}>Protect your legacy and ensure your assets are passed on according to your wishes.</p></div>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Transparent Fee Structure</h3><p style={{opacity:0.8}}>Understand our fees upfront with no surprises, so you can plan with confidence.</p></div>
          <div className="glass-effect" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✓</div><h3 style={{fontSize:20,fontWeight:700,marginBottom:12}}>Educational Resources</h3><p style={{opacity:0.8}}>Access articles, guides, and tools to make informed financial decisions.</p></div>
          </div>
        </section>

        <section id="testimonials" style={{ padding: "80px 24px", maxWidth: 1280, margin: "0 auto" }}>
          <h2 className="gradient-text" style={{ fontSize: 48, fontWeight: 700, textAlign: "center", marginBottom: 16 }}>
            Reviews
          </h2>
          <p style={{ fontSize: 20, textAlign: "center", opacity: 0.8, marginBottom: 48 }}>
            What people say
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 32
          }}>
          <div className="glass-effect" style={{padding:32}}><div style={{fontSize:20,marginBottom:16,color:"#fbbf24"}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>"The team helped me create a retirement plan that I feel truly confident about. Their guidance has been exceptional."</p><div><div style={{fontWeight:700}}>John Anderson</div><div style={{opacity:0.7}}>Retired Engineer</div></div></div>
          <div className="glass-effect" style={{padding:32}}><div style={{fontSize:20,marginBottom:16,color:"#fbbf24"}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>"I now have a clear investment strategy tailored to my goals thanks to their management services."</p><div><div style={{fontWeight:700}}>Sarah Patel</div><div style={{opacity:0.7}}>Small Business Owner</div></div></div>
          <div className="glass-effect" style={{padding:32}}><div style={{fontSize:20,marginBottom:16,color:"#fbbf24"}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>"Their tax strategies saved me thousands last year. Highly recommend for anyone needing financial advice."</p><div><div style={{fontWeight:700}}>Michael Lee</div><div style={{opacity:0.7}}>Teacher</div></div></div>
          </div>
        </section>

        <section id="contact" style={{ padding: "80px 24px", maxWidth: 600, margin: "0 auto" }}>
          <h2 className="gradient-text" style={{ fontSize: 48, fontWeight: 700, textAlign: "center", marginBottom: 16 }}>
            Get In Touch
          </h2>
          <div className="glass-effect" style={{ padding: 48 }}>
            {done ? (
              <div style={{ textAlign: "center" }}>
                <h2 style={{ fontSize: 32, marginBottom: 16 }}>✓ Submitted!</h2>
                <p style={{ opacity: 0.8, marginBottom: 24 }}>Thank you for reaching out.</p>
                <button 
                  onClick={() => setDone(false)}
                  style={{
                    background: "#6366f1",
                    color: "white",
                    padding: "12px 32px",
                    border: "none",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 16
                  }}
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Full Name</label><input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
          <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Email</label><input type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
          <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Age</label><input type="number" name="age" value={form.age} onChange={handleChange} placeholder="30" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
          <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Total Assets</label><input type="number" name="assets" value={form.assets} onChange={handleChange} placeholder="250000" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
          <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Financial Goals</label><textarea name="financial_goals" value={form.financial_goals} onChange={handleChange} placeholder="Describe your financial goals..." rows="5" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
          <div><label style={{display:"block",marginBottom:8,fontWeight:600}}>Planning Concerns</label><textarea name="planning_concerns" value={form.planning_concerns} onChange={handleChange} placeholder="Describe any concerns regarding your financial planning..." rows="5" style={{width:"100%",padding:12,borderRadius:8,border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.05)",color:"white",fontSize:14}} /></div>
                
                {error && (
                  <div style={{ 
                    padding: 16, 
                    background: "#ef4444", 
                    borderRadius: 8, 
                    textAlign: "center",
                    fontWeight: 600
                  }}>
                    Failed to submit. Please try again.
                  </div>
                )}
                
                <button 
                  type="submit" 
                  disabled={loading}
                  style={{
                    background: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
                    color: "white",
                    padding: "16px",
                    fontSize: 18,
                    fontWeight: 700,
                    border: "none",
                    borderRadius: 12,
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        padding: "48px 24px",
        textAlign: "center"
      }}>
        <p style={{ opacity: 0.6 }}>2024 Financial Advisory Website - Built with AI + Supabase</p>
      </footer>
    </div>
  );
}
