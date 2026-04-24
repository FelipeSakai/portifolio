import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

const contacts = [
  ['Email', 'felipe@example.com'],
  ['GitHub', 'github.com/FelipeSakai'],
  ['LinkedIn', 'linkedin.com/in/felipesakai'],
];

export function ContactContent() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let us build something polished"
        description="If the goal is a strong product presence, the fastest path is a simple conversation and a clear brief."
      />

      <Card className="p-5 bg-[rgba(10,7,20,0.72)]">
        <div className="grid gap-3 sm:grid-cols-2">
          {contacts.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/8 bg-white/4 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/42">{label}</p>
              <p className="mt-3 text-sm text-white/78">{value}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
