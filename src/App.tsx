/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  Play, 
  Terminal, 
  Layers, 
  AlertTriangle, 
  RefreshCcw, 
  Monitor, 
  Code2, 
  Box, 
  Zap,
  Info,
  ChevronRight,
  Database,
  ArrowDown,
  Activity,
  HardDrive
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Section = 'intro' | 'cycle' | 'errors' | 'environments' | 'virtualization';

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    id={`sidebar-item-${label.replace(/\s+/g, '-').toLowerCase()}`}
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-6 ${className}`}>
    {children}
  </div>
);

// --- Sections ---

const IntroSection = () => (
  <div className="space-y-8">
    <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-12">
      <div className="relative z-10 max-w-2xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold leading-tight mb-6"
        >
          การประมวลผล (Execution) คืออะไร?
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-300 leading-relaxed"
        >
          กระบวนการที่โปรแกรมคอมพิวเตอร์ได้รับการประมวลผลเพื่อดำเนินการตามชุดคำสั่งที่เข้ารหัสไว้ 
          โดยโปรเซสเซอร์จะเดินตามคำแนะนำจนเกิดผลลัพธ์ตามความหมายของคำสั่งเหล่านั้น
        </motion.p>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
          <Play size={24} />
        </div>
        <h3 className="text-xl font-bold mb-2">การเปิดรัน (Launch)</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          การเริ่มต้นการทำงานมักใช้คำว่า "รัน" (Run) "เปิดตัว" (Launch) หรือ "เรียกใช้" (Invoke)
        </p>
      </Card>
      <Card>
        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
          <Code2 size={24} />
        </div>
        <h3 className="text-xl font-bold mb-2">รหัสเครื่อง (Machine Code)</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          โปรแกรมอาจประมวลผลผ่านรหัสเครื่องโดยตรงหรือผ่านซอฟต์แวร์ล่าม (Interpreter)
        </p>
      </Card>
      <Card>
        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
          <Terminal size={24} />
        </div>
        <h3 className="text-xl font-bold mb-2">รูปแบบการทำงาน</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          มีทั้งแบบประมวลผลเป็นชุด (Batch Process) โดยมนุษย์ไม่ต้องโต้ตอบ หรือแบบโต้ตอบ (Interactive Session)
        </p>
      </Card>
    </div>
  </div>
);

const InstructionCycle = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { 
      title: "Fetch (ดึงข้อมูล)", 
      desc: "ดึงคำสั่งถัดไปจากหน่วยความจำมายัง CPU", 
      icon: Database,
      color: "bg-blue-500"
    },
    { 
      title: "Decode (ถอดรหัส)", 
      desc: "ชุดควบคุมจะแปลความหมายคำสั่งเพื่อให้ทราบว่าจะต้องทำอะไร", 
      icon: Terminal,
      color: "bg-indigo-500"
    },
    { 
      title: "Execute (ดำเนินการ)", 
      desc: "หน่วยประมวลผลทำตามคำสั่ง เช่น คัดลอกข้อมูลหรือคำนวณ", 
      icon: Zap,
      color: "bg-amber-500"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
        <div className="max-w-md">
          <h2 className="text-3xl font-bold mb-4">Instruction Cycle</h2>
          <p className="text-slate-600 mb-6 font-medium">วงจรการทำงานพื้นฐานที่ CPU ทำซ้ำไปเรื่อยๆ ตั้งแต่เปิดเครื่อง</p>
          <div className="space-y-4">
            {steps.map((s, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-2xl border transition-all duration-300 ${
                  step === idx ? 'border-blue-500 bg-blue-50' : 'border-slate-100 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${s.color}`}>
                    <s.icon size={18} />
                  </div>
                  <h4 className="font-bold">{s.title}</h4>
                </div>
                {step === idx && (
                  <motion.p 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="mt-2 text-sm text-slate-600 pl-11"
                  >
                    {s.desc}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
          <button 
            id="btn-next-cycle"
            onClick={() => setStep((s) => (s + 1) % 3)}
            className="mt-8 w-full bg-slate-900 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
          >
            <RefreshCcw size={20} />
            จำลองขั้นตอนถัดไป
          </button>
        </div>

        <div className="flex-1 w-full flex justify-center">
          <div className="relative w-80 h-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.2, opacity: 0, rotate: 10 }}
                className={`absolute inset-0 rounded-full flex flex-col items-center justify-center text-white p-8 text-center shadow-2xl ${steps[step].color}`}
              >
                {React.createElement(steps[step].icon, { size: 64, className: "mb-4" })}
                <div className="text-2xl font-black mb-2 uppercase">{steps[step].title.split(' ')[0]}</div>
                <div className="text-sm opacity-90">{steps[step].desc}</div>
              </motion.div>
            </AnimatePresence>
            
            {/* Cycle indicator ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
              <circle
                cx="160" cy="160" r="150"
                fill="none" stroke="#e2e8f0" strokeWidth="4"
              />
              <motion.circle
                cx="160" cy="160" r="150"
                fill="none" stroke="#3b82f6" strokeWidth="6"
                strokeDasharray="942"
                animate={{ strokeDashoffset: 942 - (942 * (step + 1) / 3) }}
                transition={{ type: "spring", stiffness: 50 }}
              />
            </svg>
          </div>
        </div>
      </div>
      
      <Card className="bg-blue-50 border-blue-100">
        <div className="flex gap-4">
          <Info className="text-blue-600 shrink-0" />
          <p className="text-sm text-blue-800">
            ใน CPU สมัยใหม่ วงจรเหล่านี้จะทำงานพร้อมกันผ่าน<strong>ไพป์ไลน์คำสั่ง (Instruction Pipeline)</strong> 
            เพื่อให้คำสั่งถัดไปเริ่มประมวลผลก่อนที่คำสั่งก่อนหน้าจะเสร็จสิ้น
          </p>
        </div>
      </Card>
    </div>
  );
};

const RuntimeSection = () => {
  const [activeError, setActiveError] = useState<string | null>(null);

  const errorTypes = [
    { id: 'divzero', name: 'Division by Zero', desc: 'การหารด้วยศูนย์ ซึ่งเป็นข้อผิดพลาดทางคณิตศาสตร์ที่ไม่นิยาม' },
    { id: 'outofbounds', name: 'Array Out of Bounds', desc: 'การพยายามเข้าถึงสมาชิกของอาเรย์ในตำแหน่งที่ไม่มีอยู่จริง' },
    { id: 'domain', name: 'Domain Error', desc: 'การส่งค่าที่ไม่ถูกต้องเข้าสู่ฟังก์ชัน เช่น การหาค่าสแควรูทของจำนวนลบ' },
    { id: 'overflow', name: 'Overflow', desc: 'ผลลัพธ์ของการคำนวณมีค่าเกินกว่าที่หน่วยความจำจะจัดเก็บได้' }
  ];

  // --- ข้อมูลโครงสร้างและสถานะหน่วยความจำ (Memory Layout Schema) ---
  interface StackFrame {
    name: string;
    line: number;
    args: Record<string, string>;
    isErrorFrame?: boolean;
    instructionPointer: string;
  }

  interface HeapBlock {
    address: string;
    name: string;
    type: string;
    value: string;
    status: 'active' | 'free' | 'error' | 'overrun';
    sizeBytes: number;
    referencedBy?: string;
  }

  interface MemoryConnection {
    fromId: string;
    toId: string;
    label: string;
    stroke: string;
    marker: string;
  }

  interface MemoryState {
    stack: StackFrame[];
    heap: HeapBlock[];
    description: string;
    errorLocationText: string;
    connections: MemoryConnection[];
  }

  const memoryStates: Record<string, MemoryState> = {
    divzero: {
      description: "ตัวหาร 'b' ที่ถูกป้อนค่ามาเป็น 0.0 จะทำให้ชุดควบคุมคำนวณเลขทศนิยมระดับฮาร์ดแวร์ขัดข้องอย่างรุนแรง เนื่องจากผลลัพธ์ทางคณิตศาสตร์มีนิยามแนวโน้มเข้าสู่ค่าอนันต์ (Infinity) ซึ่งคอมพิวเตอร์แบบดิจิทัลไม่นิยามรูปแบบนี้ หน่วยเก็บ ALU จึงตัดจบการทำงานด้วย Arithmetic Fault",
      errorLocationText: "ล้มเหลวที่จุดสูงสุดของ Stack (divide() บรรทัดที่ 42) อ้างอิงขั้นตอนจาก 0x401A2F (DIVSS)",
      connections: [
        { fromId: "stack-arg-divide-b", toId: "heap-block-0x1100", label: "ตัวชี้ b (ค่า 0.0) -> heap (divisor_val)", stroke: "#ef4444", marker: "arrow-red" },
        { fromId: "stack-arg-calculateAverage-sum", toId: "heap-block-0x10A0", label: "ตัวแปรผลรวม sum -> heap (values_array)", stroke: "#3b82f6", marker: "arrow-blue" }
      ],
      stack: [
        {
          name: "divide(a, b)",
          line: 42,
          args: { a: "15.0 (float)", b: "0.0 (float)" },
          isErrorFrame: true,
          instructionPointer: "0x401A2F (DIVSS FD0, FD1)"
        },
        {
          name: "calculateAverage(values)",
          line: 112,
          args: { sum: "15.0 (float)", count: "0 (int)" },
          instructionPointer: "0x401B82"
        },
        {
          name: "main()",
          line: 12,
          args: { args: "[]" },
          instructionPointer: "0x401050"
        }
      ],
      heap: [
        { address: "0x10A0", name: "values_array", type: "float[]", value: "[15.0]", status: "active", sizeBytes: 8, referencedBy: "values" },
        { address: "0x10B8", name: "config_object", type: "struct", value: "{\"precision\": 2}", status: "active", sizeBytes: 16 },
        { address: "0x10D0", name: "temp_buffer", type: "buffer", value: "NULL", status: "free", sizeBytes: 128 },
        { address: "0x1100", name: "divisor_val", type: "float", value: "0.0", status: "error", sizeBytes: 4, referencedBy: "b" }
      ]
    },
    outofbounds: {
      description: "ตัวชี้อาร์เรย์ 'arrPtr' โยงไปหาบล็อกหน่วยความจำ 'chart_data' ที่ความจุ 3 สมาชิกหลักบน Heap แต่ในโค้ดระบุดึงข้อมูลดัชนีเป็น index=5 การเข้าถึงแบบข้ามขอบเขตนี้ฝ่าฝืนพื้นที่จัดเก็บของตัวแปรอื่น ทำให้เคอร์เนลระบบปฏิบัติการสังกัดสัญญาณ 'Segmentation Fault' แทรกแซงและทำลายแอปเพื่อความปลอดภัย",
      errorLocationText: "ตรวจพบลำดับล้นขอบเขตที่สแต็กบนสุด (getElementAtIndex() บรรทัดที่ 85) ยิงผ่านตำแหน่ง Memory 0x10C8",
      connections: [
        { fromId: "stack-arg-getElementAtIndex-arrPtr", toId: "heap-block-0x10A0", label: "อาร์เรย์พอยน์เตอร์ arrPtr -> heap (chart_data)", stroke: "#ef4444", marker: "arrow-red" },
        { fromId: "stack-arg-renderChart-valuesPtr", toId: "heap-block-0x10A0", label: "ตัวชี้ valuesPtr -> heap (chart_data)", stroke: "#3b82f6", marker: "arrow-blue" }
      ],
      stack: [
        {
          name: "getElementAtIndex(arrPtr, index)",
          line: 85,
          args: { arrPtr: "0x10A0 (address)", index: "5" },
          isErrorFrame: true,
          instructionPointer: "0x401B54 (MOV RAX, [RDI + RSI*8])"
        },
        {
          name: "renderChart()",
          line: 230,
          args: { valuesPtr: "0x10A0" },
          instructionPointer: "0x401C11"
        },
        {
          name: "main()",
          line: 15,
          args: { args: "[]" },
          instructionPointer: "0x401050"
        }
      ],
      heap: [
        { address: "0x10A0", name: "chart_data", type: "int[3]", value: "[42, 17, 88] (length: 3)", status: "overrun", sizeBytes: 24, referencedBy: "arrPtr / valuesPtr" },
        { address: "0x10B8", name: "session_token", type: "string", value: "\"sess_9a8f2a...\"", status: "active", sizeBytes: 32 },
        { address: "0x10D8", name: "system_reserved", type: "kernel_data", value: "PROTECTED_DATA (Access Denied)", status: "error", sizeBytes: 64 },
        { address: "0x1118", name: "unused_slots", type: "void*", value: "0x00000000", status: "free", sizeBytes: 120 }
      ]
    },
    domain: {
      description: "ขอบเขตโดเมน (Domain Error) เกิดจากฟังก์ชันทางคณิตศาสตร์ที่ไม่รองรับขอบตัวเลขลบในเซตของจำนวนจริง เช่น ค่ารากฝั่งลบสแควรูทของ -9.0 วิดเจ็ตฟังก์ชันระบุที่อยู่ Register คืนค่า NaN (Not a number) ทำให้เกิดข้อผิดพลาดระดับชั้นรันไทม์",
      errorLocationText: "ผิดพลาดที่ตำแหน่งคำนวณโดเมนทางคูณ (squareRoot() บรรทัดที่ 67) ส่งอินพุตไม่ได้สัดส่วน",
      connections: [
        { fromId: "stack-arg-squareRoot-value", toId: "heap-block-0x11D0", label: "ตัวแปรอินพุต value (-9.0) -> heap (negative_input)", stroke: "#ef4444", marker: "arrow-red" }
      ],
      stack: [
        {
          name: "squareRoot(value)",
          line: 67,
          args: { value: "-9.0" },
          isErrorFrame: true,
          instructionPointer: "0x401C92 (SQRT RDX)"
        },
        {
          name: "solveQuadratic(a, b, c)",
          line: 145,
          args: { a: "1.0", b: "4.0", c: "13.0" },
          instructionPointer: "0x401D1A"
        },
        {
          name: "main()",
          line: 20,
          args: { args: "[]" },
          instructionPointer: "0x401050"
        }
      ],
      heap: [
        { address: "0x10A0", name: "math_ctx", type: "object", value: "{\"mode\": \"REAL_ONLY\"}", status: "active", sizeBytes: 48 },
        { address: "0x10D0", name: "unassigned_block", type: "void*", value: "NULL", status: "free", sizeBytes: 256 },
        { address: "0x11D0", name: "negative_input", type: "double", value: "-9.0", status: "error", sizeBytes: 8, referencedBy: "value" }
      ]
    },
    overflow: {
      description: "ความล้มเหลวของการ Stack ล้นพื้นที่ (Stack Overflow) เกิดจากการเรียกฟังก์ชันซ้อนกลับตัวเองไม่รู้สิ้นสุด (Infinite Recursion) ทุกครั้งที่เรียก ฟังก์ชันจะจองหน่วยความจำเพื่อเก็บค่าสแต็กตัวใหม่สะสมเรื่อยๆ จนกระทั่งสแต็กพุ่งชนกับขีดจำกัดหน่วยส่วนกลางของคอมพิวเตอร์",
      errorLocationText: "พบข้อผิดพลาดรุนแรงระดับเมโมรี่ Call Stack ล้นขีดจำกัด (Exhausted) ทับซ้อนเกินกว่า 4,096 ลำดับชั้น",
      connections: [
        { fromId: "stack-arg-nthFibonacci-prev", toId: "heap-block-0x2050", label: "ตัวอ้างอิงลำดับก่อน prev -> heap (massive_string_buffer)", stroke: "#ef4444", marker: "arrow-red" }
      ],
      stack: [
        {
          name: "nthFibonacci(n = 100)",
          line: 19,
          args: { n: "100", prev: "3.54e+21" },
          isErrorFrame: true,
          instructionPointer: "0x401E45 (ADD RAX, R8)"
        },
        {
          name: "nthFibonacci(n = 99)",
          line: 19,
          args: { n: "99", prev: "2.18e+21" },
          isErrorFrame: true,
          instructionPointer: "0x401E45"
        },
        {
          name: "[... RECURSIVE OVERFLOW SINK ...]",
          line: 19,
          args: { depth: "4,096 frames limit", memoryState: "STACK CRASHED" },
          isErrorFrame: true,
          instructionPointer: "0x000000 (SP/BP Collision)"
        },
        {
          name: "runComputation()",
          line: 88,
          args: {},
          instructionPointer: "0x401F05"
        },
        {
          name: "main()",
          line: 25,
          args: { args: "[]" },
          instructionPointer: "0x401050"
        }
      ],
      heap: [
        { address: "0x2050", name: "massive_string_buffer", type: "char[]", value: "\"A\" * 50,000,000 (Overflow Limit Request)", status: "overrun", sizeBytes: 50000000 },
        { address: "0x5010", name: "system_memory_limit", type: "hardware_bound", value: "MAX_LIMIT_REACHED", status: "error", sizeBytes: 0 },
        { address: "0x8000", name: "free_space", type: "available", value: "0x00000000", status: "free", sizeBytes: 1048576 }
      ]
    }
  };

  const defaultHealthyMemory: MemoryState = {
    description: "สถานะหน่วยความจำปกติ มีการจัดสรรค่าพื้นที่อย่างเป็นลำดับขั้น ตัวชี้คำสั่งเคลื่อนไหวราบรื่น สแต็กและฮีปทำงานอิสระโดยไม่กระทำตำแหน่งที่ละเมิดกฎการประมวลผล",
    errorLocationText: "แอปพลิเคชันเสถียรปกติ ไม่พบการชนหรือล้นของข้อมูลหน่วยความจำ",
    connections: [
      { fromId: "stack-arg-waitForInput-status", toId: "heap-block-0x10A0", label: "ตัวแปร status (\"READY\") -> heap (user_profile)", stroke: "#10b981", marker: "arrow-emerald" }
    ],
    stack: [
      {
        name: "waitForInput()",
        line: 301,
        args: { status: "\"READY\"" },
        instructionPointer: "0x400A1F (LOOP)"
      },
      {
        name: "main()",
        line: 10,
        args: { args: "[]" },
        instructionPointer: "0x400050"
      }
    ],
    heap: [
      { address: "0x10A0", name: "user_profile", type: "object", value: "{\"name\": \"Guest\", \"role\": \"student\"}", status: "active", sizeBytes: 64, referencedBy: "userPtr" },
      { address: "0x10E0", name: "theme_settings", type: "struct", value: "{\"dark\": false}", status: "active", sizeBytes: 16 },
      { address: "0x1100", name: "available_buffer", type: "void*", value: "NULL", status: "free", sizeBytes: 1024 }
    ]
  };

  const currentMemState = activeError ? memoryStates[activeError] : defaultHealthyMemory;

  const [hoveredStackArg, setHoveredStackArg] = useState<string | null>(null);
  const [hoveredHeapBlock, setHoveredHeapBlock] = useState<string | null>(null);
  const [tooltipData, setTooltipData] = useState<{
    type: 'stack' | 'heap';
    title: string;
    address: string;
    sizeBytes: string;
    dataType: string;
    details: string;
    status?: string;
    x: number;
    y: number;
    frameIndex?: number;
    line?: number;
    instPtr?: string;
    argsCount?: number;
    rawSize?: number;
    refCount?: string;
  } | null>(null);

  const handleMouseMove = (e: React.MouseEvent, type: 'stack' | 'heap', item: any, indexOrAddr: any) => {
    if (!visualizerRef.current) return;
    const rect = visualizerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (type === 'stack') {
      const idx = typeof indexOrAddr === 'number' ? indexOrAddr : 0;
      const virtualAddr = "0x7FFD" + (0x040A5E00 - idx * 128).toString(16).toUpperCase();
      const argsLength = Object.keys(item.args || {}).length;
      const size = 64 + (argsLength * 8); // 8 bytes per local + overhead
      setTooltipData({
        type: 'stack',
        title: item.name,
        address: virtualAddr,
        sizeBytes: `${size} Bytes (Aligned)`,
        dataType: "Call Stack Activation Record",
        details: `กรอบข้อมูลตัวแปรภายในฟังก์ชัน (Stack Frame) เก็บตำแหน่งคำสั่งกลับและการจองพื้นที่ใช้สอยใน CPU`,
        frameIndex: idx,
        line: item.line,
        instPtr: item.instructionPointer,
        argsCount: argsLength,
        x,
        y
      });
    } else {
      const sizeText = item.sizeBytes > 0 
        ? `${item.sizeBytes.toLocaleString()} Bytes` 
        : 'Hardware Bound / Unbounded';
      
      let details = `หน่วยความจำประเภทกองหลัก (Heap) จัดเก็บข้อมูลอ็อบเจกต์หรืออาเรย์ที่มีขนาดแปรผันแบบรันไทม์`;
      if (item.status === 'error') {
        details = `หน่วยความจำประเภทข้อยกเว้นทางคณิตศาสตร์หรือลิมิตจำกัดฮาร์ดแวร์ที่ไม่สามารถปรับขนาดได้`;
      } else if (item.status === 'overrun') {
        details = `เนื้อที่เกิดความล้มเหลวแบบบัฟเฟอร์ล้น (Out of bounds) บุกรุกข้ามขอบปลอดภัยของแอปพลิเคชัน`;
      } else if (item.status === 'free') {
        details = `หน่วยความจำที่ถูกเก็บประจุคืนสู่สารระบบ (Deallocated) ว่างเปล่าสำหรับการจองเรียกซ้ำกระบวนการ`;
      }

      setTooltipData({
        type: 'heap',
        title: item.name,
        address: item.address,
        sizeBytes: sizeText,
        dataType: `Heap Block Object (${item.type})`,
        details,
        status: item.status,
        rawSize: item.sizeBytes,
        refCount: item.referencedBy,
        x,
        y
      });
    }
  };

  const [pointerLines, setPointerLines] = useState<{ x1: number; y1: number; x2: number; y2: number; stroke: string; marker: string; label: string; fromId: string; toId: string }[]>([]);
  const visualizerRef = React.useRef<HTMLDivElement>(null);

  const getFrameIdToken = (fullName: string) => {
    return fullName.split('(')[0].trim().replace(/[^a-zA-Z0-9-_]/g, '');
  };

  const updateLines = () => {
    if (!visualizerRef.current) return;
    const containerRect = visualizerRef.current.getBoundingClientRect();
    const currentConnections = activeError 
      ? memoryStates[activeError]?.connections 
      : defaultHealthyMemory.connections;

    if (!currentConnections) {
      setPointerLines([]);
      return;
    }

    const lines = currentConnections.map(conn => {
      const fromEl = document.getElementById(conn.fromId);
      const toEl = document.getElementById(conn.toId);
      if (fromEl && toEl) {
        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        const isDesktop = toRect.left > fromRect.right;
        
        const x1 = isDesktop 
          ? (fromRect.right - containerRect.left) 
          : ((fromRect.left + fromRect.right) / 2 - containerRect.left);
        const y1 = isDesktop 
          ? ((fromRect.top + fromRect.bottom) / 2 - containerRect.top) 
          : (fromRect.bottom - containerRect.top);

        const x2 = isDesktop 
          ? (toRect.left - containerRect.left) 
          : ((toRect.left + toRect.right) / 2 - containerRect.left);
        const y2 = isDesktop 
          ? ((toRect.top + toRect.bottom) / 2 - containerRect.top) 
          : (toRect.top - containerRect.top);

        return { 
          x1, 
          y1, 
          x2, 
          y2, 
          stroke: conn.stroke, 
          marker: conn.marker, 
          label: conn.label,
          fromId: conn.fromId,
          toId: conn.toId
        };
      }
      return null;
    }).filter((line): line is NonNullable<typeof line> => line !== null);

    setPointerLines(lines);
  };

  React.useEffect(() => {
    updateLines();
    const timeouts = [50, 100, 200, 300, 500, 800].map(delay => 
      setTimeout(updateLines, delay)
    );

    const handleResize = () => {
      updateLines();
    };
    window.addEventListener('resize', handleResize);

    let resizeObserver: ResizeObserver | null = null;
    if (visualizerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateLines();
      });
      resizeObserver.observe(visualizerRef.current);
    }

    return () => {
      timeouts.forEach(clearTimeout);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [activeError]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-4">Runtime & Errors</h2>
        <p className="text-slate-600 mb-8">ข้อผิดพลาดรันไทม์ (Runtime Errors) ถูกตรวจพบระหว่างการประมวลผลโปรแกรม แตกต่างจาก Compile-time errors ที่พบก่อนเริ่มทำงาน</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <AlertTriangle className="text-amber-500" />
            ตัวอย่างข้อผิดพลาดที่พบบ่อย
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {errorTypes.map((err) => (
              <button
                id={`btn-error-${err.id}`}
                key={err.id}
                onClick={() => setActiveError(err.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeError === err.id 
                    ? 'border-red-500 bg-red-50 ring-2 ring-red-200' 
                    : 'border-slate-100 hover:border-slate-200 bg-white'
                }`}
              >
                <div className="font-bold mb-1">{err.name}</div>
                <div className="text-sm text-slate-500">{err.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Monitor className="text-blue-500" />
            Exception Handling
          </h3>
          <Card className="flex-1 bg-slate-900 border-none text-slate-300 font-mono text-sm leading-relaxed overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-8 bg-slate-800 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-slate-500 uppercase font-sans font-bold">Runtime Logs</span>
            </div>
            <div className="pt-10 p-4 space-y-2">
              {activeError ? (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-2"
                >
                  <p className="text-red-400 font-bold">[CRITICAL] Run-time exception at 0x401A2B</p>
                  <p className="text-white">&gt; Type: {errorTypes.find(e => e.id === activeError)?.name}</p>
                  <p className="text-slate-500">&gt; stack trace captured...</p>
                  <p className="text-green-400 font-bold">&gt; Exception Handling: Catching error...</p>
                  <p className="text-blue-400">&gt; Solution: Applying structured exception recovery 01.</p>
                  <p className="text-slate-500 animate-pulse">_</p>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-48 opacity-40">
                  <Terminal className="mb-2" />
                  <p>Wait for runtime events...</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* --- ส่วนแสดงผลจำลองสถานะ Stack & Heap ของโปรแกรม --- */}
      <div className="mt-8 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {/* Header Bar */}
        <div className="p-5 border-b border-slate-800 bg-slate-900 bg-opacity-70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${activeError ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
              <Activity size={20} className={activeError ? 'animate-pulse' : ''} />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                เครื่องจำลองวิเคราะห์หน่วยความจำหน่วยจำลอง (Stack & Heap Memory Visualizer)
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">วิจัยและทำความเข้าใจความเคลื่อนไหวระลอกความจำขณะประมวลผลคำสั่งชุดควบคุม</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-between">
            <span className={`text-xs px-3 py-1 bg-slate-800 font-mono font-bold rounded-full ${activeError ? 'text-red-400' : 'text-green-400'}`}>
              Status: {activeError ? '🔥 FAULT STATE' : '🟢 RUNNING/NORMAL'}
            </span>
            {activeError && (
              <button
                id="btn-clear-error-visuals"
                onClick={() => setActiveError(null)}
                className="text-xs bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <RefreshCcw size={12} />
                รีเซ็ตหน่วยความจำ
              </button>
            )}
          </div>
        </div>

        {/* Visual Map Content */}
        <div ref={visualizerRef} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-950 text-slate-100 relative overflow-visible">
          {/* SVG Overlay for Connections */}
          <svg className="absolute inset-0 pointer-events-none w-full h-full z-10 overflow-visible">
            <defs>
              <marker
                id="marker-arrow-red"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444" />
              </marker>
              <marker
                id="marker-arrow-blue"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6" />
              </marker>
              <marker
                id="marker-arrow-emerald"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
              </marker>
              <marker
                id="marker-arrow-amber"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
              </marker>
            </defs>
            {pointerLines.map((line, idx) => {
              const isHighlit = hoveredStackArg === line.fromId || hoveredHeapBlock === line.toId;
              const markerId = `marker-${line.marker}`;
              
              const dx = Math.abs(line.x2 - line.x1);
              const isDesktopOrientation = line.x2 > line.x1;
              const controlOffset = Math.min(dx / 1.8, 120);

              const pathD = isDesktopOrientation
                ? `M ${line.x1} ${line.y1} C ${line.x1 + controlOffset} ${line.y1}, ${line.x2 - controlOffset} ${line.y2}, ${line.x2} ${line.y2}`
                : `M ${line.x1} ${line.y1} C ${line.x1} ${line.y1 + 40}, ${line.x2} ${line.y2 - 40}, ${line.x2} ${line.y2}`;

              return (
                <g key={idx}>
                  {/* Outer glowing path */}
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={line.stroke}
                    strokeWidth={isHighlit ? 7 : 3}
                    opacity={isHighlit ? 0.45 : 0.15}
                    className="transition-all duration-200"
                  />
                  {/* Core pointer path */}
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={line.stroke}
                    strokeWidth={isHighlit ? 2.5 : 1.5}
                    opacity={isHighlit ? 1 : 0.65}
                    markerEnd={`url(#${markerId})`}
                    strokeDasharray={isHighlit ? "8 4" : "4 4"}
                    className="transition-all duration-200"
                  />
                  {/* Dynamic interactive tooltip on connection midpoint */}
                  {isHighlit && (
                    <foreignObject
                      x={(line.x1 + line.x2) / 2 - 120}
                      y={(line.y1 + line.y2) / 2 - 12}
                      width="240"
                      height="24"
                      className="overflow-visible pointer-events-none"
                    >
                      <div className="bg-slate-900 border border-slate-700 text-[10px] text-slate-200 px-2 py-0.5 rounded shadow-xl text-center transform -translate-y-1/2 font-sans truncate">
                        🔗 {line.label}
                      </div>
                    </foreignObject>
                  )}
                </g>
              );
            })}
          </svg>
          
          {/* 1. Call Stack Section */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-400 tracking-wider uppercase flex items-center gap-2">
                <Layers size={14} className="text-blue-400" />
                Call Stack (กองซ้อนคำสั่งทำงาน)
              </h4>
              <span className="font-mono text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                LIFO Stack Space
              </span>
            </div>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {currentMemState.stack.map((frame, index) => (
                  <motion.div
                    key={`${frame.name}-${index}`}
                    onMouseMove={(e) => handleMouseMove(e, 'stack', frame, index)}
                    onMouseLeave={() => setTooltipData(null)}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`rounded-xl border p-4 transition-all duration-200 font-sans cursor-pointer relative hover:border-blue-500 hover:ring-2 hover:ring-blue-500/10 ${
                      frame.isErrorFrame 
                        ? 'border-red-500 bg-red-950/20 text-red-200 shadow-md shadow-red-950/30' 
                        : 'border-slate-800 bg-slate-900/40 text-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-slate-500 bg-slate-950 px-1.5 py-0.5 rounded">
                          Frame {index}
                        </span>
                        <div className="font-bold text-sm text-slate-100 font-mono">{frame.name}</div>
                      </div>
                      <span className="font-mono text-[11px] text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded shrink-0">
                        Line {frame.line}
                      </span>
                    </div>

                    {/* Instruction Pointer details */}
                    <div className="mt-2 flex items-center gap-1 text-[11px] font-mono text-slate-400">
                      <span className="text-slate-500">Instruction Ptr (IP):</span>
                      <span className={frame.isErrorFrame ? 'text-red-400 font-bold' : 'text-blue-400'}>
                        {frame.instructionPointer}
                      </span>
                    </div>

                    {/* Local Scope Variables inside Stack Frame */}
                    {Object.keys(frame.args).length > 0 && (
                      <div className="mt-3 border-t border-slate-800 pt-2.5 space-y-1.5">
                        <div className="text-[10px] font-black uppercase text-slate-500 tracking-wider">Local Scoped Variables:</div>
                        <div className="space-y-1">
                          {Object.entries(frame.args).map(([key, val]) => {
                            const argId = `stack-arg-${getFrameIdToken(frame.name)}-${key}`;
                            const isConnectedAndHovered = hoveredStackArg === argId;
                            return (
                              <div 
                                id={argId}
                                key={key} 
                                onMouseEnter={() => setHoveredStackArg(argId)}
                                onMouseLeave={() => setHoveredStackArg(null)}
                                className={`flex justify-between items-center text-xs font-mono bg-slate-950 px-2 py-1 rounded transition-all cursor-pointer border ${
                                  isConnectedAndHovered 
                                    ? 'border-indigo-500 bg-indigo-950/20 text-indigo-200 shadow-md shadow-indigo-950/30' 
                                    : 'border-transparent hover:border-slate-800 hover:bg-slate-900/50'
                                }`}
                              >
                                <span className="text-slate-400 flex items-center gap-1">
                                  <span className="text-[10px] text-indigo-500">🔗</span> {key}
                                </span>
                                <span className={frame.isErrorFrame ? "text-red-400 font-semibold" : "text-emerald-400"}>
                                  {val}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {frame.isErrorFrame && (
                      <div className="mt-2 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-2 flex items-center gap-1.5">
                        <AlertTriangle size={14} className="shrink-0 animate-bounce" />
                        <span>ล้มเหลวจุดคำสั่งประมวลผล (Memory Fault Location)</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Call Stack Pointer direction text */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 font-mono py-1 rounded border border-dashed border-slate-800">
              <ArrowDown size={14} className="animate-bounce" />
              <span>Stack growth direction (High Address -&gt; Low Address)</span>
            </div>
          </div>

          {/* 2. Dynamic Heap Memory Section */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-400 tracking-wider uppercase flex items-center gap-2">
                <HardDrive size={14} className="text-indigo-400" />
                Dynamic Heap Memory (สระเก็บหน่วยความจำฮีป)
              </h4>
              <span className="font-mono text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                Object Allocation
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {currentMemState.heap.map((block) => (
                  <motion.div
                    id={`heap-block-${block.address}`}
                    key={block.address}
                    onMouseEnter={() => setHoveredHeapBlock(`heap-block-${block.address}`)}
                    onMouseLeave={() => {
                      setHoveredHeapBlock(null);
                      setTooltipData(null);
                    }}
                    onMouseMove={(e) => handleMouseMove(e, 'heap', block, block.address)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                      hoveredHeapBlock === `heap-block-${block.address}`
                        ? 'border-indigo-400 ring-2 ring-indigo-500/20 shadow-lg'
                        : block.status === 'error'
                        ? 'border-red-500 bg-red-950/20 text-red-200 ring-1 ring-red-500/20 shadow-md shadow-red-950/10'
                        : block.status === 'overrun'
                        ? 'border-amber-500 bg-amber-950/20 text-amber-200 ring-1 ring-amber-500/20 animate-pulse'
                        : block.status === 'free'
                        ? 'border-slate-900 bg-slate-900/20 text-slate-500'
                        : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-200 hover:border-emerald-500/40'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="font-mono text-xs font-bold text-slate-100 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                        {block.address}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {block.sizeBytes > 0 ? `${block.sizeBytes} Bytes` : 'Hardware Max'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="font-sans text-xs">
                          <span className="text-slate-400 text-[10px] block font-semibold uppercase tracking-wider">Variable & Type:</span>
                          <span className="font-mono font-bold text-slate-200">{block.name} </span>
                          <span className="font-mono text-[10px] text-slate-500">({block.type})</span>
                        </div>

                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-black font-mono uppercase ${
                          block.status === 'error' ? 'bg-red-500/20 text-red-400' :
                          block.status === 'overrun' ? 'bg-amber-500/20 text-amber-400' :
                          block.status === 'free' ? 'bg-slate-800 text-slate-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {block.status}
                        </span>
                      </div>

                      <div className="bg-slate-950 p-2 rounded text-xs font-mono border border-slate-900/80 max-h-[80px] overflow-y-auto overflow-x-hidden text-slate-300 break-all leading-normal">
                        <span className="text-slate-500 block text-[9px] uppercase font-bold mb-0.5">Value Segment:</span>
                        {block.value}
                      </div>

                      {block.referencedBy && (
                        <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-blue-400 font-semibold">
                          <span className="bg-blue-950 px-1 rounded text-[9px]">Pointer Connection</span>
                          <span>🔗 Referenced by: <span className="font-mono underline">{block.referencedBy}</span></span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {tooltipData && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.1 }}
              style={{
                position: 'absolute',
                left: tooltipData.x + 300 > (visualizerRef.current?.getBoundingClientRect().width || 1200) 
                  ? tooltipData.x - 300 
                  : tooltipData.x + 15,
                top: tooltipData.y + 15,
              }}
              className="z-50 pointer-events-none w-72 backdrop-blur-md bg-slate-950/95 border border-slate-700/80 rounded-xl p-4 shadow-2xl font-sans text-xs text-slate-200 select-none space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded font-mono ${
                  tooltipData.type === 'stack' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                }`}>
                  {tooltipData.type === 'stack' ? '💾 Stack Segment' : '📦 Heap Segment'}
                </span>
                <span className="font-mono text-[10px] text-slate-300 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md font-bold">
                  {tooltipData.sizeBytes}
                </span>
              </div>

              <div className="space-y-2 border-b border-slate-800/80 pb-3 font-sans">
                <div className="font-bold text-slate-100 flex items-center gap-2 text-sm">
                  <span className={`w-2 h-2 rounded-full ${tooltipData.type === 'stack' ? 'bg-blue-400 animate-pulse' : 'bg-indigo-400 animate-pulse'}`}></span>
                  {tooltipData.title}
                </div>
                
                <div className="space-y-1 bg-slate-900/60 p-2 rounded-lg border border-slate-800/40 font-mono text-[11px]">
                  <div className="flex justify-between text-slate-400">
                    <span>แอดเดรส (Hex):</span>
                    <span className="text-yellow-400 font-bold">{tooltipData.address}</span>
                  </div>
                  {tooltipData.type === 'stack' ? (
                    <>
                      <div className="flex justify-between text-slate-400">
                        <span>คำสั่งเครื่อง (IP):</span>
                        <span className="text-blue-400">{tooltipData.instPtr}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>ตำแหน่งบรรทัด:</span>
                        <span className="text-emerald-400 font-semibold">Line {tooltipData.line}</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>จำนวนตัวแปร:</span>
                        <span className="text-indigo-400">{tooltipData.argsCount} Locals</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between text-slate-400">
                        <span>ชนิดข้อมูลหลัก:</span>
                        <span className="text-slate-300 font-medium">{tooltipData.dataType}</span>
                      </div>
                      {tooltipData.status && (
                        <div className="flex justify-between text-slate-400">
                          <span>สถานะบล็อก:</span>
                          <span className={`uppercase font-black ${
                            tooltipData.status === 'error' ? 'text-red-400 animate-pulse' :
                            tooltipData.status === 'overrun' ? 'text-amber-400 animate-pulse' :
                            tooltipData.status === 'free' ? 'text-slate-500' : 'text-emerald-400'
                          }`}>{tooltipData.status}</span>
                        </div>
                      )}
                      {tooltipData.refCount && (
                        <div className="flex justify-between text-slate-400">
                          <span>อ้างอิงผ่านตัวชี้:</span>
                          <span className="text-cyan-400 font-semibold underline">{tooltipData.refCount}</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-400 bg-slate-900/40 p-2 rounded border border-slate-900/60">
                {tooltipData.details}
              </p>
              
              <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                <span>🔬 hardware telemetry</span>
                <span>Active</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Diagnostic Insight Board */}
        <div className="p-5 border-t border-slate-800 bg-slate-900 bg-opacity-40 text-slate-300 font-sans">
          <div className="flex items-start gap-3">
            <Info className="text-indigo-400 shrink-0 mt-0.5" size={18} />
            <div>
              <div className="text-xs font-black text-indigo-400 uppercase tracking-wider mb-1">
                รายงานสรุปเหตุการณ์รันไทม์ (Runtime Insight Reports)
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {currentMemState.description}
              </p>
              <div className="mt-2.5 text-xs text-red-400 font-mono font-bold flex items-center gap-1">
                <span>📍 ตำแหน่งเกิดจุดขัดข้อง: </span>
                <span className="underline">{currentMemState.errorLocationText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Card className="bg-purple-50 border-purple-100">
          <h4 className="font-bold text-purple-900 mb-2">Platform Independence</h4>
          <p className="text-sm text-purple-800 leading-relaxed">
            รันไทม์ไลบรารีช่วยแยกไฟล์ปฏิบัติการออกจากการจัดการฮาร์ดแวร์โดยตรง ทำให้โปรแกรมสามารถทำงานข้ามระบบได้อย่างราบรื่น
          </p>
        </Card>
        <Card className="bg-indigo-50 border-indigo-100">
          <h4 className="font-bold text-indigo-900 mb-2">Debugging</h4>
          <p className="text-sm text-indigo-800 leading-relaxed">
            ข้อบกพร่องบางอย่าง เช่น Logic Error ค้นพบได้เฉพาะในตอนรันไทม์เท่านั้น จึงจำเป็นต้องทดสอบในสภาพแวดล้อมที่เหมือนผู้ใช้งานจริง
          </p>
        </Card>
      </div>
    </div>
  );
};

const EnvironmentsSection = () => (
  <div className="space-y-8">
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-4">Execution Environments</h2>
      <p className="text-slate-600">บริบทที่โปรแกรมทำงาน ตั้งแต่ระดับฮาร์ดแวร์ไปจนถึงเลเยอร์จำลองระดับสูง</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <Cpu size={24} />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Host-Native</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              การควบคุมคอมพิวเตอร์ผ่านคำสั่งของ CPU โดยตรง (Machine Code) เป็นสถานการณ์ทั่วไปที่สุด
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
            <RefreshCcw size={24} />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Context Switching</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              ฟีเจอร์ของ OS ที่รองรับการประมวลผลพร้อมกันหลายโปรแกรม โดย OS จะบันทึกและกู้คืนบริบท (Context) เช่น Registers และ Stack
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
            <Layers size={24} />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Runtime System</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              เลเยอร์ซอฟต์แวร์ที่ให้บริการ เช่น การจัดการหน่วยความจำ (Garbage Collection), Threading และการเข้าถึง OS
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-2xl">
            <Box size={24} />
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Virtual Machine (VM)</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              จำลองฮาร์ดแวร์หรือคอมพิวเตอร์ทั้งเครื่องผ่านเลเยอร์ซอฟต์แวร์ เพื่อความเป็นอิสระและความปลอดภัย
            </p>
          </div>
        </div>
      </Card>
    </div>

    <div className="relative p-8 rounded-3xl bg-slate-100 border border-slate-200 overflow-hidden">
      <h4 className="font-bold mb-4 flex items-center gap-2">
        <Monitor className="text-slate-600" />
        Vrtualization vs Emulation
      </h4>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-6">
        <div className="space-y-4">
          <div className="font-bold text-sm text-slate-500 uppercase">Virtualization</div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            เลเยอร์บางเฉียบ ประสิทธิภาพสูง แต่ถูกจำกัดโดยเทคโนโลยีของเครื่องโฮสต์ (Host)
          </div>
          <div className="flex flex-col gap-1 items-center">
            <div className="w-0.5 h-6 bg-slate-300" />
            <div className="w-full h-8 bg-blue-500 rounded-lg text-white text-[10px] flex items-center justify-center">GUEST OS</div>
            <div className="w-full h-8 bg-blue-600 rounded-lg text-white text-[10px] flex items-center justify-center">HYPERVISOR</div>
            <div className="w-full h-8 bg-slate-800 rounded-lg text-white text-[10px] flex items-center justify-center uppercase">HOST Hardware</div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="font-bold text-sm text-slate-500 uppercase">Emulation</div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            เลเยอร์ซอฟต์แวร์ที่หนา สามารถรันโปรแกรมข้ามสถาปัตยกรรมได้ (เช่น รันรหัส ARM บน x86)
          </div>
          <div className="flex flex-col gap-1 items-center">
            <div className="w-0.5 h-6 bg-slate-300" />
            <div className="w-full h-8 bg-amber-500 rounded-lg text-white text-[10px] flex items-center justify-center">GUEST APP</div>
            <div className="w-full h-12 bg-amber-600 rounded-lg text-white text-[10px] flex items-center justify-center uppercase font-bold text-center leading-none">EMULATION LAYER<br/>(Heavy Software)</div>
            <div className="w-full h-8 bg-slate-800 rounded-lg text-white text-[10px] flex items-center justify-center uppercase">HOST Architecture</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('intro');

  const renderContent = () => {
    switch (activeSection) {
      case 'intro': return <IntroSection />;
      case 'cycle': return <InstructionCycle />;
      case 'errors': return <RuntimeSection />;
      case 'environments': return <EnvironmentsSection />;
      default: return <IntroSection />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-1 uppercase tracking-wider text-xs">
              <Code2 size={16} />
              Educational Exploration
            </div>
            <h1 className="text-2xl font-black">Execution Insights</h1>
          </div>
          <div className="flex items-center gap-4 bg-white p-1 rounded-2xl shadow-sm border border-slate-100">
            <div className="px-4 py-2 text-xs font-bold text-slate-500 uppercase">Process Mode: <span className="text-green-600">Active</span></div>
            <div className="h-6 w-px bg-slate-200" />
            <a 
              href="https://github.com" 
              className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors uppercase"
            >
              References
            </a>
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-8 space-y-2">
              <SidebarItem 
                icon={Info} 
                label="บทนำและนิยาม" 
                active={activeSection === 'intro'} 
                onClick={() => setActiveSection('intro')} 
              />
              <SidebarItem 
                icon={RefreshCcw} 
                label="รอบคำสั่ง (Cycle)" 
                active={activeSection === 'cycle'} 
                onClick={() => setActiveSection('cycle')} 
              />
              <SidebarItem 
                icon={AlertTriangle} 
                label="รันไทม์และข้อผิดพลาด" 
                active={activeSection === 'errors'} 
                onClick={() => setActiveSection('errors')} 
              />
              <SidebarItem 
                icon={Layers} 
                label="สภาพแวดล้อมรันไทม์" 
                active={activeSection === 'environments'} 
                onClick={() => setActiveSection('environments')} 
              />

              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="p-4 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl text-white shadow-lg overflow-hidden relative">
                   <div className="relative z-10">
                     <p className="text-[10px] font-bold uppercase opacity-70 mb-1">Status</p>
                     <p className="text-sm font-bold">System Running</p>
                     <p className="text-[10px] opacity-80 mt-2 leading-relaxed">ข้อมูลอ้างอิงจากการศึกษาเรื่องสถาปัตยกรรมคอมพิวเตอร์และการประมวลผล</p>
                   </div>
                   <Zap size={60} className="absolute -bottom-4 -right-4 opacity-20" />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
            
            {/* Footer */}
            <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between gap-4 text-slate-500 text-xs font-medium">
              <p>&copy; 2026 Computing Fundamentals Insight</p>
              <div className="flex gap-6">
                <span className="flex items-center gap-1"><Cpu size={12}/> x86-64 Emulation</span>
                <span className="flex items-center gap-1"><Terminal size={12}/> v1.0.4-stable</span>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
