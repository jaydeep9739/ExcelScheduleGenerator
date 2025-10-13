import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface ScheduleSummaryCardProps {
  scheduleName: string;
  totalBalance: number;
  rowCount: number;
  onClick?: () => void;
}

export default function ScheduleSummaryCard({ 
  scheduleName, 
  totalBalance, 
  rowCount,
  onClick 
}: ScheduleSummaryCardProps) {
  const isNegative = totalBalance < 0;
  const isPositive = totalBalance > 0;

  return (
    <Card 
      className={`hover-elevate ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      data-testid={`card-schedule-${scheduleName}`}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-lg font-medium" data-testid={`text-schedule-name-${scheduleName}`}>
            {scheduleName}
          </h3>
        </div>
        <span className="text-sm text-muted-foreground" data-testid={`text-row-count-${scheduleName}`}>
          {rowCount} rows
        </span>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Total Balance</p>
          <p 
            className={`text-2xl font-semibold font-mono ${
              isNegative ? 'text-destructive' : isPositive ? 'text-chart-2' : ''
            }`}
            data-testid={`text-balance-${scheduleName}`}
          >
            {totalBalance.toLocaleString('en-US', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
