import { PersonalizeExample } from "./PersonalizeExample";

type RoleExample = {
  role: string;
  profile: string;
  experience: string;
  skills: string;
};

export function CvRoleExamples({ path, examples }: { path: string; examples: RoleExample[] }) {
  return (
    <div role="group" aria-label="Ejemplos por puesto" className="space-y-3">
      {examples.map(({ role, profile, experience, skills }, index) => (
        <details key={role} className="rounded-2xl border border-white/12 bg-white/[0.02] px-5">
          <summary className="cursor-pointer py-4 font-semibold text-[#F4F4F5] marker:text-[#C4B5FD]">
            {role}
          </summary>
          <div className="space-y-4 border-t border-white/10 py-5 leading-7 text-white/75">
            <p><strong className="block font-semibold text-white/95">Perfil profesional</strong>{profile}</p>
            <p><strong className="block font-semibold text-white/95">Experiencia</strong>{experience}</p>
            <p><strong className="block font-semibold text-white/95">Habilidades</strong>{skills}</p>
            <PersonalizeExample path={path} role={role} variant={`role_${index + 1}`} />
          </div>
        </details>
      ))}
    </div>
  );
}
