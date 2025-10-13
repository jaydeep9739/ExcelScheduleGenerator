import ScheduleSummaryCard from '../ScheduleSummaryCard'

export default function ScheduleSummaryCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
      <ScheduleSummaryCard 
        scheduleName="Debtors"
        totalBalance={-400}
        rowCount={45}
        onClick={() => console.log('Debtors clicked')}
      />
      <ScheduleSummaryCard 
        scheduleName="Creditors"
        totalBalance={-4000}
        rowCount={68}
        onClick={() => console.log('Creditors clicked')}
      />
    </div>
  )
}
