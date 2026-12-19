import { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import MathText from './MathText';

type CalcTab = 'pert' | 'evm' | 'aon' | 'crash' | 'fmea';

// Accurate standard normal CDF (Abramowitz & Stegun 7.1.26)
function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}

// Accurate inverse normal CDF (Peter Acklam approximation)
function normInvCdf(p: number): number {
  if (p <= 0 || p >= 1) return NaN;
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const plow = 0.02425;
  const phigh = 1 - plow;
  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= phigh) {
    const q = p - 0.5;
    const r = q * q;
    return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

interface CpmRow {
  id: string;
  preds: string;
  dur: number;
}

interface CrashRow {
  id: string;
  tNorm: number;
  tCrash: number;
  cNorm: number;
  cCrash: number;
}

function computeCpm(rows: CpmRow[]) {
  const clean = rows.filter((r) => r.id.trim());
  const byId = new Map(clean.map((r) => [r.id.trim(), { ...r, id: r.id.trim(), predList: r.preds.split(',').map((s) => s.trim()).filter(Boolean) }]));
  const succs = new Map<string, string[]>();
  for (const k of byId.keys()) succs.set(k, []);
  for (const r of byId.values()) {
    for (const p of r.predList) {
      if (!byId.has(p)) return { error: `Không tìm thấy công tác trước "${p}" của ${r.id}.` };
      succs.get(p)!.push(r.id);
    }
  }
  const order: string[] = [];
  const rem = new Set(byId.keys());
  while (rem.size > 0) {
    const ready = Array.from(rem).filter((k) => byId.get(k)!.predList.every((p) => !rem.has(p)));
    if (ready.length === 0) return { error: 'Phát hiện vòng lặp kín trong sơ đồ mạng!' };
    for (const k of ready) {
      order.push(k);
      rem.delete(k);
    }
  }
  const es: Record<string, number> = {};
  const ef: Record<string, number> = {};
  for (const k of order) {
    const ps = byId.get(k)!.predList;
    es[k] = ps.length ? Math.max(...ps.map((p) => ef[p])) : 0;
    ef[k] = es[k] + (Number.isFinite(byId.get(k)!.dur) ? byId.get(k)!.dur : 0);
  }
  const projDur = Math.max(0, ...Object.values(ef));
  const ls: Record<string, number> = {};
  const lf: Record<string, number> = {};
  for (const k of [...order].reverse()) {
    const ss = succs.get(k)!;
    lf[k] = ss.length ? Math.min(...ss.map((s) => ls[s])) : projDur;
    ls[k] = lf[k] - byId.get(k)!.dur;
  }
  const nodes = order.map((k) => {
    const ss = succs.get(k)!;
    const tf = ls[k] - es[k];
    const ff = ss.length ? Math.min(...ss.map((s) => es[s])) - ef[k] : projDur - ef[k];
    return { id: k, dur: byId.get(k)!.dur, es: es[k], ef: ef[k], ls: ls[k], lf: lf[k], tf, ff, crit: Math.abs(tf) < 1e-9 };
  });
  const critList = nodes.filter((n) => n.crit).map((n) => n.id);
  return { nodes, projDur, critList };
}

export function QuickCalculator() {
  const [tab, setTab] = useState<CalcTab>('pert');

  // PERT state
  const [te, setTe] = useState('22');
  const [varSum, setVarSum] = useState('2.3333');
  const [targetD, setTargetD] = useState('21');
  const [targetP, setTargetP] = useState('90');
  const [actA, setActA] = useState('2');
  const [actM, setActM] = useState('6');
  const [actB, setActB] = useState('10');

  // EVM state
  const [bac, setBac] = useState('20000');
  const [pv, setPv] = useState('7000');
  const [ac, setAc] = useState('9000');
  const [ev, setEv] = useState('7000');

  // AON state (default HK202 n=6)
  const [cpmRows, setCpmRows] = useState<CpmRow[]>([
    { id: 'A', preds: '', dur: 4 },
    { id: 'B', preds: '', dur: 6 },
    { id: 'C', preds: 'A', dur: 2 },
    { id: 'D', preds: 'B,C', dur: 3 },
    { id: 'E', preds: 'D', dur: 2 },
    { id: 'F', preds: 'D', dur: 5 },
    { id: 'G', preds: 'E', dur: 2 },
    { id: 'H', preds: 'G,F', dur: 2 },
  ]);

  // Crashing state (default Greendale HK211)
  const [crashRows, setCrashRows] = useState<CrashRow[]>([
    { id: 'A', tNorm: 3, tCrash: 3, cNorm: 3000, cCrash: 3000 },
    { id: 'B', tNorm: 3, tCrash: 2, cNorm: 2000, cCrash: 2700 },
    { id: 'C', tNorm: 4, tCrash: 2, cNorm: 1500, cCrash: 2500 },
    { id: 'D', tNorm: 5, tCrash: 4, cNorm: 2500, cCrash: 3500 },
    { id: 'E', tNorm: 4, tCrash: 2, cNorm: 1000, cCrash: 1200 },
    { id: 'F', tNorm: 4, tCrash: 2, cNorm: 3000, cCrash: 3800 },
    { id: 'G', tNorm: 6, tCrash: 4, cNorm: 6000, cCrash: 6800 },
  ]);

  // FMEA state
  const [fmeaI, setFmeaI] = useState(5);
  const [fmeaP, setFmeaP] = useState(4);
  const [fmeaD, setFmeaD] = useState(3);

  const pertRes = useMemo(() => {
    const TE = parseFloat(te) || 0;
    const V = Math.max(0, parseFloat(varSum) || 0);
    const SD = Math.sqrt(V);
    const D = parseFloat(targetD) || 0;
    const P = (parseFloat(targetP) || 50) / 100;
    const zFwd = SD > 0 ? (D - TE) / SD : NaN;
    const pFwd = Number.isFinite(zFwd) ? normCdf(zFwd) * 100 : NaN;
    const zInv = normInvCdf(P);
    const dInv = Number.isFinite(zInv) ? TE + zInv * SD : NaN;
    const a = parseFloat(actA) || 0;
    const m = parseFloat(actM) || 0;
    const b = parseFloat(actB) || 0;
    const actTe = (a + 4 * m + b) / 6;
    const actVar = Math.pow((b - a) / 6, 2);
    return { SD, zFwd, pFwd, zInv, dInv, actTe, actVar };
  }, [te, varSum, targetD, targetP, actA, actM, actB]);

  const evmRes = useMemo(() => {
    const BAC = parseFloat(bac) || 0;
    const PV = parseFloat(pv) || 0;
    const AC = parseFloat(ac) || 0;
    const EV = parseFloat(ev) || 0;
    const SV = EV - PV;
    const CV = EV - AC;
    const AV = PV - AC;
    const SPI = PV > 0 ? EV / PV : NaN;
    const CPI = AC > 0 ? EV / AC : NaN;
    const ETC = CPI > 0 ? (BAC - EV) / CPI : NaN;
    const EAC = Number.isFinite(ETC) ? AC + ETC : NaN;
    const VAC = Number.isFinite(EAC) ? BAC - EAC : NaN;
    const PCIB = BAC > 0 ? (EV / BAC) * 100 : NaN;
    const timeStatus = SV > 1e-6 ? 'Vượt tiến độ (Sớm)' : SV < -1e-6 ? 'Trễ tiến độ' : 'Đúng tiến độ';
    const costStatus = CV > 1e-6 ? 'Dưới chi phí (Tiết kiệm)' : CV < -1e-6 ? 'Vượt chi phí' : 'Đúng chi phí';
    return { SV, CV, AV, SPI, CPI, ETC, EAC, VAC, PCIB, timeStatus, costStatus };
  }, [bac, pv, ac, ev]);

  const cpmRes = useMemo(() => computeCpm(cpmRows), [cpmRows]);

  const crashSorted = useMemo(() => {
    return crashRows
      .filter((r) => r.id.trim())
      .map((r) => {
        const maxDays = r.tNorm - r.tCrash;
        const slope = maxDays > 0 ? (r.cCrash - r.cNorm) / maxDays : Infinity;
        return { ...r, maxDays, slope };
      })
      .sort((a, b) => a.slope - b.slope);
  }, [crashRows]);

  const fmeaScore = fmeaI * fmeaP * fmeaD;
  const fmeaLevel =
    fmeaScore >= 60 ? { label: 'Nghiêm trọng (Vùng Đỏ)', cls: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300' }
    : fmeaScore >= 25 ? { label: 'Trung bình cao (Vùng Vàng)', cls: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300' }
    : { label: 'Thấp (Vùng Xanh)', cls: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300' };

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100">
            5 Máy tính kiểm tra nhanh QLDA (IM1025)
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            ['pert', '1. PERT & Z-table'],
            ['evm', '2. EVM (PV/AC/EV)'],
            ['aon', '3. Sơ đồ mạng AON/CPM'],
            ['crash', '4. Crashing (Độ dốc)'],
            ['fmea', '5. Rủi ro FMEA'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                tab === id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-stone-700 dark:text-stone-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {tab === 'pert' && (
        <section className="grid lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-stone-900 dark:text-stone-100">Xác suất thuận &amp; ngược (PERT)</h3>
              <button
                type="button"
                onClick={() => { setTe('13'); setVarSum('0.5556'); setTargetD('14'); setTargetP('90'); }}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Nạp mẫu HK202
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Field label="Kỳ vọng T_E" value={te} onChange={setTe} />
              <Field label="Tổng phương sai σ² (CP)" value={varSum} onChange={setVarSum} />
              <Field label="Thời gian D (bài thuận)" value={targetD} onChange={setTargetD} />
              <Field label="Xác suất P% (bài ngược)" value={targetP} onChange={setTargetP} />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Metric label="Độ lệch chuẩn σ" value={pertRes.SD.toFixed(4)} />
              <Metric label="Bài thuận: Z" value={Number.isFinite(pertRes.zFwd) ? pertRes.zFwd.toFixed(4) : '—'} />
              <Metric label="Bài thuận: P(T ≤ D)" value={Number.isFinite(pertRes.pFwd) ? `${pertRes.pFwd.toFixed(2)}%` : '—'} highlight />
              <Metric label={`Bài ngược: D (${targetP}%)`} value={Number.isFinite(pertRes.dInv) ? `${pertRes.dInv.toFixed(2)} (Z=${pertRes.zInv.toFixed(3)})` : '—'} highlight />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h3 className="font-bold text-stone-900 dark:text-stone-100">Tính nhanh 1 công tác (a, m, b)</h3>
            <div className="grid grid-cols-3 gap-3">
              <Field label="a (lạc quan)" value={actA} onChange={setActA} />
              <Field label="m (thường gặp)" value={actM} onChange={setActM} />
              <Field label="b (bi quan)" value={actB} onChange={setActB} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Metric label="Thời gian kỳ vọng t_e" value={pertRes.actTe.toFixed(3)} highlight />
              <Metric label="Phương sai σᵢ²" value={pertRes.actVar.toFixed(4)} highlight />
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 text-xs">
              <MathText text={'$$t_e = \\frac{a + 4m + b}{6}, \\quad \\sigma_i^2 = \\left(\\frac{b - a}{6}\\right)^2, \\quad Z = \\frac{D - T_E}{\\sqrt{\\sum_{CP} \\sigma_i^2}}$$'} />
            </div>
          </div>
        </section>
      )}

      {tab === 'evm' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-stone-900 dark:text-stone-100">Máy tính EVM (Earned Value Management)</h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setBac('3380'); setPv('2280'); setAc('2400'); setEv('2005'); }}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 cursor-pointer"
              >
                Mẫu HK202 (N=4)
              </button>
              <button
                type="button"
                onClick={() => { setBac('20000'); setPv('7000'); setAc('9000'); setEv('7000'); }}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 cursor-pointer"
              >
                Mẫu HK211 (Tuần 4)
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Field label="BAC (Tổng ngân sách)" value={bac} onChange={setBac} />
            <Field label="PV (BCWS)" value={pv} onChange={setPv} />
            <Field label="AC (ACWP)" value={ac} onChange={setAc} />
            <Field label="EV (BCWP)" value={ev} onChange={setEv} />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
              Tiến độ: {evmRes.timeStatus}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
              Chi phí: {evmRes.costStatus}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <Metric label="SV = EV − PV" value={evmRes.SV.toFixed(2)} highlight />
            <Metric label="CV = EV − AC" value={evmRes.CV.toFixed(2)} highlight />
            <Metric label="AV = PV − AC" value={evmRes.AV.toFixed(2)} />
            <Metric label="SPI = EV / PV" value={Number.isFinite(evmRes.SPI) ? evmRes.SPI.toFixed(3) : '—'} highlight />
            <Metric label="CPI = EV / AC" value={Number.isFinite(evmRes.CPI) ? evmRes.CPI.toFixed(3) : '—'} highlight />
            <Metric label="ETC = (BAC−EV)/CPI" value={Number.isFinite(evmRes.ETC) ? evmRes.ETC.toFixed(2) : '—'} />
            <Metric label="EACf = AC + ETC" value={Number.isFinite(evmRes.EAC) ? evmRes.EAC.toFixed(2) : '—'} highlight />
            <Metric label="VACf = BAC − EACf" value={Number.isFinite(evmRes.VAC) ? evmRes.VAC.toFixed(2) : '—'} />
            <Metric label="PCIB = EV / BAC" value={Number.isFinite(evmRes.PCIB) ? `${evmRes.PCIB.toFixed(1)}%` : '—'} />
          </div>
        </section>
      )}

      {tab === 'aon' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-stone-900 dark:text-stone-100">Giải tự động Sơ đồ mạng AON / CPM</h3>
            <button
              type="button"
              onClick={() => setCpmRows((r) => [...r, { id: String.fromCharCode(65 + r.length), preds: '', dur: 2 }])}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm công tác
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-400">
                  <th className="py-2 text-left">Mã</th>
                  <th className="py-2 text-left">Công tác trước (cách nhau dấu phẩy)</th>
                  <th className="py-2 text-left">Thời lượng</th>
                  <th className="py-2 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {cpmRows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-1.5 pr-2">
                      <input
                        value={row.id}
                        onChange={(e) => setCpmRows((rs) => rs.map((x, j) => (j === i ? { ...x, id: e.target.value } : x)))}
                        className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100"
                      />
                    </td>
                    <td className="py-1.5 pr-2">
                      <input
                        value={row.preds}
                        onChange={(e) => setCpmRows((rs) => rs.map((x, j) => (j === i ? { ...x, preds: e.target.value } : x)))}
                        placeholder="(trống nếu đầu)"
                        className="w-full min-w-[120px] px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100"
                      />
                    </td>
                    <td className="py-1.5 pr-2">
                      <input
                        type="number"
                        value={row.dur}
                        onChange={(e) => setCpmRows((rs) => rs.map((x, j) => (j === i ? { ...x, dur: parseFloat(e.target.value) || 0 } : x)))}
                        className="w-20 px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100"
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => setCpmRows((rs) => rs.filter((_, j) => j !== i))}
                        className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {'error' in cpmRes ? (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 p-3 text-sm text-rose-800 dark:text-rose-200">
              {cpmRes.error}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-3 text-sm font-bold">
                <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Tổng thời gian T = {cpmRes.projDur}
                </span>
                <span className="px-3 py-1 rounded-lg bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                  Công tác găng: {cpmRes.critList.join(', ')}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-stone-700 dark:text-stone-200">
                      <th className="p-2 text-left">CT</th>
                      <th className="p-2">t</th>
                      <th className="p-2">ES</th>
                      <th className="p-2">EF</th>
                      <th className="p-2">LS</th>
                      <th className="p-2">LF</th>
                      <th className="p-2">TF</th>
                      <th className="p-2">FF</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cpmRes.nodes.map((n) => (
                      <tr key={n.id} className={`border-b border-slate-200 dark:border-slate-800 text-center ${n.crit ? 'bg-rose-50/70 dark:bg-rose-950/25 font-bold' : ''}`}>
                        <td className="p-2 text-left">{n.id} {n.crit ? '★' : ''}</td>
                        <td className="p-2">{n.dur}</td>
                        <td className="p-2">{n.es}</td>
                        <td className="p-2">{n.ef}</td>
                        <td className="p-2">{n.ls}</td>
                        <td className="p-2">{n.lf}</td>
                        <td className="p-2">{n.tf}</td>
                        <td className="p-2">{n.ff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {tab === 'crash' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-stone-900 dark:text-stone-100">Bảng chi phí rút ngắn đơn vị (Unit Crash Cost)</h3>
            <button
              type="button"
              onClick={() => setCrashRows((r) => [...r, { id: String.fromCharCode(65 + r.length), tNorm: 4, tCrash: 2, cNorm: 1000, cCrash: 1600 }])}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm dòng
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-stone-600 dark:text-stone-400">
                  <th className="p-2 text-left">CT</th>
                  <th className="p-2">t chuẩn</th>
                  <th className="p-2">t rút</th>
                  <th className="p-2">CP chuẩn</th>
                  <th className="p-2">CP rút</th>
                  <th className="p-2">Max rút</th>
                  <th className="p-2">Độ dốc / đv TG</th>
                </tr>
              </thead>
              <tbody>
                {crashRows.map((r, i) => {
                  const maxDays = r.tNorm - r.tCrash;
                  const slope = maxDays > 0 ? (r.cCrash - r.cNorm) / maxDays : Infinity;
                  return (
                    <tr key={i} className="border-b border-slate-100 dark:border-slate-800 text-center">
                      <td className="p-1.5 text-left">
                        <input value={r.id} onChange={(e) => setCrashRows((rs) => rs.map((x, j) => (j === i ? { ...x, id: e.target.value } : x)))} className="w-12 px-1.5 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800" />
                      </td>
                      {(['tNorm', 'tCrash', 'cNorm', 'cCrash'] as const).map((k) => (
                        <td key={k} className="p-1.5">
                          <input
                            type="number"
                            value={r[k]}
                            onChange={(e) => setCrashRows((rs) => rs.map((x, j) => (j === i ? { ...x, [k]: parseFloat(e.target.value) || 0 } : x)))}
                            className="w-20 px-1.5 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-right"
                          />
                        </td>
                      ))}
                      <td className="p-1.5 font-mono">{maxDays}</td>
                      <td className="p-1.5 font-mono font-bold text-indigo-700 dark:text-indigo-300">
                        {Number.isFinite(slope) ? `${slope.toLocaleString('en-US')}` : 'Không rút'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm">
            <strong className="text-stone-900 dark:text-stone-100">Thứ tự ưu tiên (nếu cùng nằm trên đường găng): </strong>
            {crashSorted.filter((x) => Number.isFinite(x.slope)).map((x) => `${x.id} (${x.slope})`).join(' → ')}
          </div>
        </section>
      )}

      {tab === 'fmea' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4 max-w-2xl">
          <h3 className="font-bold text-stone-900 dark:text-stone-100">Đánh giá chỉ số rủi ro FMEA (Risk Value = I × P × D)</h3>
          <div className="grid grid-cols-3 gap-4">
            <Slider label={`I (Tác động): ${fmeaI}`} value={fmeaI} onChange={setFmeaI} />
            <Slider label={`P (Tần suất): ${fmeaP}`} value={fmeaP} onChange={setFmeaP} />
            <Slider label={`D (Khó phát hiện): ${fmeaD}`} value={fmeaD} onChange={setFmeaD} />
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="text-4xl font-extrabold text-stone-900 dark:text-stone-100">{fmeaScore}</div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${fmeaLevel.cls}`}>
              {fmeaLevel.label}
            </span>
          </div>
          <div className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Điểm càng cao càng ưu tiên xử lý sớm (Giảm thiểu / Tránh / Chuyển giao). Điểm thấp (≤ 24) có thể cân nhắc Chấp nhận và theo dõi định kỳ.
            </span>
          </div>
        </section>
      )}
    </div>
  );
}

const Field: React.FC<{ label: string; value: string; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <label className="block space-y-1">
    <span className="text-xs font-semibold text-stone-600 dark:text-stone-400">{label}</span>
    <input
      type="number"
      step="any"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 rounded-lg text-sm font-mono bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 border border-slate-300 dark:border-slate-600"
    />
  </label>
);

const Metric: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className={`rounded-xl border p-3 ${highlight ? 'border-indigo-300 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/40' : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'}`}>
    <div className="text-[11px] font-medium text-stone-600 dark:text-stone-400">{label}</div>
    <div className="text-sm sm:text-base font-bold font-mono text-stone-900 dark:text-stone-100 mt-0.5">{value}</div>
  </div>
);

const Slider: React.FC<{ label: string; value: number; onChange: (v: number) => void }> = ({ label, value, onChange }) => (
  <label className="block space-y-2">
    <span className="text-xs font-semibold text-stone-700 dark:text-stone-300">{label}</span>
    <input
      type="range"
      min={1}
      max={5}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-indigo-600"
    />
  </label>
);

export default QuickCalculator;
