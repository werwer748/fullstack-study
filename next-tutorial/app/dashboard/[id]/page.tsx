export default async function DashboardDetailPage({ params, searchParams }) {
  const par = await params;
  const serPar = await searchParams;
  console.log("params:: ", par);
  return (
    <main>Dashboard Detail!! {par.id} code={serPar.code}</main>
  )
}