import { useState } from "react";
import * as XLSX from "xlsx";
import FileUploadZone from "@/components/FileUploadZone";
import ProcessingStatus, { ProcessingStep } from "@/components/ProcessingStatus";
import ScheduleSummaryCard from "@/components/ScheduleSummaryCard";
import DataTable, { TBRow } from "@/components/DataTable";
import InstructionsCard from "@/components/InstructionsCard";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Download, Upload, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ScheduleData {
  name: string;
  rows: TBRow[];
  totalBalance: number;
}

export default function ExcelProcessor() {
  const [currentStep, setCurrentStep] = useState<ProcessingStep>("upload");
  const [logs, setLogs] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [schedules, setSchedules] = useState<ScheduleData[]>([]);
  const [processedWorkbook, setProcessedWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [error, setError] = useState<string>("");
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const processExcelFile = async (file: File) => {
    setSelectedFile(file);
    setError("");
    setCurrentStep("process");
    setLogs([]);

    try {
      addLog(`Reading file: ${file.name}`);

      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });

      if (!workbook.SheetNames.includes('TB')) {
        throw new Error('File must contain a sheet named "TB"');
      }

      addLog('Found TB sheet');

      const tbSheet = workbook.Sheets['TB'];
      const tbData: any[] = XLSX.utils.sheet_to_json(tbSheet);

      addLog(`Found ${tbData.length} rows in TB sheet`);

      const rows: TBRow[] = tbData.map(row => ({
        xeroCode: row['Xero code'] || '',
        name: row['Name'] || '',
        debit: Number(row['Debit']) || 0,
        credit: Number(row['Credit']) || 0,
        controlAccount: row['Control account'] || '',
        schedule: row['Schedule'] || '',
      }));

      const uniqueSchedules = Array.from(new Set(rows.map(row => row.schedule).filter(Boolean)));
      addLog(`Identified ${uniqueSchedules.length} unique schedules: ${uniqueSchedules.join(', ')}`);

      setCurrentStep("generate");

      const scheduleDataList: ScheduleData[] = [];
      const newWorkbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(newWorkbook, tbSheet, 'TB');
      addLog('Copied original TB sheet');

      for (const scheduleName of uniqueSchedules) {
        const scheduleRows = rows.filter(row => row.schedule === scheduleName);
        const totalDebit = scheduleRows.reduce((sum, row) => sum + row.debit, 0);
        const totalCredit = scheduleRows.reduce((sum, row) => sum + row.credit, 0);
        const totalBalance = totalDebit - totalCredit;

        scheduleDataList.push({
          name: scheduleName,
          rows: scheduleRows,
          totalBalance,
        });

        const scheduleSheetData = scheduleRows.map(row => ({
          'Xero code': row.xeroCode,
          'Name': row.name,
          'Debit': row.debit,
          'Credit': row.credit,
          'Control account': row.controlAccount,
          'Schedule': row.schedule,
        }));

        scheduleSheetData.push({
          'Xero code': '',
          'Name': 'TOTAL',
          'Debit': totalDebit,
          'Credit': totalCredit,
          'Control account': '',
          'Schedule': `Balance: ${totalBalance.toFixed(2)}`,
        });

        const scheduleSheet = XLSX.utils.json_to_sheet(scheduleSheetData);
        XLSX.utils.book_append_sheet(newWorkbook, scheduleSheet, scheduleName);
        addLog(`Created ${scheduleName} sheet with ${scheduleRows.length} rows`);
      }

      const summaryData = scheduleDataList.map(schedule => ({
        'Schedule': schedule.name,
        'Total Balance': schedule.totalBalance,
      }));

      const summarySheet = XLSX.utils.json_to_sheet(summaryData);
      XLSX.utils.book_append_sheet(newWorkbook, summarySheet, 'Schedule');
      addLog('Created Schedule summary sheet');

      setSchedules(scheduleDataList);
      setProcessedWorkbook(newWorkbook);
      setCurrentStep("download");
      addLog('Processing complete!');
    } catch (err: any) {
      setError(err.message || 'An error occurred while processing the file');
      setCurrentStep("upload");
      addLog(`Error: ${err.message}`);
    }
  };

  const downloadProcessedFile = () => {
    if (!processedWorkbook || !selectedFile) return;

    const fileName = selectedFile.name.replace(/\.xlsx?$/i, '_processed.xlsx');
    XLSX.writeFile(processedWorkbook, fileName);
    addLog(`Downloaded: ${fileName}`);
  };

  const resetProcessor = () => {
    setCurrentStep("upload");
    setLogs([]);
    setSelectedFile(null);
    setSchedules([]);
    setProcessedWorkbook(null);
    setError("");
    setSelectedSchedule(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Excel TB Schedule Automation</h1>
            <p className="text-sm text-muted-foreground">Automate schedule breakdown and balance calculations</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        {currentStep === "upload" && (
          <div className="space-y-8">
            <FileUploadZone onFileSelect={processExcelFile} />
            <InstructionsCard />
          </div>
        )}

        {currentStep !== "upload" && (
          <div className="space-y-8">
            <ProcessingStatus currentStep={currentStep} logs={logs} />

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {currentStep === "download" && schedules.length > 0 && (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Processing Complete</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {schedules.length} schedules processed successfully
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={resetProcessor}
                      data-testid="button-process-another"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Process Another
                    </Button>
                    <Button
                      onClick={downloadProcessedFile}
                      data-testid="button-download"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download Processed File
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Schedule Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {schedules.map(schedule => (
                      <ScheduleSummaryCard
                        key={schedule.name}
                        scheduleName={schedule.name}
                        totalBalance={schedule.totalBalance}
                        rowCount={schedule.rows.length}
                        onClick={() => setSelectedSchedule(schedule.name)}
                      />
                    ))}
                  </div>
                </div>

                {selectedSchedule && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Schedule Details</h3>
                    <Tabs value={selectedSchedule} onValueChange={setSelectedSchedule}>
                      <TabsList className="w-full justify-start flex-wrap h-auto">
                        {schedules.map(schedule => (
                          <TabsTrigger
                            key={schedule.name}
                            value={schedule.name}
                            data-testid={`tab-${schedule.name}`}
                          >
                            {schedule.name}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {schedules.map(schedule => (
                        <TabsContent key={schedule.name} value={schedule.name}>
                          <DataTable data={schedule.rows} showTotal />
                        </TabsContent>
                      ))}
                    </Tabs>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
