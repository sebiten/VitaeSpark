import { getExampleCreateHref } from "@/lib/job-landing";
import { TrackedCtaLink } from "./TrackedCtaLink";

export function PersonalizeExample({ path, role, firstJob, variant }: {
  path: string;
  role: string;
  firstJob?: boolean;
  variant: string;
}) {
  return (
    <div className="mt-5 space-y-2">
      <TrackedCtaLink
        href={getExampleCreateHref(path, role, firstJob)}
        label="Personalizar este ejemplo con mis datos"
        sourcePath={path}
        sourceType="landing"
        trackingLabel={`personalize_example_${variant}`}
        className="inline-block max-w-full"
        buttonClassName="h-auto min-h-12 max-w-full rounded-2xl bg-[#F6F2EA] px-4 py-3 text-sm leading-5 whitespace-normal text-[#111113] hover:bg-white"
      />
      <p className="text-xs leading-5 text-white/65">
        Empezás con el puesto y el diseño. Vos elegís qué tareas y habilidades incluir.
      </p>
    </div>
  );
}
