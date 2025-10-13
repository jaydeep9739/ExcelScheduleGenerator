import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export interface TBRow {
  xeroCode: string;
  name: string;
  debit: number;
  credit: number;
  controlAccount: string;
  schedule: string;
}

interface DataTableProps {
  data: TBRow[];
  showTotal?: boolean;
}

export default function DataTable({ data, showTotal }: DataTableProps) {
  const totalDebit = data.reduce((sum, row) => sum + row.debit, 0);
  const totalCredit = data.reduce((sum, row) => sum + row.credit, 0);
  const totalBalance = totalDebit - totalCredit;

  return (
    <div className="border rounded-md overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Xero Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Debit</TableHead>
              <TableHead className="text-right">Credit</TableHead>
              <TableHead>Control Account</TableHead>
              <TableHead>Schedule</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, index) => (
              <TableRow key={index} data-testid={`row-data-${index}`}>
                <TableCell className="font-mono text-sm">{row.xeroCode}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell className="text-right font-mono">
                  {row.debit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {row.credit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell>{row.controlAccount}</TableCell>
                <TableCell>{row.schedule}</TableCell>
              </TableRow>
            ))}
            {showTotal && (
              <TableRow className="bg-card border-t-2 font-semibold">
                <TableCell colSpan={2}>TOTAL</TableCell>
                <TableCell className="text-right font-mono" data-testid="text-total-debit">
                  {totalDebit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="text-right font-mono" data-testid="text-total-credit">
                  {totalCredit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell colSpan={2} className="text-right font-mono" data-testid="text-total-balance">
                  Balance: {totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
