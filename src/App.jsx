import React, { useState, useEffect } from "react";

const STYLES = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans Thai", Roboto, sans-serif;
  }

  body {
    background: #eef1f5;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-height: 100vh;
  }

  .app-shell {
    width: 100%;
    max-width: 430px;
    min-height: 100vh;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    position: relative;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12);
    overflow-x: hidden;
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px 10px;
    background: #fff;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-badge {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1b5e20, #2e7d32);
    border: 2px solid #f5c542;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 6px rgba(27, 94, 32, 0.25);
  }

  .brand-title {
    font-size: 17px;
    font-weight: 800;
    color: #111827;
    line-height: 1.15;
  }

  .brand-sub {
    font-size: 11px;
    color: #6b7280;
    margin-top: 2px;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .icon-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 6px;
    border-radius: 50%;
    color: #374151;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .icon-btn:hover {
    background: #f3f4f6;
  }

  .notif-dot {
    position: absolute;
    top: 5px;
    right: 6px;
    width: 7px;
    height: 7px;
    background: #ef4444;
    border-radius: 50%;
    border: 1.5px solid #fff;
  }

  /* Search Bar */
  .search-wrap {
    padding: 0 16px 10px;
    background: #fff;
  }

  .search-box {
    display: flex;
    align-items: center;
    background: #f3f4f6;
    border-radius: 999px;
    padding: 9px 14px;
    gap: 8px;
  }

  .search-input {
    border: none;
    background: transparent;
    outline: none;
    flex: 1;
    font-size: 13px;
    color: #111827;
  }

  .search-input::placeholder {
    color: #9ca3af;
  }

  /* Filter Chips */
  .chips-row {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 2px 16px 10px;
    background: #fff;
    scrollbar-width: none;
    border-bottom: 1px solid #f1f5f9;
  }

  .chips-row::-webkit-scrollbar {
    display: none;
  }

  .chip {
    white-space: nowrap;
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    border: 1.5px solid transparent;
    background: #fff;
    transition: all 0.2s;
  }

  .chip-all {
    border-color: #1e3a8a;
    color: #1e3a8a;
  }
  .chip-all.active {
    background: #1e3a8a;
    color: #fff;
  }

  .chip-green {
    border-color: #16a34a;
    color: #15803d;
  }
  .chip-green.active {
    background: #16a34a;
    color: #fff;
  }

  .chip-blue {
    border-color: #2563eb;
    color: #1d4ed8;
  }
  .chip-blue.active {
    background: #2563eb;
    color: #fff;
  }

  .chip-orange {
    border-color: #ea580c;
    color: #c2410c;
  }
  .chip-orange.active {
    background: #ea580c;
    color: #fff;
  }

  /* Map Container */
  .map-section {
    position: relative;
    flex: 1;
    min-height: 360px;
    background: #f2f4f7;
    overflow: hidden;
  }

  .map-svg {
    width: 100%;
    height: 100%;
    display: block;
    min-height: 360px;
  }

  .floating-left-btn {
    position: absolute;
    left: 12px;
    bottom: 14px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 999px;
    padding: 7px 12px;
    font-size: 12px;
    font-weight: 600;
    color: #1f2937;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
    cursor: pointer;
  }

  .floating-right-wrap {
    position: absolute;
    right: 12px;
    bottom: 14px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
  }

  .gps-circle-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #fff;
    border: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
    cursor: pointer;
    color: #1f2937;
  }

  .nav-pill-btn {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 999px;
    padding: 7px 13px;
    font-size: 12px;
    font-weight: 600;
    color: #1f2937;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
    cursor: pointer;
  }

  /* Bottom Sheet */
  .sheet {
    background: #fff;
    border-radius: 20px 20px 0 0;
    padding: 14px 16px 12px;
    margin-top: -10px;
    position: relative;
    z-index: 5;
    box-shadow: 0 -4px 18px rgba(0, 0, 0, 0.08);
  }

  .stop-header {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
    font-weight: 800;
    color: #111827;
  }

  .stop-distance {
    font-size: 12px;
    color: #6b7280;
    margin: 2px 0 12px 22px;
  }

  .tram-card {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    padding: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  }

  .tram-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 10px;
  }

  .tram-info-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .tram-icon-box {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: #ecfdf5;
    color: #15803d;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #bbf7d0;
  }

  .tram-title {
    font-size: 14px;
    font-weight: 700;
    color: #111827;
  }

  .tram-eta {
    font-size: 12px;
    color: #4b5563;
    margin-top: 2px;
  }

  .seat-badge {
    background: #dcfce7;
    color: #15803d;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .call-btn {
    width: 100%;
    border: none;
    border-radius: 12px;
    padding: 11px 14px;
    font-size: 13.5px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(90deg, #1d4ed8 0%, #0284c7 45%, #16a34a 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    box-shadow: 0 3px 10px rgba(2, 132, 199, 0.25);
    transition: transform 0.1s, opacity 0.2s;
  }

  .call-btn:active {
    transform: scale(0.98);
  }

  .call-btn.called {
    background: linear-gradient(90deg, #15803d, #16a34a);
  }

  .next-trams {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding-left: 4px;
  }

  .next-tram-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #374151;
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* Secondary Tab Content */
  .tab-content {
    flex: 1;
    padding: 16px;
    background: #f8fafc;
    overflow-y: auto;
  }

  .section-title {
    font-size: 16px;
    font-weight: 800;
    color: #111827;
    margin-bottom: 12px;
  }

  .list-card {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    padding: 12px 14px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* Bottom Nav */
  .bottom-nav {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid #e5e7eb;
    background: #fff;
    padding: 8px 4px 10px;
    position: sticky;
    bottom: 0;
    z-index: 10;
  }

  .nav-item {
    border: none;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    font-weight: 600;
    color: #6b7280;
    cursor: pointer;
    padding: 2px 0;
  }

  .nav-item.active {
    color: #2563eb;
  }
`;

const STOPS = [
  { id: "P11", name: "อาคารปฏิบัติการฝั่งตะวันออก", dist: "20 ม.", x: 248, y: 175, badgeColor: "#1e3a8a" },
  { id: "P6", name: "โรงเรียนสาธิตฯ", dist: "180 ม.", x: 145, y: 235, badgeColor: "#2563eb" },
  { id: "P3", name: "ตึกอธิการบดี", dist: "320 ม.", x: 185, y: 318, badgeColor: "#7e22ce" },
  { id: "P1", name: "ประตูหน้า (ถนนมาลัยแมน)", dist: "450 ม.", x: 95, y: 345, badgeColor: "#15803d" },
  { id: "P8", name: "คณะวิทยาศาสตร์และเทคโนโลยี", dist: "210 ม.", x: 200, y: 105, badgeColor: "#16a34a" },
  { id: "P14", name: "หอพักนักศึกษา", dist: "510 ม.", x: 280, y: 255, badgeColor: "#ea580c" },
];

const SCHEDULES = [
  { period: "ช่วงเช้า (เร่งด่วน)", time: "07:30 - 09:00 น.", freq: "ทุก 5 นาที" },
  { period: "ช่วงสาย - บ่าย", time: "09:01 - 15:30 น.", freq: "ทุก 10 นาที" },
  { period: "ช่วงเย็น (เลิกเรียน)", time: "15:31 - 18:30 น.", freq: "ทุก 5 นาที" },
  { period: "รอบค่ำ", time: "18:31 - 20:00 น.", freq: "ทุก 15 นาที" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("map");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedStop, setSelectedStop] = useState(STOPS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCalled, setIsCalled] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const showGreen = selectedFilter === "all" || selectedFilter === "green";
  const showBlue = selectedFilter === "all" || selectedFilter === "blue";
  const showOrange = selectedFilter === "all" || selectedFilter === "orange";

  const tramOffset = Math.sin(tick * 0.25) * 6;

  const filteredStops = STOPS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <style>{STYLES}</style>
      <div className="app-shell">
        {/* Header */}
        <header className="header">
          <div className="brand">
            <div className="logo-badge">NPRU</div>
            <div>
              <div className="brand-title">NPRU Smart Tram</div>
              <div className="brand-sub">Nakhon Pathom Rajabhat University</div>
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-btn" onClick={() => setActiveTab("profile")} aria-label="โปรไฟล์">
              <svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 19c1.5-3.5 4.2-5 7-5s5.5 1.5 7 5" strokeLinecap="round" />
              </svg>
            </button>
            <button className="icon-btn" aria-label="แจ้งเตือน">
              <svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path d="M18 16v-5a6 6 0 10-12 0v5l-2 2h16l-2-2z" strokeLinejoin="round" />
                <path d="M10 20a2 2 0 004 0" strokeLinecap="round" />
              </svg>
              <span className="notif-dot" />
            </button>
          </div>
        </header>

        {/* Search & Chips (shown on map & stops) */}
        {(activeTab === "map" || activeTab === "stops") && (
          <>
            <div className="search-wrap">
              <div className="search-box">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#6b7280" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาอาคาร จุดจอด หรือปลายทาง..."
                />
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#6b7280" strokeWidth="2">
                  <rect x="9" y="3" width="6" height="10" rx="3" />
                  <path d="M5 11a7 7 0 0014 0M12 18v3" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {activeTab === "map" && (
              <div className="chips-row">
                <button
                  className={`chip chip-all ${selectedFilter === "all" ? "active" : ""}`}
                  onClick={() => setSelectedFilter("all")}
                >
                  ทั้งหมด (4)
                </button>
                <button
                  className={`chip chip-green ${selectedFilter === "green" ? "active" : ""}`}
                  onClick={() => setSelectedFilter("green")}
                >
                  สายสีเขียว - อาคารวิทย์
                </button>
                <button
                  className={`chip chip-blue ${selectedFilter === "blue" ? "active" : ""}`}
                  onClick={() => setSelectedFilter("blue")}
                >
                  สายสีน้ำเงิน - หอพัก
                </button>
                <button
                  className={`chip chip-orange ${selectedFilter === "orange" ? "active" : ""}`}
                  onClick={() => setSelectedFilter("orange")}
                >
                  สายสีส้ม - ฝั่งตะวันออก
                </button>
              </div>
            )}
          </>
        )}

        {/* TAB: MAP */}
        {activeTab === "map" && (
          <>
            <section className="map-section">
              <svg viewBox="0 0 380 410" className="map-svg" preserveAspectRatio="xMidYMid slice">
                {/* Base Map Background */}
                <rect width="380" height="410" fill="#eef1f4" />

                {/* White street grid */}
                <path d="M0 70 H380 M0 165 H380 M0 275 H380 M0 355 H380" stroke="#ffffff" strokeWidth="10" />
                <path d="M65 0 V410 M160 0 V410 M265 0 V410 M340 0 V410" stroke="#ffffff" strokeWidth="9" />

                {/* Green campus zones */}
                <rect x="75" y="135" width="75" height="60" rx="8" fill="#d9eed6" />
                <rect x="200" y="290" width="90" height="70" rx="10" fill="#d9eed6" />
                <rect x="295" y="45" width="60" height="55" rx="8" fill="#d9eed6" />
                <rect x="20" y="12" width="40" height="50" rx="6" fill="#d9eed6" />

                {/* Pond / Blue water */}
                <path d="M128 285 Q148 272 162 292 T138 320 Z" fill="#9bc9f7" opacity="0.85" />

                {/* Route Blue */}
                {showBlue && (
                  <path
                    d="M210 105 C215 155 180 185 170 205 C140 215 100 180 85 205 C70 230 95 255 82 285 C70 315 120 345 165 340 C205 335 235 290 225 250 C215 215 235 180 250 160"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                )}

                {/* Route Green */}
                {showGreen && (
                  <path
                    d="M212 105 C225 130 238 155 245 175 C258 195 215 225 188 215"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                )}

                {/* Route Orange */}
                {showOrange && (
                  <path
                    d="M252 175 C268 188 290 215 278 245 C266 275 245 295 215 305"
                    fill="none"
                    stroke="#e15b4b"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                )}

                {/* Route Purple inner loop */}
                {showBlue && (
                  <path
                    d="M170 235 Q205 220 222 250 Q210 295 168 310 Q145 270 170 235"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                )}

                {/* Current User Location Dot */}
                <circle cx="195" cy="212" r="10" fill="#3b82f6" opacity="0.22" />
                <circle cx="195" cy="212" r="5" fill="#2563eb" stroke="#fff" strokeWidth="2" />
                <rect x="155" y="220" width="80" height="16" rx="4" fill="#fff" opacity="0.92" />
                <text x="195" y="231" textAnchor="middle" fontSize="9" fontWeight="600" fill="#374151">
                  ตำแหน่งปัจจุบัน
                </text>

                {/* Stop P11 */}
                <g style={{ cursor: "pointer" }} onClick={() => setSelectedStop(STOPS[0])}>
                  <circle cx="248" cy="168" r="6" fill="#fff" stroke="#1e3a8a" strokeWidth="2.5" />
                  <rect x="259" y="155" width="32" height="18" rx="4" fill="#1e3a8a" />
                  <text x="275" y="167" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
                    P11
                  </text>
                  <rect x="218" y="176" width="112" height="17" rx="4" fill="#fff" opacity="0.95" />
                  <text x="274" y="188" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#111827">
                    อาคารปฏิบัติการฝั่งตะวันออก
                  </text>
                </g>

                {/* Stop P6 */}
                <g style={{ cursor: "pointer" }} onClick={() => setSelectedStop(STOPS[1])}>
                  <circle cx="96" cy="236" r="5.5" fill="#fff" stroke="#2563eb" strokeWidth="2.5" />
                  <rect x="115" y="225" width="28" height="17" rx="4" fill="#2563eb" />
                  <text x="129" y="237" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
                    P6
                  </text>
                  <rect x="98" y="245" width="62" height="15" rx="4" fill="#fff" opacity="0.95" />
                  <text x="129" y="256" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1f2937">
                    โรงเรียนสาธิตฯ
                  </text>
                </g>

                {/* Stop P3 */}
                <g style={{ cursor: "pointer" }} onClick={() => setSelectedStop(STOPS[2])}>
                  <rect x="155" y="302" width="28" height="17" rx="4" fill="#7e22ce" />
                  <text x="169" y="314" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
                    P3
                  </text>
                  <rect x="140" y="321" width="58" height="15" rx="4" fill="#fff" opacity="0.95" />
                  <text x="169" y="332" textAnchor="middle" fontSize="9" fontWeight="600" fill="#1f2937">
                    ตึกอธิการบดี
                  </text>
                </g>

                {/* Tram T1 (Green) */}
                {showGreen && (
                  <g transform={`translate(0, ${tramOffset * 0.4})`}>
                    <circle cx="204" cy="108" r="12" fill="#16a34a" stroke="#fff" strokeWidth="2.5" />
                    <text x="204" y="112" textAnchor="middle" fontSize="11" fill="#fff">
                      🚌
                    </text>
                    <rect x="168" y="122" width="72" height="18" rx="5" fill="#fff" stroke="#d1fae5" strokeWidth="1" />
                    <text x="204" y="134" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803d">
                      T1 - อีก 2 นาที
                    </text>
                  </g>
                )}

                {/* Tram T2 (Blue) */}
                {showBlue && (
                  <g transform={`translate(${tramOffset * 0.5}, 0)`}>
                    <circle cx="178" cy="162" r="12" fill="#2563eb" stroke="#fff" strokeWidth="2.5" />
                    <text x="178" y="166" textAnchor="middle" fontSize="11" fill="#fff">
                      🚌
                    </text>
                    <rect x="142" y="177" width="72" height="18" rx="5" fill="#fff" stroke="#dbeafe" strokeWidth="1" />
                    <text x="178" y="189" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4ed8">
                      T2 - อีก 5 นาที
                    </text>
                  </g>
                )}

                {/* Tram T3 (Orange) */}
                {showOrange && (
                  <g transform={`translate(0, ${-tramOffset * 0.45})`}>
                    <circle cx="277" cy="245" r="12" fill="#ea580c" stroke="#fff" strokeWidth="2.5" />
                    <text x="277" y="249" textAnchor="middle" fontSize="11" fill="#fff">
                      🚌
                    </text>
                    <rect x="242" y="260" width="70" height="18" rx="5" fill="#fff" stroke="#ffedd5" strokeWidth="1" />
                    <text x="277" y="272" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c2410c">
                      T3 - กำลังมา
                    </text>
                  </g>
                )}
              </svg>

              {/* Floating Buttons */}
              <button
                className="floating-left-btn"
                onClick={() => {
                  setSelectedStop(STOPS[0]);
                  setIsCalled(false);
                }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#111827" strokeWidth="2">
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="2" fill="#111827" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
                หาป้ายใกล้ที่สุด
              </button>

              <div className="floating-right-wrap">
                <button className="gps-circle-btn" aria-label="ตำแหน่งปัจจุบัน">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" fill="currentColor" />
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                  </svg>
                </button>
                <button className="nav-pill-btn">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#1e3a8a">
                    <path d="M21 3L3 10.5l7.5 3L13.5 21 21 3z" />
                  </svg>
                  นำทาง
                </button>
              </div>
            </section>

            {/* Bottom Sheet */}
            <section className="sheet">
              <div className="stop-header">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="#dc2626">
                  <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>
                <span>
                  ป้าย {selectedStop.id} · {selectedStop.name}
                </span>
              </div>
              <div className="stop-distance">ใกล้ตัวคุณ {selectedStop.dist}</div>

              <div className="tram-card">
                <div className="tram-card-top">
                  <div className="tram-info-left">
                    <div className="tram-icon-box">
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <rect x="5" y="4" width="14" height="14" rx="3" />
                        <path d="M5 11h14M8 18l-1 2M16 18l1 2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div>
                      <div className="tram-title">รถสายสีเขียว T1</div>
                      <div className="tram-eta">กำลังมาถึงใน 2 นาที (150 ม.)</div>
                    </div>
                  </div>
                  <span className="seat-badge">มีที่นั่งว่าง</span>
                </div>

                <button
                  className={`call-btn ${isCalled ? "called" : ""}`}
                  onClick={() => setIsCalled(!isCalled)}
                >
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2.2">
                    <rect x="5" y="4" width="14" height="14" rx="3" />
                    <path d="M5 11h14" />
                  </svg>
                  {isCalled ? "แจ้งคนขับเรียบร้อยแล้ว (กดเพื่อยกเลิก)" : "กดเพื่อเรียก/แจ้งขึ้นรถ"}
                </button>
              </div>

              <div className="next-trams">
                <div className="next-tram-row">
                  <span className="dot" style={{ background: "#2563eb" }} />
                  <span>T2 (สายสีน้ำเงิน) · อีก 6 นาที (ว่าง)</span>
                </div>
                <div className="next-tram-row">
                  <span className="dot" style={{ background: "#ea580c" }} />
                  <span>T3 (สายสีส้ม) · อีก 11 นาที (ค่อนข้างแน่น)</span>
                </div>
              </div>
            </section>
          </>
        )}

        {/* TAB: STOPS */}
        {activeTab === "stops" && (
          <div className="tab-content">
            <div className="section-title">จุดจอดรถรางทั้งหมด (16 ป้าย)</div>
            {filteredStops.map((stop) => (
              <div
                key={stop.id}
                className="list-card"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setSelectedStop(stop);
                  setActiveTab("map");
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>
                    <span
                      style={{
                        background: stop.badgeColor,
                        color: "#fff",
                        fontSize: 11,
                        padding: "2px 6px",
                        borderRadius: 5,
                        marginRight: 6,
                      }}
                    >
                      {stop.id}
                    </span>
                    {stop.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>
                    ห่างจากคุณ {stop.dist}
                  </div>
                </div>
                <span style={{ color: "#2563eb", fontSize: 12, fontWeight: 700 }}>ดูแผนที่ ›</span>
              </div>
            ))}
          </div>
        )}

        {/* TAB: SCHEDULE */}
        {activeTab === "schedule" && (
          <div className="tab-content">
            <div className="section-title">ตารางเวลาเดินรถ</div>
            {SCHEDULES.map((item, idx) => (
              <div key={idx} className="list-card">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>{item.period}</div>
                  <div style={{ fontSize: 12.5, color: "#4b5563", marginTop: 3 }}>{item.time}</div>
                </div>
                <span className="seat-badge">{item.freq}</span>
              </div>
            ))}
          </div>
        )}

        {/* TAB: PROFILE */}
        {activeTab === "profile" && (
          <div className="tab-content">
            <div className="section-title">โปรไฟล์ผู้ใช้งาน</div>
            <div className="list-card" style={{ flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#111827" }}>นักศึกษา มรภ.นครปฐม</div>
              <div style={{ fontSize: 12.5, color: "#6b7280" }}>NPRU Smart Tram Member</div>
              <div style={{ fontSize: 12, color: "#15803d", marginTop: 4 }}>● สถานะบริการ: เปิดให้บริการปกติ</div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <nav className="bottom-nav">
          <button
            className={`nav-item ${activeTab === "map" ? "active" : ""}`}
            onClick={() => setActiveTab("map")}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" strokeLinejoin="round" />
              <path d="M9 3v15M15 6v15" />
            </svg>
            <span>แผนที่</span>
          </button>

          <button
            className={`nav-item ${activeTab === "stops" ? "active" : ""}`}
            onClick={() => setActiveTab("stops")}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="4" width="14" height="14" rx="3" />
              <path d="M5 11h14M8 18l-1 2M16 18l1 2" strokeLinecap="round" />
            </svg>
            <span>ป้ายจอด (16)</span>
          </button>

          <button
            className={`nav-item ${activeTab === "schedule" ? "active" : ""}`}
            onClick={() => setActiveTab("schedule")}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
            </svg>
            <span>ตารางเวลา</span>
          </button>

          <button
            className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 19c1.5-3.5 4.2-5 7-5s5.5 1.5 7 5" strokeLinecap="round" />
            </svg>
            <span>โปรไฟล์</span>
          </button>
        </nav>
      </div>
    </>
  );
}