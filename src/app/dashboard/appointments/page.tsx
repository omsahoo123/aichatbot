import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockAppointments } from '@/lib/data';
import { format } from 'date-fns';
import { PlusCircle, Video, Hospital } from 'lucide-react';

export default function AppointmentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
        <p className="text-muted-foreground">
          Schedule and manage telehealth visits.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>
                A list of your scheduled appointments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAppointments.map((appt) => (
                <Card key={appt.id}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                        {appt.type === 'Virtual' ? <Video className="h-6 w-6 text-secondary-foreground" /> : <Hospital className="h-6 w-6 text-secondary-foreground" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{appt.patientName} with {appt.doctorName}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(appt.date), 'MMMM d, yyyy')} at {appt.time}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
             <CardFooter>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Schedule New
                </Button>
             </CardFooter>
          </Card>
        </div>
        <div>
          <Card>
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={new Date()}
                className="rounded-md"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
