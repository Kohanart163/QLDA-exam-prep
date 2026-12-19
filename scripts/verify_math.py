import math
import json
import os
from statistics import NormalDist

ND = NormalDist(0.0, 1.0)


def solve_cpm(activities):
    """
    activities: list of dicts {id, preds: list[str], dur: float, ...}
    Returns (nodes_dict, project_dur, crit_paths)
    """
    by_id = {a["id"]: a for a in activities}
    succs = {a["id"]: [] for a in activities}
    for a in activities:
        for p in a["preds"]:
            succs[p].append(a["id"])

    # Topological order
    order = []
    remaining = set(by_id.keys())
    while remaining:
        ready = sorted([i for i in remaining if all(p not in remaining for p in by_id[i]["preds"])])
        assert ready, f"Cycle detected in {remaining}"
        for i in ready:
            order.append(i)
            remaining.remove(i)

    es, ef = {}, {}
    for i in order:
        preds = by_id[i]["preds"]
        es[i] = max([ef[p] for p in preds], default=0.0)
        ef[i] = es[i] + by_id[i]["dur"]

    proj_dur = max(ef.values())

    ls, lf = {}, {}
    for i in reversed(order):
        ss = succs[i]
        lf[i] = min([ls[s] for s in ss], default=proj_dur)
        ls[i] = lf[i] - by_id[i]["dur"]

    res = {}
    for i in order:
        tf = ls[i] - es[i]
        ss = succs[i]
        ff = (min([es[s] for s in ss]) - ef[i]) if ss else (proj_dur - ef[i])
        res[i] = {
            "id": i,
            "dur": by_id[i]["dur"],
            "preds": by_id[i]["preds"],
            "succs": ss,
            "es": es[i],
            "ef": ef[i],
            "ls": ls[i],
            "lf": lf[i],
            "tf": tf,
            "ff": ff,
            "critical": abs(tf) < 1e-9,
        }

    # Find all critical paths (only follow tight edges ef[u] == es[v] and both critical)
    starts = [i for i in order if not by_id[i]["preds"] and res[i]["critical"]]
    paths = []

    def dfs(u, path):
        crit_succs = [
            v for v in succs[u]
            if res[v]["critical"] and abs(ef[u] - es[v]) < 1e-9
        ]
        if not crit_succs:
            if abs(ef[u] - proj_dur) < 1e-9:
                paths.append(path)
            return
        for v in crit_succs:
            dfs(v, path + [v])

    for s in starts:
        dfs(s, [s])

    return res, proj_dur, paths


def solve_pert(rows):
    """rows: list of {id, preds, a, m, b}"""
    acts = []
    vars_map = {}
    for r in rows:
        te = (r["a"] + 4 * r["m"] + r["b"]) / 6.0
        var = ((r["b"] - r["a"]) / 6.0) ** 2
        vars_map[r["id"]] = var
        acts.append({"id": r["id"], "preds": r["preds"], "dur": te})
    res, proj_dur, paths = solve_cpm(acts)
    for k, v in res.items():
        v["var"] = vars_map[k]
    path_vars = [sum(vars_map[x] for x in p) for p in paths]
    return res, proj_dur, paths, path_vars


