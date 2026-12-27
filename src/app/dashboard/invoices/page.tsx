import InvoicesPage from '@/features/invoices/invoices-page';

type PageProps = {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
};

export default async function Page(props: PageProps) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = searchParams?.page || '';
  return <InvoicesPage query={query} page={currentPage} />;
}
