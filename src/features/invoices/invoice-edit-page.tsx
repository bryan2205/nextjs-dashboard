import Form from '@/features/invoices/edit-form';
import Breadcrumbs from '@/features/invoices/breadcrumbs';
import { fetchCustomers, fetchInvoiceById } from '@/lib/data';
import { notFound } from 'next/navigation';

type InvoiceEditPageProps = {
  id: string;
};
export default async function InvoiceEditPage(props: InvoiceEditPageProps) {
  const id = props.id;
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);

  if (!invoice) {
    notFound();
  }

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            label: 'Edit Invoice',
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}