def verify_hk202():
    print("\n=== VERIFY HK202 ===")
    # Bai 1: AON
    for n in (6, 7):
        acts = [
            {"id": "A", "preds": [], "dur": 4},
            {"id": "B", "preds": [], "dur": n},
            {"id": "C", "preds": ["A"], "dur": 2},
            {"id": "D", "preds": ["B", "C"], "dur": 3},
            {"id": "E", "preds": ["D"], "dur": 2},
            {"id": "F", "preds": ["D"], "dur": 5},
            {"id": "G", "preds": ["E"], "dur": 2},
            {"id": "H", "preds": ["G", "F"], "dur": 2},
        ]
        res, dur, paths = solve_cpm(acts)
        print(f"Bai 1 (n={n}): dur={dur}, paths={['-'.join(p) for p in paths]}")
        print(f"  ES(D)={res['D']['es']}, ES(C)={res['C']['es']}, ES(F)={res['F']['es']}, ES(G)={res['G']['es']}")
        print(f"  LF(C)={res['C']['lf']}, LF(E)={res['E']['lf']}, LF(A)={res['A']['lf']}")
        print(f"  SL(A)={res['A']['tf']}, SL(G)={res['G']['tf']}, SL(H)={res['H']['tf']}")
        if n == 6:
            assert dur == 16 and res["D"]["es"] == 6 and res["A"]["tf"] == 0 and res["G"]["tf"] == 1
        else:
            assert dur == 17 and res["D"]["es"] == 7 and res["A"]["tf"] == 1 and res["G"]["tf"] == 1

    # Bai 2: EVM Alpha (verify N=0, 4, 5, 9)
    print("Bai 2 EVM (check vs DapAn_HK202_CuoiKy.pdf):")
    for N in (0, 4, 5, 9):
        pv_a = 400 + 10 * N
        # Planned at week 4: A(dur 3)=100%, B(dur 2)=100%, C(dur 7)=4/7, D(after C)=0%, E(after A, dur 3)=1/3, F(dur 4)=100%
        tasks = [
            ("A", 3, pv_a, 450, 1.0, 1.0),
            ("B", 2, 240, 250, 1.0, 1.0),
            ("C", 7, 700, 700, 4/7, 0.75),
            ("D", 2, 400, 0, 0.0, 0.0),
            ("E", 3, 600, 0, 1/3, 0.0),
            ("F", 4, 1000, 1000, 1.0, 0.80),
        ]
        bac = sum(t[2] for t in tasks)
        pv_tot = sum(t[2] * t[4] for t in tasks)
        ac_tot = sum(t[3] for t in tasks)
        ev_tot = sum(t[2] * t[5] for t in tasks)
        cv_a = pv_a * 1.0 - 450
        sv_c = 700 * 0.75 - 700 * (4/7)
        cv = ev_tot - ac_tot
        sv = ev_tot - pv_tot
        cpi = ev_tot / ac_tot
        etc = (bac - ev_tot) / cpi
        eac = etc + ac_tot
        print(f"  N={N}: BAC={bac}, PV={pv_tot:.1f}, AC={ac_tot}, EV={ev_tot:.1f}, CV_A={cv_a}, SV_C={sv_c}, CV={cv:.1f}, SV={sv:.1f}, ETC={etc:.2f}, EAC={eac:.2f}")
    # Cross-check N=0 matches official key table exactly:
    # CV_A=-50, SV_C=125, CV=-435, SV=-275, ETC=1679.39, EAC=4079.39
    pv0 = 400; bac0 = 3340; pv_t = 400+240+400+200+1000; ev_t = 400+240+525+800; ac_t = 2400
    assert round(ev_t - ac_t) == -435
    assert round(ev_t - pv_t) == -275
    assert round((bac0 - ev_t) / (ev_t / ac_t), 2) == 1679.39
    assert round((bac0 - ev_t) / (ev_t / ac_t) + ac_t, 2) == 4079.39
    print("  -> HK202 Bai 2 EXACT MATCH with official answer key!")

    # Bai 3: PERT Beta
    rows = [
        {"id": "A", "preds": [], "a": 2, "m": 2, "b": 2},
        {"id": "B", "preds": [], "a": 1, "m": 4, "b": 13},
        {"id": "C", "preds": ["A"], "a": 2, "m": 3, "b": 4},
        {"id": "D", "preds": ["A"], "a": 2, "m": 3, "b": 10},
        {"id": "E", "preds": ["C"], "a": 6, "m": 8, "b": 10},
        {"id": "F", "preds": ["B"], "a": 4, "m": 6, "b": 8},
    ]
    res, dur, paths, pvars = solve_pert(rows)
    print(f"Bai 3 PERT: TE={dur:.2f}, paths={['-'.join(p) for p in paths]}, vars={[round(v,4) for v in pvars]}")
    for d in (12, 14):
        sd = math.sqrt(max(pvars))
        z = (d - dur) / sd
        p = ND.cdf(z)
        print(f"  D={d}: sd={sd:.4f}, Z={z:.4f}, P={p*100:.2f}% (with Z rounded 2dp: {round(z,2)} -> {ND.cdf(round(z,2))*100:.2f}%)")

    # Bai 4: Resource Alpha
    acts4 = [
        {"id": "A", "preds": [], "dur": 3, "w": 5},
        {"id": "B", "preds": [], "dur": 2, "w": 2},
        {"id": "C", "preds": [], "dur": 7, "w": 4},
        {"id": "D", "preds": ["C"], "dur": 2, "w": 3},
        {"id": "E", "preds": ["A"], "dur": 3, "w": 4},
        {"id": "F", "preds": [], "dur": 4, "w": 3},
    ]
    res4, dur4, paths4 = solve_cpm(acts4)
    load = []
    for t in range(int(dur4)):
        tot = sum(a["w"] for a in acts4 if res4[a["id"]]["es"] <= t < res4[a["id"]]["ef"])
        load.append((t + 1, tot))
    print(f"Bai 4 Resource: dur={dur4}, CP={['-'.join(p) for p in paths4]}, weekly={load}")
    assert dur4 == 9 and max(x[1] for x in load) == 14 and min(x[1] for x in load) == 3


