import { useState } from "react"
import offers from "./offersData"

export default function Dashboard({ user, onLogout }) {
  const [cart, setCart] = useState([])
  const [activeFilter, setActiveFilter] = useState("All")
  const [addedIds, setAddedIds] = useState([])

  const userOffers = offers[user.name] || []
  const categories = ["All", ...new Set(userOffers.map(o => o.category))]
  const filtered = activeFilter === "All" ? userOffers : userOffers.filter(o => o.category === activeFilter)

  function addToCart(offer) {
    setCart(prev => [...prev, offer])
    setAddedIds(prev => [...prev, offer.id])
    setTimeout(() => setAddedIds(prev => prev.filter(i => i !== offer.id)), 1500)
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f7f8fa", fontFamily: "Segoe UI, sans-serif" }}>

      <div style={{
        background: "white", padding: "0 40px",
        borderBottom: "1px solid #eee", display: "flex",
        alignItems: "center", justifyContent: "space-between", height: "60px"
      }}>
        <div style={{ fontWeight: "700", fontSize: "16px", color: "#1a1a1a" }}>
          🛍️ OfferHub
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{
            background: "#fff3e0", padding: "6px 14px",
            borderRadius: "20px", fontSize: "13px", fontWeight: "600", color: "#e65100"
          }}>
            🛒 {cart.length} item{cart.length !== 1 ? "s" : ""}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "50%",
              background: user.color, display: "flex", alignItems: "center",
              justifyContent: "center", fontWeight: "700", fontSize: "12px", color: "#444"
            }}>
              {user.avatar}
            </div>
            <span style={{ fontSize: "14px", color: "#444" }}>{user.name}</span>
          </div>
          <button
            onClick={onLogout}
            style={{
              fontSize: "13px", color: "#888", background: "none",
              border: "1px solid #ddd", padding: "6px 14px",
              borderRadius: "8px", cursor: "pointer"
            }}
          >
            Sign out
          </button>
        </div>
      </div>

      <div style={{ padding: "32px 40px" }}>
        <div style={{ marginBottom: "6px", fontSize: "13px", color: "#888" }}>
          PERSONALISED FOR YOU
        </div>
        <h2 style={{ fontSize: "22px", color: "#1a1a1a", marginBottom: "4px" }}>
          Today's offers, {user.name.split(" ")[0]}
        </h2>
        <p style={{ fontSize: "14px", color: "#888", marginBottom: "24px" }}>
          Curated based on your shopping behaviour · {userOffers.length} offers available
        </p>

        <div style={{ display: "flex", gap: "10px", marginBottom: "28px", flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: "8px 18px", borderRadius: "20px", fontSize: "13px",
                fontWeight: activeFilter === cat ? "600" : "400",
                background: activeFilter === cat ? "#1a1a1a" : "white",
                color: activeFilter === cat ? "white" : "#555",
                border: activeFilter === cat ? "1px solid #1a1a1a" : "1px solid #ddd",
                cursor: "pointer"
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px"
        }}>
          {filtered.map(offer => (
            <div key={offer.id} style={{
              background: "white", borderRadius: "14px",
              border: "1px solid #eee", overflow: "hidden"
            }}>
              <div style={{
                background: offer.color, height: "120px",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "36px"
              }}>
                {offer.category === "Fashion" ? "👗" :
                  offer.category === "Electronics" ? "💻" :
                  offer.category === "Sports" ? "🏃" :
                  offer.category === "Beauty" ? "✨" :
                  offer.category === "Home" ? "🏠" : "🛍️"}
              </div>
              <div style={{ padding: "16px" }}>
                <div style={{
                  display: "inline-block", fontSize: "11px", fontWeight: "600",
                  background: "#e8f5e9", color: "#2e7d32", padding: "3px 10px",
                  borderRadius: "20px", marginBottom: "8px"
                }}>
                  {offer.tag}
                </div>
                <div style={{ fontWeight: "600", fontSize: "15px", color: "#1a1a1a", marginBottom: "4px" }}>
                  {offer.title}
                </div>
                <div style={{ fontSize: "12px", color: "#aaa", marginBottom: "10px" }}>
                  {offer.reason}
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "14px" }}>
                  <span style={{ fontSize: "18px", fontWeight: "700", color: "#1a1a1a" }}>
                    ₹{offer.offerPrice.toLocaleString()}
                  </span>
                  <span style={{ fontSize: "13px", color: "#bbb", textDecoration: "line-through" }}>
                    ₹{offer.originalPrice.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => addToCart(offer)}
                  style={{
                    width: "100%", padding: "10px",
                    background: addedIds.includes(offer.id) ? "#2e7d32" : "#1a1a1a",
                    color: "white", border: "none", borderRadius: "8px",
                    fontSize: "13px", fontWeight: "600", cursor: "pointer",
                    transition: "background 0.3s"
                  }}
                >
                  {addedIds.includes(offer.id) ? "✓ Added to cart" : "Add to cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}