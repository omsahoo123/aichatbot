'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { triageAndAssessRisk } from '@/ai/flows/triage-and-risk-assessment';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Loader2, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { TriageAndRiskAssessmentOutput } from '@/ai/flows/triage-and-risk-assessment';

const formSchema = z.object({
  symptoms: z.string().min(10, 'Please describe symptoms in more detail.'),
  patientHistory: z.string().optional(),
  age: z.coerce.number().min(0).max(120).optional(),
  gender: z.string().optional(),
});

const UrgencyMap = {
    emergency: {
        icon: AlertCircle,
        title: 'Emergency',
        className: 'border-red-500/50 text-red-500 dark:border-red-500 [&>svg]:text-red-500',
    },
    urgent: {
        icon: ShieldAlert,
        title: 'Urgent',
        className: 'border-orange-500/50 text-orange-500 dark:border-orange-500 [&>svg]:text-orange-500',
    },
    scheduled: {
        icon: ShieldCheck,
        title: 'Scheduled Care',
        className: 'border-blue-500/50 text-blue-500 dark:border-blue-500 [&>svg]:text-blue-500',
    },
    'self-care': {
        icon: Shield,
        title: 'Self-Care',
        className: 'border-green-500/50 text-green-500 dark:border-green-500 [&>svg]:text-green-500',
    }
}

export function TriageForm() {
  const [result, setResult] = useState<TriageAndRiskAssessmentOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: '',
      patientHistory: '',
      age: '' as any,
      gender: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setResult(null);
    startTransition(async () => {
      const assessment = await triageAndAssessRisk(values);
      setResult(assessment);
    });
  }
  
  const urgencyDetails = result?.urgencyLevel ? UrgencyMap[result.urgencyLevel] : null;

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Triage & Risk Assessment</CardTitle>
          <CardDescription>
            Enter patient details to get an AI-powered risk assessment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Symptoms</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., severe headache, blurry vision..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="patientHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient History (optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., history of hypertension..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 45" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Male" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Assess Risk
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="bg-secondary/50">
        <CardHeader>
          <CardTitle>Assessment Result</CardTitle>
          <CardDescription>
            The AI's assessment will be displayed here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isPending && (
            <div className="flex items-center justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && urgencyDetails && (
            <div className="space-y-6">
                <Alert className={cn("bg-card", urgencyDetails.className)}>
                    <urgencyDetails.icon className="h-4 w-4" />
                    <AlertTitle>{urgencyDetails.title}</AlertTitle>
                    <AlertDescription>
                        {result.carePathway}
                    </AlertDescription>
                </Alert>
              {result.riskFactors && (
                <div className="space-y-2">
                  <h4 className="font-semibold">Identified Risk Factors</h4>
                  <p className="text-sm text-muted-foreground">{result.riskFactors}</p>
                </div>
              )}
            </div>
          )}
          {!isPending && !result && (
             <div className="flex items-center justify-center rounded-lg border border-dashed py-10 text-center">
                <p className="text-muted-foreground">Submit patient data to see the result.</p>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