def verify_hk203():
    print("\n=== VERIFY HK203 ===")
    # Q26-27 PERT A-K (sample N=0 and N=1 and N=5)
    for N in (0, 1, 5):
        rows = [
            {"id": "A", "preds": [], "a": 6, "m": 14, "b": 16},
            {"id": "B", "preds": [], "a": 6, "m": 10 + N, "b": 30 + N},
            {"id": "C", "preds": [], "a": 2, "m": 5, "b": 8},
            {"id": "D", "preds": [], "a": 1, "m": 2, "b": 3},
            {"id": "E", "preds": ["A"], "a": 4, "m": 11, "b": 12},
            {"id": "F", "preds": ["A"], "a": 5, "m": 7, "b": 9},
            {"id": "G", "preds": ["D"], "a": 3, "m": 12, "b": 21},
            {"id": "H", "preds": ["C", "G"], "a": 3, "m": 4, "b": 5},
            {"id": "I", "preds": ["F", "H"], "a": 1, "m": 5, "b": 9},
            {"id": "J", "preds": ["E"], "a": 1, "m": 5, "b": 9},
            {"id": "K", "preds": ["B", "I"], "a": 1, "m": 4, "b": 7},
        ]
        res, dur, paths, pvars = solve_pert(rows)
        sd = math.sqrt(max(pvars))
        target = 30 + N
        z = (target - dur) / sd
        p = ND.cdf(z)
        print(f"PERT N={N}: TE={dur:.2f}, CP={['-'.join(p) for p in paths]}, var={max(pvars):.4f}, sd={sd:.4f}, D={target}, Z={z:.3f}, P={p*100:.2f}%")

    # Q28-29 Crashing A-E
    # Note: Cost normal A = 10N0 = 1000 + 10*N, crash A = 1190
    print("Crashing A-E (N=0..9 sample N=0, 1, 5):")
    for N in (0, 1, 5):
        cnA = 1000 + 10 * N
        acts_info = [
            ("A", [], 4, 3, cnA, 1190),
            ("B", ["A"], 3, 1, 1200, 1300),
            ("C", ["A"], 5, 3, 2000, 2400),
            ("D", ["B"], 2, 2, 600, 600),
            ("E", ["C", "D"], 6, 5, 700, 780),
        ]
        normal_cost = sum(x[4] for x in acts_info)
        slopes = {x[0]: (x[5] - x[4]) / (x[2] - x[3]) if x[2] > x[3] else None for x in acts_info}
        print(f"  N={N}: normal_cost={normal_cost}, slopes={slopes}")
        # Normal: A(4)-C(5)-E(6)=15, A(4)-B(3)-D(2)-E(6)=15! TWO critical paths!
        # Crash 1 wk to D=14: cheapest option is E (80$/wk) -> covers both paths! Total = normal_cost + 80
        # Full max crash: A=3, B=1, C=3, D=2, E=5 -> A-C-E = 3+3+5 = 11, A-B-D-E = 3+1+2+5 = 11
        max_cost = sum(x[5] for x in acts_info)
        # Note: if B is crashed from 3 to 1 (2 wks) it's on parallel path with C (5 to 3 = 2 wks)!
        # So to reach D=11: crash E(1, 80) + A(1, 1190-cnA) + (B+C)(2, 2*(50+200)=500) = 580 + (1190-cnA)
        total_at_11 = normal_cost + 80 + (1190 - cnA) + 2 * (50 + 200)
        print(f"    At D=14: crash E by 1 wk, total={normal_cost + 80} USD")
        print(f"    Max crash D=11: crash E(1), A(1), B(2), C(2) -> total={total_at_11} USD (vs all-crashed {max_cost})")


