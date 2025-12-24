import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { mockMedications } from '@/lib/data';
import { Bell, Clock, PlusCircle, Repeat } from 'lucide-react';

export default function MedicationsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Medication Reminders</h1>
        <p className="text-muted-foreground">
          Track your medication schedule and adherence.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Your Medications</CardTitle>
            <CardDescription>
              A list of your current medication reminders.
            </CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Reminder
          </Button>
        </CardHeader>
        <CardContent className="grid gap-6">
          {mockMedications.map((med) => (
            <div key={med.id} className="grid gap-2">
                <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Bell className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <p className="font-semibold">{med.name} - {med.dosage}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{med.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Repeat className="h-3 w-3" />
                                <span>{med.frequency}</span>
                            </div>
                        </div>
                    </div>
                     <Button variant="outline" size="sm">
                        Edit
                    </Button>
                </div>
              <Separator />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
