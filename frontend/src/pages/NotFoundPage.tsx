import { Link } from 'react-router';
import { PageTitle } from '@/components/layout/PageHeader';
import { buttonClass } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <>
      <PageTitle>Нет страницы</PageTitle>
      <p className="m-0 text-[16px] text-ink-soft">Такого адреса нет.</p>
      <div>
        <Link to="/clients" className={buttonClass('dark')}>
          К списку клиентов
        </Link>
      </div>
    </>
  );
}
