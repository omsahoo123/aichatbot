import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { mockMentalHealthResources, mockQuizQuestions } from '@/lib/data';
import { ExternalLink } from 'lucide-react';

export default function MentalHealthPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mental Health Support</h1>
        <p className="text-muted-foreground">
          Access screening questionnaires and mental health resources.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Self-Assessment</CardTitle>
            <CardDescription>
              This is not a diagnosis. For informational purposes only.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {mockQuizQuestions.map((item, index) => (
                <AccordionItem value={`item-${index + 1}`} key={index}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <RadioGroup className="gap-4 py-2">
                      {item.answers.map((answer, ansIndex) => (
                        <div key={ansIndex} className="flex items-center space-x-2">
                          <RadioGroupItem
                            value={answer.toLowerCase()}
                            id={`r${index}-${ansIndex}`}
                          />
                          <Label htmlFor={`r${index}-${ansIndex}`}>{answer}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Resources</CardTitle>
                    <CardDescription>
                    Find support from these trusted organizations.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {mockMentalHealthResources.map((resource) => (
                        <div key={resource.id} className="flex items-start justify-between gap-4 rounded-lg border p-4">
                            <div className="flex-1">
                                <h3 className="font-semibold">{resource.title}</h3>
                                <p className="text-sm text-muted-foreground">{resource.description}</p>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                                <a href={resource.link} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
