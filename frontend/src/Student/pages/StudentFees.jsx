import StudentLayout from '../components/StudentLayout';
import FeeScholarship from '../components/FeeScholarship';
import Installment from '../components/Installment';
import FeeStats from '../components/FeeStats';

export default function StudentFees() {
  return (
    <StudentLayout
      eyebrow="Accounts"
      title="Fees & Receipts"
      subtitle="View installment history, pending dues, and downloadable receipts."
      searchPlaceholder="Search receipts, installments..."
    >
      <FeeStats />

      <Installment />

      < FeeScholarship />

    </StudentLayout>
  );
}
