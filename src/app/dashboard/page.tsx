'use client';

import { useState } from 'react';
import { PatientList } from '@/components/dashboard/patient-list';
import { ConversationSummary } from '@/components/dashboard/conversation-summary';
import { mockPatients } from '@/lib/data';
import type { Patient } from '@/lib/types';

export default function DashboardPage() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(
    mockPatients[0] || null
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Provider Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, here's a snapshot of your patient activities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <PatientList
          patients={mockPatients}
          onSelectPatient={setSelectedPatient}
          selectedPatientId={selectedPatient?.id}
        />
        <ConversationSummary selectedPatient={selectedPatient} />
      </div>
    </div>
  );
}