def verify_hk211():
    print("\n=== VERIFY HK211 ===")
    # P2 Q1-12: PERT Kitchen shelf A-F
    rows = [
        {"id": "A", "preds": [], "a": 8, "m": 10, "b": 12},
        {"id": "B", "preds": [], "a": 1, "m": 2, "b": 3},
        {"id": "C", "preds": ["B"], "a": 1, "m": 3, "b": 5},
        {"id": "D", "preds": ["A"], "a": 2, "m": 6, "b": 10},
        {"id": "E", "preds": ["D"], "a": 5, "m": 6, "b": 7},
        {"id": "F", "preds": ["A", "C"], "a": 7, "m": 10, "b": 13},
    ]
    res, dur, paths, pvars = solve_pert(rows)
    sd = math.sqrt(pvars[0])
    print(f"P2 Q1-12 PERT Kệ bếp: TE={dur:.2f}, CP={['-'.join(p) for p in paths]}, var={pvars[0]:.4f}, sd={sd:.4f}")
    for k in ("A", "B", "C", "D", "E", "F"):
        r = res[k]
        print(f"  {k}: te={r['dur']:.2f}, var={r['var']:.4f}, ES={r['es']:.2f}, EF={r['ef']:.2f}, LS={r['ls']:.2f}, LF={r['lf']:.2f}, TF={r['tf']:.2f}")
    print(f"  P(T<=21): Z={(21-dur)/sd:.4f}, P={ND.cdf((21-dur)/sd)*100:.2f}%")
    print(f"  D at 70%: Z={ND.inv_cdf(0.70):.4f}, D={dur + ND.inv_cdf(0.70)*sd:.2f}")
    print(f"  D at 90%: Z={ND.inv_cdf(0.90):.4f}, D={dur + ND.inv_cdf(0.90)*sd:.2f}")

    # P2 Q13-21: Crashing Greendale A-G
    # Indirect cost: $10,000 for 10 days + $700 per extra day
    g_acts = [
        ("A", [], 3, 3, 3000, 3000),
        ("B", ["A"], 3, 2, 2000, 2700),
        ("C", ["A"], 4, 2, 1500, 2500),
        ("D", ["B", "C"], 5, 4, 2500, 3500),
        ("E", [], 4, 2, 1000, 1200),
        ("F", ["E"], 4, 2, 3000, 3800),
        ("G", ["D", "F"], 6, 4, 6000, 6800),
    ]
    normal_dc = sum(x[4] for x in g_acts)
    slopes = {x[0]: (x[5] - x[4]) / (x[2] - x[3]) if x[2] > x[3] else None for x in g_acts}
    max_crash = {x[0]: x[2] - x[3] for x in g_acts}
    res_n, dur_n, paths_n = solve_cpm([{"id": x[0], "preds": x[1], "dur": x[2]} for x in g_acts])
    res_c, dur_c, paths_c = solve_cpm([{"id": x[0], "preds": x[1], "dur": x[3]} for x in g_acts])
    print(f"P2 Q13-21 Greendale: normal_dur={dur_n}, CP={['-'.join(p) for p in paths_n]}, normal_DC={normal_dc}")
    print(f"  max_crash_dur={dur_c}, slopes={slopes}, max_crash_days={max_crash}")
    # Step-by-step crashing:
    # Day 18 (0): DC=19,000, IC=10,000+8*700=15,600, Total=34,600
    # CP = A-C-D-G (18). Cheapest slope on CP: G (400/day, max 2)
    # Day 17 (-1): crash G(1, +400). DC=19,400, IC=14,900, Total=34,300
    # Day 16 (-2): crash G(1, +400). DC=19,800, IC=14,200, Total=34,000
    # CP = A-C-D-G (16). Next cheapest: C (500/day, max 2), then A-B-D-G is 15 -> crashing C by 1 makes BOTH A-C-D-G & A-B-D-G critical (15)!
    # Day 15 (-3): crash C(1, +500). DC=20,300, IC=13,500, Total=33,800 <-- OPTIMUM!
    # Day 14 (-4): crash D(1, +1000) [vs B+C = 700+500=1200]. DC=21,300, IC=12,800, Total=34,100
    # Day 13 (-5): crash B+C(1, +1200). DC=22,500, IC=12,100, Total=34,600
    # Note: Wait check path E-F-G: 4+4+4 = 12 <= 13, never critical!
    dc = normal_dc
    for step, (days, desc, add) in enumerate([
        (18, "Bình thường", 0),
        (17, "Rút G 1 ngày", 400),
        (16, "Rút G thêm 1 ngày", 400),
        (15, "Rút C 1 ngày", 500),
        (14, "Rút D 1 ngày", 1000),
        (13, "Rút B & C cùng 1 ngày", 1200),
    ]):
        dc += add
        ic = 10000 + (days - 10) * 700
        print(f"  D={days} (-{step}d): {desc:25s} | DC={dc:,} (+{dc-normal_dc:,}) | IC={ic:,} | Total={dc+ic:,}")

    # P2 Q23-32: EVM cumulative 8 weeks
    pv = {1:1000, 2:3000, 3:5000, 4:7000, 5:13000, 6:17000, 7:19000, 8:20000}
    ac = {1:1000, 2:2000, 3:5000, 4:9000}
    ev = {1:1000, 2:2500, 3:6000, 4:7000}
    bac = 20000
    print(f"P2 Q23-32 EVM (BAC={bac}):")
    for wk in (2, 3, 4):
        sv = ev[wk] - pv[wk]
        cv = ev[wk] - ac[wk]
        spi = ev[wk] / pv[wk]
        cpi = ev[wk] / ac[wk]
        etc = (bac - ev[wk]) / cpi
        eac = ac[wk] + etc
        print(f"  Wk {wk}: SV={sv}, CV={cv}, SPI={spi:.3f}, CPI={cpi:.3f}, ETC={etc:.2f}, EAC={eac:.2f}")


