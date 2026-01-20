'use client';

import dynamic from 'next/dynamic';

const RoiCalculator = dynamic(
  () =>
    import('@/components/sections/RoiCalculator').then(
      (mod) => mod.RoiCalculator
    ),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto w-full max-w-7xl px-4 py-12">
        <div className="h-64 w-full animate-pulse rounded-3xl bg-slate-900/50" />
      </div>
    ),
  }
);

const RevenueComparisonChart = dynamic(
  () =>
    import('@/components/sections/revenue-comparison-chart').then(
      (mod) => mod.RevenueComparisonChart
    ),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto w-full max-w-7xl px-4 py-10">
        <div className="h-[350px] w-full animate-pulse rounded-3xl bg-slate-900/50" />
      </div>
    ),
  }
);

export function RoiAndChartLazy() {
  return (
    <>
      <RoiCalculator />
      <div className="mx-auto mt-12 w-full max-w-7xl px-4 text-center">
        <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-white to-gray-400 bg-clip-text md:text-3xl">
          Veja a diferença no faturamento acumulado em 6 meses
        </h2>
      </div>
      <RevenueComparisonChart />
    </>
  );
}
