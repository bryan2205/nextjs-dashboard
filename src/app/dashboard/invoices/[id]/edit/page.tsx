import InvoiceEditPage from '@/features/invoices/invoice-edit-page';

type PageProps = { params: Promise<{ id: string }> };

export default async function Page(props: PageProps) {
  const params = await props.params;
  const id = params.id;
  return <InvoiceEditPage id={id} />;
}
