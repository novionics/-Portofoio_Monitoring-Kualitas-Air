"use client";

import { useEffect, useState } from "react";
import {
  CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { fetchReadings } from "@/lib/readings";
import {
  formatValue, isStale, phStatus, tdsStatus, toNumber, type ReadingRow, type SupabaseConfig,
} from "@/lib/sensor";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Legend, Tooltip);

const POLL_MS = 5000;

interface State {
  rows: ReadingRow[] | null;
  failed: boolean;
  now: number;
}

function formatTime(createdAt: string | null): string {
  const time = createdAt ? Date.parse(createdAt) : NaN;
  return Number.isNaN(time) ? "-" : new Date(time).toLocaleString("id-ID");
}

export function Dashboard({ config }: { config: SupabaseConfig }) {
  const { url, anonKey } = config;
  const [state, setState] = useState<State>({ rows: null, failed: false, now: 0 });

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    // Next request is scheduled only after the previous one settles
    async function poll() {
      try {
        const rows = await fetchReadings({ url, anonKey }, AbortSignal.any([controller.signal, AbortSignal.timeout(POLL_MS * 2)]));
        setState({ rows, failed: false, now: Date.now() });
      } catch {
        if (controller.signal.aborted) return;
        setState((previous) => ({ ...previous, failed: true, now: Date.now() }));
      }
      if (!controller.signal.aborted) timer = setTimeout(poll, POLL_MS);
    }

    poll();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [url, anonKey]);

  const { rows, failed, now } = state;

  if (rows === null) {
    return <p role="status" className="mt-8">{failed ? "Gagal mengambil data." : "Mengambil data…"}</p>;
  }

  const failure = failed && <p role="alert" className="font-semibold text-silt">Gagal mengambil data. Menampilkan data terakhir.</p>;
  if (rows.length === 0) return <div className="mt-8">{failure}<p>Belum ada data</p></div>;

  const latest = rows[0];
  const cards = [
    { label: "pH", value: formatValue(latest.ph, 2), unit: "", note: phStatus(toNumber(latest.ph)) },
    { label: "TDS", value: formatValue(latest.tds, 0), unit: "ppm", note: tdsStatus(toNumber(latest.tds)) },
    { label: "Turbidity", value: formatValue(latest.turbidity, 2), unit: "V", note: "Tegangan turun saat air makin keruh. Sensor belum dikalibrasi." },
  ];
  const oldestFirst = [...rows].reverse();
  const series = [
    { label: "pH", key: "ph" as const, color: "#0b5563" },
    { label: "TDS (ppm)", key: "tds" as const, color: "#8a5a1f" },
    { label: "Turbidity (V)", key: "turbidity" as const, color: "#4a7c3a" },
  ];

  return (
    <div className="mt-8 space-y-8">
      <div role="status">
        {failure}
        {isStale(latest.created_at, now) && <p className="font-semibold text-silt">Alat tidak aktif</p>}
        <p>Pembacaan terakhir: {formatTime(latest.created_at)}</p>
      </div>

      <dl className="grid gap-px border border-mist bg-mist sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-5">
            <dt className="font-display font-semibold text-deep">{card.label}</dt>
            <dd className="text-5xl font-bold tabular-nums">
              {card.value} <span className="text-xl font-normal">{card.unit}</span>
            </dd>
            <dd className="mt-2 text-base">{card.note}</dd>
          </div>
        ))}
      </dl>

      {/* Separate charts: the three units do not share a scale */}
      <div className="grid gap-6 lg:grid-cols-3">
        {series.map((item) => (
          <div key={item.key} className="h-56 min-w-0 bg-white p-3">
            <Line
              aria-label={`Grafik ${item.label}`}
              role="img"
              data={{
                labels: oldestFirst.map((row) => (row.created_at ? new Date(row.created_at).toLocaleTimeString("id-ID") : "-")),
                datasets: [{ label: item.label, data: oldestFirst.map((row) => toNumber(row[item.key])), borderColor: item.color, pointRadius: 0, tension: 0.3 }],
              }}
              options={{ responsive: true, maintainAspectRatio: false, animation: false }}
            />
          </div>
        ))}
      </div>

      <div className="overflow-x-auto" tabIndex={0}>
        <table className="w-full border-collapse bg-white text-left text-base">
          <caption className="mb-2 text-left font-display text-xl font-semibold text-deep">Riwayat 50 data terbaru</caption>
          <thead>
            <tr>
              {["Waktu", "pH", "TDS (ppm)", "Turbidity (V)"].map((head) => (
                <th key={head} scope="col" className="border border-mist px-3 py-2">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((row, index) => (
              <tr key={`${row.created_at}-${index}`}>
                <td className="whitespace-nowrap border border-mist px-3 py-1">{formatTime(row.created_at)}</td>
                <td className="border border-mist px-3 py-1">{formatValue(row.ph, 2)}</td>
                <td className="border border-mist px-3 py-1">{formatValue(row.tds, 0)}</td>
                <td className="border border-mist px-3 py-1">{formatValue(row.turbidity, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
