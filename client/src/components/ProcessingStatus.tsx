import { Check, Loader2 } from "lucide-react";

export type ProcessingStep = "upload" | "process" | "generate" | "download";

interface ProcessingStatusProps {
  currentStep: ProcessingStep;
  logs?: string[];
}

const steps = [
  { id: "upload" as ProcessingStep, label: "Upload" },
  { id: "process" as ProcessingStep, label: "Process" },
  { id: "generate" as ProcessingStep, label: "Generate" },
  { id: "download" as ProcessingStep, label: "Download" },
];

export default function ProcessingStatus({ currentStep, logs = [] }: ProcessingStatusProps) {
  const currentIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;
          const isPending = index > currentIndex;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`
                    h-9 min-h-9 w-9 rounded-full flex items-center justify-center text-sm font-medium
                    transition-colors
                    ${isCompleted ? 'bg-chart-2 text-white' : ''}
                    ${isActive ? 'bg-primary text-primary-foreground' : ''}
                    ${isPending ? 'bg-secondary text-secondary-foreground border' : ''}
                  `}
                  data-testid={`step-${step.id}`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : isActive ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span className={`text-sm mt-2 ${isActive ? 'font-medium' : 'text-muted-foreground'}`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-0.5 flex-1 -mt-6 ${isCompleted ? 'bg-chart-2' : 'bg-border'}`} />
              )}
            </div>
          );
        })}
      </div>

      {logs.length > 0 && (
        <div className="bg-card border rounded-md p-4 max-h-64 overflow-y-auto">
          <h3 className="text-sm font-medium mb-2">Processing Activity</h3>
          <div className="space-y-1 font-mono text-xs">
            {logs.map((log, index) => (
              <div key={index} className="text-muted-foreground" data-testid={`log-${index}`}>
                {log}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
