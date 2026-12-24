import React, { useState, useEffect } from "react";

// ข้อมูลสถานีจำลองภายใน ม.ราชภัฏนครปฐม
const STATIONS = [
  { id: 0, name: "ประตูหน้า (ถนนมาลัยแมน)", x: 18, y: 78, landmark: "จุดขึ้น-ลงหลัก / ป้ายรถเมล์" },
  { id: 1, name: "อาคารเรียนรวม A1", x: 32, y: 52, landmark: "ศูนย์ภาษาและคอมพิวเตอร์" },
  { id: 2, name: "หอประชุมสิริวรปัญญา", x: 52, y: 26, landmark: "ลานกิจกรรมกลาง" },
  { id: 3, name: "คณะวิทยาศาสตร์และเทคโนโลยี", x: 78, y: 34, landmark: "อาคารศูนย์วิทยาศาสตร์" },
  { id: 4, name: "โรงอาหารกลาง", x: 80, y: 66, landmark: "ศูนย์อาหารและสวัสดิการ" },
  { id: 5, name: "หอพักนักศึกษา / สนามกีฬา", x: 52, y: 82, landmark: "อาคารพลศึกษา" },
];

// ข้อมูลรถรางเริ่มต้น
const INITIAL_TRAMS = [
  {
    id: "TRAM-01",
    name: "รถรางสาย 1 (สีเขียว)",
    segmentIndex: 0,
    progress: 0.25,
    speed: 18,
    battery: 88,
    crowd: "โล่ง",
    color: "#10b981",
    active: true,
  },
  {
    id: "TRAM-02",
    name: "รถรางสาย 2 (สีทอง)",
    segmentIndex: 2,
    progress: 0.6,
    speed: 22,
    battery: 72,
    crowd: "ปานกลาง",
    color: "#f59e0b",
    active: true,
  },
  {
    id: "TRAM-03",
    name: "รถรางสาย 3 (สีฟ้า)",
    segmentIndex: 4,
    progress: 0.1,
    speed: 15,
    battery: 94,
    crowd: "หนาแน่น",
    color: "#0ea5e9",
    active: true,
  },
];

// ตารางเวลาเดินรถ
const SCHEDULE_DATA = [
  { period: "ช่วงเช้า (เร่งด่วน)", time: "07:30 - 09:00 น.", interval: "ทุก 5 นาที", trams: "3 คัน" },
  { period: "ช่วงสาย - บ่าย", time: "09:01 - 15:30 น.", interval: "ทุก 10 นาที", trams: "2 คัน" },
  { period: "ช่วงเย็น (เลิกเรียน)", time: "15:31 - 18:30 น.", interval: "ทุก 5 นาที", trams: "3 คัน" },
  { period: "รอบพิเศษ (ค่ำ)", time: "18:31 - 20:00 น.", interval: "ทุก 15 นาที", trams: "1 คัน" },
];

const crowdBadge = (level) => {
  if (level === "โล่ง") return "bg-emerald-100 text-emerald-700 border-emerald-200";
  if (level === "ปานกลาง") return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-rose-100 text-rose-700 border-rose-200";
};

