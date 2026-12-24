import { dollars, type Job } from "@/content/jobs";

/** What it starts at, and how long it takes. */
export function Facts({ job, extra = false }: { job: Job; extra?: boolean }) {
  const rows = [
    ["Starts at", dollars(job.price)],
    ["Usually takes", job.time],
    ...(extra && job.extra ? [[job.extra.label, dollars(job.extra.price)]] : []),
  ];
  return (
    <dl className="mt-5.5 flex flex-wrap gap-x-11 gap-y-3">
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt className="font-semibold">{name}</dt>
          <dd className="firm text-[clamp(24px,2.1vw,36px)]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
