import { TriageForm } from '@/components/triage-form';

export default function TriagePage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Triage & Risk Assessment</h1>
        <p className="text-muted-foreground">
          Use predictive analytics to assess urgency and direct patients to appropriate care pathways.
        </p>
      </div>
      <TriageForm />
    </div>
  );
}