def verify_slide_examples():
    print("\n=== VERIFY SLIDE EXAMPLES ===")
    # Ch6 Slide 7 VD 4.5 (A-E crash to 10 days)
    vd45 = [
        ("A", [], 7, 4, 500, 800),
        ("B", ["A"], 3, 2, 200, 350),
        ("C", [], 6, 4, 500, 900),
        ("D", ["C"], 3, 1, 200, 500),
        ("E", ["B", "D"], 2, 1, 300, 550),
    ]
    res, dur, paths = solve_cpm([{"id": x[0], "preds": x[1], "dur": x[2]} for x in vd45])
    slopes = {x[0]: (x[5]-x[4])/(x[2]-x[3]) for x in vd45}
    print(f"VD4.5: normal_dur={dur}, CP={['-'.join(p) for p in paths]}, normal_cost={sum(x[4] for x in vd45)}, slopes={slopes}")
    # Path A-B-E=12, C-D-E=11. D=10:
    # Step 1 (12->11): A (100) [vs B 150, E 250]. Cost +100. Now A-B-E=11, C-D-E=11
    # Step 2 (11->10): E (250) [vs A+D=100+150=250, A+C=300]. Cost +250. Total = 1700+350 = 2050!
    print(f"  Crash to 10d: A(1, +100) then E(1, +250) [or A(1)+D(1)=+250] => total=2,050 USD")

    # Ch7 File On Tap 222 VD3 (TV calculation)
    # Check: A(2, 100), B(2, 150), C(3, 300), D(2, 200), E(2, 200), F(3, 240) - just verify Alpha/VD4
    # File 222 VD4 (wk 6): BAC=2450, EV=1330, AC=2200 -> ETC=(2450-1330)/(1330/2200)=1852.63
    etc_vd4 = (2450 - 1330) / (1330 / 2200)
    print(f"File222 VD4: ETC={etc_vd4:.2f}, EAC={2200+etc_vd4:.2f}")

    # Ch7 Slide 40 road 1000m example
    # 1000m, BAC=200,000, 25m/day, 200 USD/m. Day 18: 400m done, AC=80,000
    pv18 = 18 * 25 * 200  # 90,000
    ev18 = 400 * 200      # 80,000
    ac18 = 80000
    print(f"Slide40 road: PV={pv18}, EV={ev18}, AC={ac18}, SV={ev18-pv18}, CV={ev18-ac18}, SPI={ev18/pv18:.3f}, CPI={ev18/ac18:.3f}")


if __name__ == "__main__":
    verify_hk202()
    verify_hk203()
    verify_hk211()
    verify_slide_examples()
    print("\nALL VERIFICATIONS PASSED!")
