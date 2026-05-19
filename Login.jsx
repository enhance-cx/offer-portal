export default function Login({ onLogin }) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI, sans-serif"
      }}>
        <div style={{
          background: "white",
          padding: "40px",
          borderRadius: "12px",
          width: "360px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.08)"
        }}>
          <div style={{ marginBottom: "8px", fontSize: "13px", color: "#888" }}>
            RETAIL CX PORTAL
          </div>
          <h2 style={{ marginBottom: "6px", fontSize: "22px", color: "#1a1a1a" }}>
            Welcome back
          </h2>
          <p style={{ fontSize: "14px", color: "#888", marginBottom: "28px" }}>
            Sign in to see your personalised offers
          </p>
  
          <p style={{ fontSize: "13px", color: "#555", marginBottom: "12px" }}>
            Select a customer profile to demo:
          </p>
  
          {[
            { name: "Priya S.", type: "Fashion lover", avatar: "PS", color: "#e8f4ff" },
            { name: "James R.", type: "Electronics enthusiast", avatar: "JR", color: "#fff4e8" },
            { name: "Ananya K.", type: "Home & lifestyle", avatar: "AK", color: "#f0f8ee" },
          ].map((user) => (
            <div
              key={user.name}
              onClick={() => onLogin(user)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "12px 16px",
                borderRadius: "10px",
                border: "1px solid #eee",
                marginBottom: "10px",
                cursor: "pointer",
                transition: "border 0.2s",
                background: "white"
              }}
              onMouseEnter={e => e.currentTarget.style.border = "1px solid #4f8ef7"}
              onMouseLeave={e => e.currentTarget.style.border = "1px solid #eee"}
            >
              <div style={{
                width: "40px", height: "40px", borderRadius: "50%",
                background: user.color, display: "flex", alignItems: "center",
                justifyContent: "center", fontWeight: "600", fontSize: "13px", color: "#444"
              }}>
                {user.avatar}
              </div>
              <div>
                <div style={{ fontWeight: "600", fontSize: "14px", color: "#1a1a1a" }}>
                  {user.name}
                </div>
                <div style={{ fontSize: "12px", color: "#888" }}>{user.type}</div>
              </div>
              <div style={{ marginLeft: "auto", color: "#bbb", fontSize: "18px" }}>›</div>
            </div>
          ))}
        </div>
      </div>
    )
  }