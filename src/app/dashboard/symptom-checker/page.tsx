import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SymptomCheckerClient } from '@/components/symptom-checker-client';

export default function SymptomCheckerPage() {
  return (
    <div className="flex flex-col gap-4">
       <div>
        <h1 className="text-3xl font-bold tracking-tight">Symptom Checker</h1>
        <p className="text-muted-foreground">
          A conversational AI tool to help assess your symptoms.
        </p>
      </div>
      <Card className="overflow-hidden">
          <SymptomCheckerClient />
      </Card>
    </div>
  );
}
