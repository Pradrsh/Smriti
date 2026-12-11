"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartDatum {
  label: string;
  incidents: number;
  deaths: number;
}

interface StatsChartsProps {
  byDecade: ChartDatum[];
  byState: ChartDatum[];
  byType: ChartDatum[];
  incidentsLabel: string;
  deathsLabel: string;
  decadeTitle: string;
  stateTitle: string;
  typeTitle: string;
}

function ChartCard({
  title,
  data,
  incidentsLabel,
  deathsLabel,
}: {
  title: string;
  data: ChartDatum[];
  incidentsLabel: string;
  deathsLabel: string;
}) {
  return (
    <section className="card-surface rounded-sm p-6 space-y-4">
      <h2 className="font-editorial text-xl font-semibold text-[var(--text)]">
        {title}
      </h2>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 20 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={50}
            />
            <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text)",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="incidents" name={incidentsLabel} fill="var(--accent)" radius={[2, 2, 0, 0]} />
            <Bar dataKey="deaths" name={deathsLabel} fill="var(--danger)" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function StatsCharts({
  byDecade,
  byState,
  byType,
  incidentsLabel,
  deathsLabel,
  decadeTitle,
  stateTitle,
  typeTitle,
}: StatsChartsProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <ChartCard
        title={decadeTitle}
        data={byDecade}
        incidentsLabel={incidentsLabel}
        deathsLabel={deathsLabel}
      />
      <ChartCard
        title={typeTitle}
        data={byType}
        incidentsLabel={incidentsLabel}
        deathsLabel={deathsLabel}
      />
      <div className="lg:col-span-2">
        <ChartCard
          title={stateTitle}
          data={byState}
          incidentsLabel={incidentsLabel}
          deathsLabel={deathsLabel}
        />
      </div>
    </div>
  );
}
