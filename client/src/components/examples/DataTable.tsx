import DataTable from '../DataTable'

export default function DataTableExample() {
  const mockData = [
    { xeroCode: '1001', name: 'Trade Receivables', debit: 15000, credit: 0, controlAccount: 'AR', schedule: 'Debtors' },
    { xeroCode: '1002', name: 'Customer A', debit: 5000, credit: 0, controlAccount: 'AR', schedule: 'Debtors' },
    { xeroCode: '2001', name: 'Trade Payables', debit: 0, credit: 20000, controlAccount: 'AP', schedule: 'Creditors' },
  ]
  
  return <DataTable data={mockData} showTotal />
}
