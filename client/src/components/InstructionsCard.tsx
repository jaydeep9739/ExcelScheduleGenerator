import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Info } from "lucide-react";
import { useState } from "react";

export default function InstructionsCard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader className="pb-3">
          <CollapsibleTrigger className="flex items-center justify-between gap-2 w-full hover-elevate rounded-md -m-2 p-2" data-testid="button-toggle-instructions">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base">How it works</CardTitle>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Expected File Format</h4>
              <p className="text-sm text-muted-foreground">
                Your Excel file must contain a worksheet named <code className="bg-muted px-1 py-0.5 rounded">TB</code> with the following columns:
              </p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                <li>Xero code</li>
                <li>Name</li>
                <li>Debit</li>
                <li>Credit</li>
                <li>Control account</li>
                <li>Schedule</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Processing Steps</h4>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Upload your Excel file containing the TB sheet</li>
                <li>Tool identifies unique values in the Schedule column</li>
                <li>Creates separate worksheets for each schedule</li>
                <li>Calculates total balance (Debit - Credit) for each</li>
                <li>Generates a summary Schedule sheet</li>
                <li>Downloads processed file with _processed suffix</li>
              </ol>
            </div>
            <div className="bg-muted/50 p-3 rounded-md">
              <p className="text-xs text-muted-foreground">
                <strong>Security note:</strong> Files are processed locally in your browser. No data is stored on servers.
              </p>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
