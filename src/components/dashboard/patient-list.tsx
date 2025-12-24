'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import type { Patient } from '@/lib/types';

interface PatientListProps {
  patients: Patient[];
  onSelectPatient: (patient: Patient) => void;
  selectedPatientId?: string;
}

export function PatientList({ patients, onSelectPatient, selectedPatientId }: PatientListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Patients</CardTitle>
        <CardDescription>
          Real-time view of patient interactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="text-right">Last Interaction</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow
                key={patient.id}
                onClick={() => onSelectPatient(patient)}
                className={cn(
                  'cursor-pointer',
                  selectedPatientId === patient.id && 'bg-secondary'
                )}
              >
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Avatar className="hidden h-9 w-9 sm:flex">
                      <AvatarImage src={patient.avatarUrl} alt="Avatar" />
                      <AvatarFallback>{patient.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{patient.name}</div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge
                    className="text-xs"
                    variant={
                      patient.status === 'At Risk' ? 'destructive' : 
                      patient.status === 'Stable' ? 'secondary' : 'outline'
                    }
                  >
                    {patient.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {patient.lastInteraction}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