export default function App() {
  const [trams, setTrams] = useState(INITIAL_TRAMS);
  const [selectedStation, setSelectedStation] = useState(STATIONS[0]);
  const [activeTab, setActiveTab] = useState("map"); // map | schedule | report
  const [notifiedStationId, setNotifiedStationId] = useState(null);
  const [reportText, setReportText] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // จำลองการเคลื่อนที่ของรถรางแบบเรียลไทม์
  useEffect(() => {
    const timer = setInterval(() => {
      setTrams((prev) =>
        prev.map((tram) => {
          let nextProgress = tram.progress + 0.03;
          let nextSegment = tram.segmentIndex;
          if (nextProgress >= 1) {
            nextProgress = 0;
            nextSegment = (tram.segmentIndex + 1) % STATIONS.length;
          }
          return { ...tram, progress: nextProgress, segmentIndex: nextSegment };
        })
      );
    }, 500);
    return () => clearInterval(timer);
  }, []);

  // คำนวณพิกัดรถรางบนแผนที่ SVG
  const getTramPosition = (tram) => {
    const from = STATIONS[tram.segmentIndex];
    const to = STATIONS[(tram.segmentIndex + 1) % STATIONS.length];
    return {
      x: from.x + (to.x - from.x) * tram.progress,
      y: from.y + (to.y - from.y) * tram.progress,
    };
  };

  // คำนวณเวลาโดยประมาณ (นาที) ที่รถจะถึงสถานีที่เลือก
  const estimateETA = (tram, targetId) => {
    let steps = (targetId - tram.segmentIndex + STATIONS.length) % STATIONS.length;
    if (steps === 0 && tram.progress > 0.1) steps = STATIONS.length;
    const minutes = Math.max(1, Math.round((steps - tram.progress) * 2.2));
    return minutes;
  };

  // เส้นทางวนลูปสำหรับ SVG polyline
  const routePoints = [...STATIONS, STATIONS[0]].map((s) => `${s.x},${s.y}`).join(" ");

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setReportSubmitted(true);
    setReportText("");
    setTimeout(() => setReportSubmitted(false), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-emerald-900 text-white shadow-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow-sm">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h8m-8 4h8m-9 8h10a2 2 0 002-2V7a4 4 0 00-4-4H9a4 4 0 00-4 4v10a2 2 0 002 2zm1 0l-1 2m9-2l1 2" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight leading-tight">
                NPRU Smart Tram
              </h1>
              <p className="text-xs text-emerald-200">
                ระบบติดตามรถรางไฟฟ้าอัจฉริยะ ม.ราชภัฏนครปฐม
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-1.5 bg-emerald-950/50 p-1 rounded-xl self-start sm:self-auto">
            {[
              { id: "map", label: "แผนที่สด" },
              { id: "schedule", label: "ตารางเดินรถ" },
              { id: "report", label: "แจ้งปัญหา" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-amber-400 text-emerald-950 shadow-sm"
                    : "text-emerald-100 hover:bg-emerald-800/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* แถบสถานะภาพรวม */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">สถานะระบบ</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-lg font-bold text-slate-900">เปิดให้บริการ</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">รถรางที่วิ่งอยู่</p>
            <p className="text-2xl font-bold text-emerald-700 mt-0.5">{trams.length} <span className="text-sm font-normal text-slate-500">คัน</span></p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">สถานีทั้งหมด</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">{STATIONS.length} <span className="text-sm font-normal text-slate-500">จุดจอด</span></p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium">เวลารอเฉลี่ย</p>
            <p className="text-2xl font-bold text-amber-600 mt-0.5">~4 <span className="text-sm font-normal text-slate-500">นาที</span></p>
          </div>
        </section>

        {/* แท็บที่ 1: แผนที่สด */}
        {activeTab === "map" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* แผนที่จำลอง SVG */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-slate-900">แผนที่เส้นทางรถราง (Real-Time Simulation)</h2>
                  <p className="text-xs text-slate-500">คลิกที่จุดสถานีบนแผนที่เพื่อตรวจสอบเวลารถเข้าใกล้</p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live Tracking
                </span>
              </div>

              <div className="relative bg-slate-100/80 p-3 flex-1 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full max-h-[430px] rounded-xl bg-emerald-50/60 border border-emerald-100">
                  {/* ตารางพื้นหลังเบาๆ */}
                  <defs>
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#d1fae5" strokeWidth="0.4" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid)" />

                  {/* เส้นทางวนลูป */}
                  <polyline
                    points={routePoints}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points={routePoints}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="1.2"
                    strokeDasharray="2.5 2"
                    strokeLinejoin="round"
                  />

                  {/* จุดสถานี */}
                  {STATIONS.map((station) => {
                    const isSelected = selectedStation.id === station.id;
                    return (
                      <g
                        key={station.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedStation(station)}
                      >
                        {isSelected && (
                          <circle cx={station.x} cy={station.y} r="4.8" fill="#fbbf24" opacity="0.35">
                            <animate attributeName="r" values="3.5;6;3.5" dur="1.8s" repeatCount="indefinite" />
                          </circle>
                        )}
                        <circle
                          cx={station.x}
                          cy={station.y}
                          r={isSelected ? 2.8 : 2.2}
                          fill={isSelected ? "#f59e0b" : "#ffffff"}
                          stroke="#065f46"
                          strokeWidth="1"
                        />
                        <text
                          x={station.x}
                          y={station.y + 6}
                          textAnchor="middle"
                          fontSize="2.7"
                          fontWeight={isSelected ? "700" : "500"}
                          fill="#0f172a"
                        >
                          {station.name.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}

                  {/* ตำแหน่งรถราง */}
                  {trams.map((tram) => {
                    const pos = getTramPosition(tram);
                    return (
                      <g key={tram.id} style={{ transition: "transform 0.48s linear" }}>
                        <circle cx={pos.x} cy={pos.y} r="3.4" fill={tram.color} opacity="0.22" />
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="2.4"
                          fill={tram.color}
                          stroke="#ffffff"
                          strokeWidth="0.9"
                        />
                        <text
                          x={pos.x}
                          y={pos.y - 3.6}
                          textAnchor="middle"
                          fontSize="2.4"
                          fontWeight="700"
                          fill="#1e293b"
                        >
                          {tram.id.replace("TRAM-", "T")}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* แผงด้านขวา: รายละเอียดสถานี & รถที่กำลังมาถึง */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                      สถานีที่เลือก
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      {selectedStation.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{selectedStation.landmark}</p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setNotifiedStationId(
                      notifiedStationId === selectedStation.id ? null : selectedStation.id
                    )
                  }
                  className={`w-full mt-4 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    notifiedStationId === selectedStation.id
                      ? "bg-amber-400 text-emerald-950"
                      : "bg-emerald-800 text-white hover:bg-emerald-900"
                  }`}
                >
                  {notifiedStationId === selectedStation.id
                    ? "เปิดแจ้งเตือนสถานีนี้แล้ว"
                    : "แจ้งเตือนเมื่อรถใกล้ถึงสถานีนี้"}
                </button>

                <div className="mt-5 space-y-3">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    รถรางที่กำลังเข้าสู่สถานี
                  </p>
                  {[...trams]
                    .sort(
                      (a, b) =>
                        estimateETA(a, selectedStation.id) - estimateETA(b, selectedStation.id)
                    )
                    .map((tram) => {
                      const eta = estimateETA(tram, selectedStation.id);
                      const nextSt = STATIONS[(tram.segmentIndex + 1) % STATIONS.length].name;
                      return (
                        <div
                          key={tram.id}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: tram.color }}
                              />
                              <span className="font-bold text-sm text-slate-900 truncate">
                                {tram.id}
                              </span>
                              <span
                                className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${crowdBadge(
                                  tram.crowd
                                )}`}
                              >
                                {tram.crowd}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 truncate">
                              มุ่งหน้า: {nextSt} • แบต {tram.battery}%
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-lg font-extrabold text-emerald-700 leading-none">
                              {eta}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">นาที</p>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* แท็บที่ 2: ตารางเดินรถ */}
        {activeTab === "schedule" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">ตารางเวลาเดินรถ NPRU Smart Tram</h2>
              <p className="text-sm text-slate-500">เปิดให้บริการวันจันทร์ - ศุกร์ (เว้นวันหยุดนักขัตฤกษ์)</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-6 font-semibold">ช่วงเวลา</th>
                    <th className="py-3.5 px-6 font-semibold">เวลาให้บริการ</th>
                    <th className="py-3.5 px-6 font-semibold">ความถี่โดยประมาณ</th>
                    <th className="py-3.5 px-6 font-semibold">จำนวนรถที่วิ่ง</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {SCHEDULE_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-900">{row.period}</td>
                      <td className="py-4 px-6 text-slate-700">{row.time}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-medium">
                          {row.interval}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-700">{row.trams}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* แท็บที่ 3: แจ้งปัญหา */}
        {activeTab === "report" && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900">แจ้งปัญหาหรือข้อเสนอแนะ</h2>
            <p className="text-sm text-slate-500 mt-1">
              หากพบรถรางชำรุด ลืมของบนรถ หรือต้องการเสนอแนะการให้บริการ สามารถแจ้งได้ที่นี่
            </p>

            <form onSubmit={handleReportSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  รายละเอียดที่ต้องการแจ้ง
                </label>
                <textarea
                  rows={4}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="เช่น ลืมกระเป๋าไว้บนรถราง TRAM-01 ช่วงเวลา 10:30 น. หรือแอร์ไม่เย็น..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
              >
                ส่งข้อมูลแจ้งปัญหา
              </button>

              {reportSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
                  ส่งข้อมูลเรียบร้อยแล้ว ทีมงาน NPRU Smart Tram จะรีบตรวจสอบให้โดยเร็ว
                </div>
              )}
            </form>
          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-6 text-center text-xs text-slate-400">
        NPRU Smart Tram © 2026 • มหาวิทยาลัยราชภัฏนครปฐม (ข้อมูลตำแหน่งรถในหน้านี้เป็นการจำลองเพื่อแสดงผล)
      </footer>
    </div>
  );
}