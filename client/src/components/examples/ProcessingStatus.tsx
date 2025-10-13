import ProcessingStatus from '../ProcessingStatus'

export default function ProcessingStatusExample() {
  return (
    <ProcessingStatus 
      currentStep="process"
      logs={[
        'Reading TB sheet...',
        'Found 150 rows',
        'Identified 3 unique schedules: Debtors, Creditors, Other Debtors',
        'Processing schedules...'
      ]}
    />
  )
}
