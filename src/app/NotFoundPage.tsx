import { Link } from 'react-router';
import { PageHeading } from '../components/PageHeading';

export function NotFoundPage() {
  return (
    <>
      <PageHeading>Page not found</PageHeading>
      <p>
        That address doesn’t match anything here. <Link to="/">Go to all payments</Link>
      </p>
    </>
  );
}
