import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Settings, Play, ChevronLeft, ChevronRight, Home } from "lucide-react";

const channelData = [
  { id: 1, name: "CH 1", db: "-2.6 dB", fader: 66, meter: 58, accent: "orange", mute: false, solo: false },
  { id: 2, name: "CH 2", db: "-7.6 dB", fader: 52, meter: 27, accent: "white", mute: true, solo: false },
  { id: 3, name: "CH 3", db: "-8.9 dB", fader: 49, meter: 30, accent: "white", mute: true, solo: false },
  { id: 4, name: "CH 4", db: "-6.2 dB", fader: 54, meter: 22, accent: "white", mute: true, solo: false },
  { id: 5, name: "CH 5", db: "-0.9 dB", fader: 66, meter: 63, accent: "orange", mute: true, solo: false },
  { id: 6, name: "CH 6", db: "-39 dB", fader: 19, meter: 15, accent: "white", mute: true, solo: false },
  { id: 7, name: "CH 7", db: "3.9 dB", fader: 77, meter: 39, accent: "white", mute: true, solo: false },
  { id: 8, name: "CH 8", db: "-4.0 dB", fader: 58, meter: 50, accent: "white", mute: true, solo: false },
  { id: 9, name: "CH 9", db: "-14.8 dB", fader: 40, meter: 29, accent: "white", mute: true, solo: false },
  { id: 10, name: "CH 10", db: "-40 dB", fader: 16, meter: 18, accent: "orange", mute: true, solo: false },
  { id: 11, name: "CH 11", db: "-34 dB", fader: 21, meter: 27, accent: "white", mute: true, solo: false },
  { id: 12, name: "CH 12", db: "-38 dB", fader: 18, meter: 28, accent: "white", mute: true, solo: false },
  { id: 13, name: "CH 13", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 14, name: "CH 14", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 15, name: "CH 15", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 16, name: "CH 16", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 17, name: "CH 17", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 18, name: "CH 18", db: "∞", fader: 3, meter: 0, accent: "white", mute: true, solo: false },
  { id: 19, name: "CH 19", db: "∞", fader: 3, meter: 0, accent: "orange", mute: true, solo: false },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function DbDisplay({ value }) {
  return (
    <div className="mx-auto mb-2 w-[58px] rounded-sm border border-cyan-700/50 bg-[#10151d] px-1 py-1 text-center text-[11px] font-bold tracking-wide text-cyan-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)]">
      {value}
    </div>
  );
}

function TinyButton({ active = false, children, dim = false, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        "h-6 min-w-[28px] rounded-[2px] border text-[10px] font-bold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_1px_rgba(0,0,0,0.7)]",
        active
          ? "border-[#a43c3c] bg-gradient-to-b from-[#db8a8a] via-[#c04b4b] to-[#822323] text-[#2a0b0b]"
          : dim
          ? "border-[#5c5c5c] bg-gradient-to-b from-[#8a8a8a] to-[#4d4d4d] text-[#ececec]"
          : "border-[#5c5c5c] bg-gradient-to-b from-[#d0d0d0] to-[#818181] text-[#1e1e1e]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function SideBlueButton({ children, active = false, tall = false }) {
  return (
    <button
      className={[
        "w-full rounded-md border text-[12px] font-bold tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_5px_rgba(0,0,0,0.35)]",
        tall ? "h-10" : "h-8",
        active
          ? "border-cyan-300 bg-gradient-to-b from-[#3fa7ff] to-[#0f5cb2] text-white"
          : "border-[#153f77] bg-gradient-to-b from-[#2d6ebb] to-[#0d396b] text-[#d9eeff]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Meter({ level = 40, animated = true }) {
  const [live, setLive] = useState(level);

  useEffect(() => {
    if (!animated) return;
    const t = setInterval(() => {
      const next = clamp(level + (Math.random() * 12 - 6), 0, 100);
      setLive(next);
    }, 180);
    return () => clearInterval(t);
  }, [level, animated]);

  const active = animated ? live : level;

  return (
    <div className="relative flex h-[640px] w-[12px] items-end rounded-sm border border-[#232933] bg-gradient-to-b from-[#0e1117] to-[#171b23] p-[1px] shadow-[inset_0_2px_8px_rgba(0,0,0,0.95)]">
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/5" />
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="absolute left-0 right-0 h-px bg-white/5" style={{ bottom: `${i * 5}%` }} />
      ))}
      <motion.div
        animate={{ height: `${active}%` }}
        transition={{ duration: 0.16 }}
        className="w-full rounded-[1px] bg-[linear-gradient(to_top,#18a31f_0%,#33d126_48%,#d8d21e_74%,#f4a61b_88%,#ff4d27_100%)] shadow-[0_0_8px_rgba(122,255,88,0.28)]"
      />
    </div>
  );
}

function Scale() {
  const labels = [10, 5, 0, -5, -10, -20, -30, -40, -50, -60, -70, -80];
  return (
    <div className="relative h-[640px] w-[20px] text-[8px] text-white/35">
      {labels.map((label, idx) => (
        <div
          key={label}
          className="absolute left-0 w-full"
          style={{ top: `${idx * 8.3}%`, transform: "translateY(-50%)" }}
        >
          <div className="flex items-center gap-1">
            <div className="h-px w-2 bg-white/20" />
            <span>{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Fader({ value, onChange }) {
  const percent = clamp(value, 0, 100);
  const handleTop = 100 - percent;
  const faderRef = React.useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDoubleClick = () => {
    onChange(89);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !faderRef.current) return;
      
      const rect = faderRef.current.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const newPercent = clamp(100 - (y / rect.height) * 100, 0, 100);
      onChange(newPercent);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, onChange]);

  const handlePosition = (handleTop / 100) * 640 - 22;

  return (
    <div ref={faderRef} className="relative h-[640px] w-[26px] cursor-pointer select-none" onDoubleClick={handleDoubleClick}>
      <div className="absolute inset-x-[10px] top-0 bottom-0 rounded-full border border-[#1c2129] bg-[linear-gradient(to_right,#0b0e13,#1c212c_35%,#090c12_75%,#0a0e13)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.95)]" />
      <div className="absolute left-[2px] right-[2px] h-px bg-cyan-400/60" style={{ top: '44%' }} />
      {Array.from({ length: 17 }).map((_, i) => (
        <div key={i} className="absolute left-[7px] right-[7px] h-px bg-white/7" style={{ top: `${i * 6.25}%` }} />
      ))}
      <div
        className={`absolute z-10 h-[44px] w-[32px] left-0 right-0 mx-auto rounded-[4px] border border-[#7e7e7e] bg-[linear-gradient(to_bottom,#ededed,#bdbdbd_35%,#6b6b6b_52%,#cecece_70%,#8a8a8a)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_2px_8px_rgba(0,0,0,0.7)] select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ top: `${handlePosition}px` }}
        onMouseDown={handleMouseDown}
      >
        <div className="absolute inset-x-[4px] top-[8px] h-[2px] bg-black/35" />
        <div className="absolute inset-x-[4px] top-[14px] h-[2px] bg-black/35" />
        <div className="absolute inset-x-[4px] top-[20px] h-[2px] bg-black/35" />
      </div>
    </div>
  );
}

function PanControl({ value = 50, onChange, onDragStart, onDragEnd }) {
  const panRef = React.useRef(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const percent = clamp(value, 0, 100);
  const display = value === 50 ? 'C' : value < 50 ? `L${50 - value}` : `R${value - 50}`;

  const handleDoubleClick = () => {
    onChange(50);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    if (onDragStart) onDragStart();
  };

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !panRef.current) return;
      const rect = panRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const newPercent = clamp((x / rect.width) * 100, 0, 100);
      onChange(newPercent);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      if (onDragEnd) onDragEnd();
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, onChange, onDragEnd]);

  const handlePosition = (percent / 100) * 50;

  return (
    <div className="flex flex-col items-center">
      <div ref={panRef} className="relative h-[16px] w-[60px] cursor-pointer select-none" onDoubleClick={handleDoubleClick}>
        <div className="absolute inset-y-[3px] left-0 right-0 rounded-full border border-[#1c2129] bg-[linear-gradient(to_bottom,#0b0e13,#1c212c_35%,#090c12_75%,#0a0e13)]" />
        <div className="absolute top-0 bottom-0 my-auto w-px bg-cyan-400/60 left-1/2 -translate-x-1/2" />
        <div
          className={`absolute top-0 bottom-0 my-auto h-[18px] w-[12px] rounded-[2px] border border-[#7e7e7e] bg-[linear-gradient(to_bottom,#ededed,#bdbdbd_35%,#6b6b6b_52%,#cecece_70%,#8a8a8a)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_1px_3px_rgba(0,0,0,0.7)] select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{ left: `${handlePosition}px` }}
          onMouseDown={handleMouseDown}
        />
      </div>
    </div>
  );
}

function ChannelStrip({ initial }) {
  const [fader, setFader] = useState(initial.fader);
  const [mute, setMute] = useState(initial.mute);
  const [solo, setSolo] = useState(initial.solo);
  const [pan, setPan] = useState(50);
  const [showPan, setShowPan] = React.useState(false);
  const panTimeoutRef = React.useRef(null);

  const handlePanDragStart = () => {
    if (panTimeoutRef.current) {
      clearTimeout(panTimeoutRef.current);
    }
    setShowPan(true);
  };

  const handlePanDragEnd = () => {
    panTimeoutRef.current = setTimeout(() => {
      setShowPan(false);
    }, 2000);
  };

  React.useEffect(() => {
    return () => {
      if (panTimeoutRef.current) {
        clearTimeout(panTimeoutRef.current);
      }
    };
  }, []);

  const dbText = useMemo(() => {
    if (fader <= 1) return "∞";
    const mapped = ((fader / 100) * 90) - 80;
    const display = Math.abs(mapped) < 0.15 ? 0 : mapped.toFixed(1);
    return `${display} dB`;
  }, [fader]);

  const panText = pan === 50 ? '0' : pan < 50 ? `L${Math.round(50 - pan)}` : `R${Math.round(pan - 50)}`;
  const displayValue = showPan ? panText : dbText;

  return (
    <div className="relative flex h-full w-[82px] flex-col items-center border-r border-[#0d1015] bg-[linear-gradient(to_bottom,#303743_0%,#1d222c_14%,#171b22_48%,#12161d_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]">
      <div className="w-full border-b border-white/5 bg-[linear-gradient(to_bottom,#596270,#242a34)] px-1 pt-2 pb-1">
        <DbDisplay value={displayValue} />
      </div>

      <div className="mt-1 flex flex-col items-center justify-center">
        <PanControl value={pan} onChange={setPan} onDragStart={handlePanDragStart} onDragEnd={handlePanDragEnd} />
      </div>

      <div className="mt-2 flex gap-1">
        <TinyButton active={mute} onClick={() => setMute((v) => !v)}>MUTE</TinyButton>
        <TinyButton active={solo} dim onClick={() => setSolo((v) => !v)}>SOLO</TinyButton>
      </div>

      <div className="mt-4 flex flex-1 items-start justify-center gap-[4px] px-1">
        <Meter level={Math.max(initial.meter, fader - 8)} animated />
        <Scale />
        <Fader value={fader} onChange={setFader} />
      </div>

      <div className="mb-0 mt-2 w-full border-t border-white/5 bg-[linear-gradient(to_bottom,#151922,#0f1319)] px-1 pt-1">
        <div className="mb-1 flex items-center justify-center gap-1 text-[8px] text-white/40">
          <span>1</span>
          <span>5</span>
          <span>10</span>
        </div>
        <div className="h-[28px] w-full border-t border-black/40 bg-[linear-gradient(to_bottom,#262c36,#191d25)] px-1 text-center text-[18px] font-black tracking-tight text-white">
          <span className={initial.accent === "orange" ? "text-[#f7a721]" : "text-white"}>{initial.name}</span>
        </div>
      </div>
    </div>
  );
}

function MasterStrip() {
  const [value, setValue] = useState(65);
  const [mute, setMute] = useState(false);
  const [dim, setDim] = useState(false);
  const [pan, setPan] = useState(50);
  const [showPan, setShowPan] = React.useState(false);
  const panTimeoutRef = React.useRef(null);

  const handlePanDragStart = () => {
    if (panTimeoutRef.current) {
      clearTimeout(panTimeoutRef.current);
    }
    setShowPan(true);
  };

  const handlePanDragEnd = () => {
    panTimeoutRef.current = setTimeout(() => {
      setShowPan(false);
    }, 2000);
  };

  React.useEffect(() => {
    return () => {
      if (panTimeoutRef.current) {
        clearTimeout(panTimeoutRef.current);
      }
    };
  }, []);

  const dbText = useMemo(() => {
    if (value <= 1) return "∞";
    const mapped = ((value / 100) * 90) - 80;
    const display = Math.abs(mapped) < 0.15 ? 0 : mapped.toFixed(1);
    return `${display} dB`;
  }, [value]);

  const panText = pan === 50 ? '0' : pan < 50 ? `L${Math.round(50 - pan)}` : `R${Math.round(pan - 50)}`;
  const displayValue = showPan ? panText : dbText;

  const meterLevel = mute ? 0 : (dim ? Math.max(0, value - 20) : value);
  const leftLevel = pan <= 50 ? meterLevel : meterLevel * (1 - (pan - 50) / 50);
  const rightLevel = pan >= 50 ? meterLevel : meterLevel * (1 - (50 - pan) / 50);

  return (
    <div className="relative flex h-full w-[92px] flex-col items-center border-l border-[#07090d] bg-[linear-gradient(to_bottom,#2f343d,#1c2128_18%,#141820_58%,#11161d)]">
      <div className="w-full border-b border-white/5 bg-[linear-gradient(to_bottom,#5e6672,#232934)] px-1 pt-2 pb-1">
        <DbDisplay value={displayValue} />
      </div>

      <div className="mt-1 flex flex-col items-center justify-center">
        <PanControl value={pan} onChange={setPan} onDragStart={handlePanDragStart} onDragEnd={handlePanDragEnd} />
      </div>

      <div className="mt-2 flex gap-1">
        <TinyButton active={mute} onClick={() => setMute((v) => !v)}>MUTE</TinyButton>
        <TinyButton active={dim} dim onClick={() => setDim((v) => !v)}>DIM</TinyButton>
      </div>
      <div className="mt-8 flex flex-1 items-start gap-[4px] px-1">
        <Meter level={Math.max(0, leftLevel - 8)} animated />
        <Scale />
        <Meter level={Math.max(0, rightLevel)} animated />
        <Fader value={value} onChange={setValue} />
      </div>
      <div className="w-full bg-[linear-gradient(to_bottom,#c87e21,#99540f)] px-1 py-2 text-center text-[20px] font-black tracking-wide text-[#ffe9ae] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
        MASTER
      </div>
    </div>
  );
}

function RightPanel() {
  return (
    <div className="flex h-full w-[174px] flex-col border-l border-[#062047] bg-[linear-gradient(to_bottom,#2c7ed9,#14498a_36%,#103a71_100%)] p-2 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-[36px] font-black italic tracking-tight text-white/95">Ui</div>
        <div className="rounded border border-white/30 bg-black/20 px-1 py-0.5 text-[10px]">●</div>
      </div>
      <div className="grid grid-cols-3 gap-1 text-[10px] font-bold">
        <div className="rounded bg-black/20 px-2 py-1 text-center">BANKS</div>
        <div className="rounded bg-black/20 px-2 py-1 text-center">PLAYER</div>
        <div className="rounded bg-black/20 px-2 py-1 text-center">FUNCTIONS</div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <SideBlueButton>START</SideBlueButton>
        <SideBlueButton>END</SideBlueButton>
        <SideBlueButton><ChevronLeft className="mx-auto h-4 w-4" /></SideBlueButton>
        <SideBlueButton><ChevronRight className="mx-auto h-4 w-4" /></SideBlueButton>
      </div>
      <div className="mt-4 text-center text-[14px] font-bold tracking-wide text-cyan-100">GROUPS</div>
      <div className="mt-2 space-y-2">
        <SideBlueButton active>Main</SideBlueButton>
        <div className="grid grid-cols-2 gap-2">
          <SideBlueButton active>VOX</SideBlueButton>
          <SideBlueButton>MUTE 1</SideBlueButton>
          <SideBlueButton active>Custom</SideBlueButton>
          <SideBlueButton>MUTE 2</SideBlueButton>
          <SideBlueButton>VIEW 4</SideBlueButton>
          <SideBlueButton>MUTE 4</SideBlueButton>
          <SideBlueButton>VIEW 5</SideBlueButton>
          <SideBlueButton>MUTE 5</SideBlueButton>
          <SideBlueButton>VIEW 6</SideBlueButton>
          <SideBlueButton>MUTE 6</SideBlueButton>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <SideBlueButton tall>MUTE FX</SideBlueButton>
          <SideBlueButton tall>TAP TEMPO</SideBlueButton>
          <SideBlueButton tall>CLEAR SOLO</SideBlueButton>
          <SideBlueButton tall>CLEAR MUTE</SideBlueButton>
        </div>
      </div>
      <div className="mt-4 text-center text-[14px] font-bold tracking-wide text-cyan-100">MASTERS</div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <SideBlueButton tall>FX MASTERS</SideBlueButton>
        <SideBlueButton tall>SUB GROUPS</SideBlueButton>
        <SideBlueButton tall>AUX MASTERS</SideBlueButton>
        <SideBlueButton tall active>VCA MASTERS</SideBlueButton>
      </div>
      <div className="mt-auto flex items-center justify-center pt-4">
        <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[radial-gradient(circle_at_35%_30%,#6d7d91,#243142_70%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_10px_rgba(0,0,0,0.35)]">
          <Home className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

function TopBar() {
  const tabs = ["MIX/GAIN", "EDIT", "AUX SENDS", "FX SENDS"];
  return (
    <div className="flex h-[48px] items-center gap-2 border-b border-black/70 bg-[linear-gradient(to_bottom,#9d9d9d,#6e6e6e_18%,#3d3d3d_60%,#202020)] px-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          className={[
            "flex h-[32px] items-center rounded-[4px] border px-3 text-[14px] font-black tracking-wide shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_5px_rgba(0,0,0,0.35)]",
            i === 0
              ? "border-[#b46526] bg-[linear-gradient(to_bottom,#f0b068,#9c4f14)] text-[#fff3dd]"
              : "border-[#5b5b5b] bg-[linear-gradient(to_bottom,#4d4d4d,#262626)] text-[#f1f1f1]",
          ].join(" ")}
        >
          {tab}
        </button>
      ))}
      <div className="ml-auto flex items-center gap-2">
        <button className="flex h-[32px] w-[32px] items-center justify-center rounded-[4px] border border-[#555] bg-[linear-gradient(to_bottom,#4d4d4d,#252525)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <Play className="h-4 w-4" />
        </button>
        <button className="flex h-[32px] w-[32px] items-center justify-center rounded-[4px] border border-[#555] bg-[linear-gradient(to_bottom,#4d4d4d,#252525)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <Settings className="h-4 w-4" />
        </button>
        <div className="mr-1 flex gap-1">
          <div className="h-7 w-[3px] rotate-[12deg] bg-[#262626] shadow-[1px_0_0_rgba(255,255,255,0.15)]" />
          <div className="h-7 w-[3px] rotate-[12deg] bg-[#262626] shadow-[1px_0_0_rgba(255,255,255,0.15)]" />
          <div className="h-7 w-[3px] rotate-[12deg] bg-[#262626] shadow-[1px_0_0_rgba(255,255,255,0.15)]" />
        </div>
      </div>
    </div>
  );
}

export default function SoundcraftUiClonePro() {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#0b0d12] text-white">
      <div className="flex h-full flex-col">
        <TopBar />
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 overflow-x-auto overflow-y-hidden bg-[linear-gradient(to_bottom,#171c24,#11151c)]">
            {channelData.map((channel) => (
              <ChannelStrip key={channel.id} initial={channel} />
            ))}
            <MasterStrip />
          </div>
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
