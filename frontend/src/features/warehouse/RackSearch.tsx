import { useState, type FormEvent } from 'react';
import { SearchField } from '@/components/form/SearchField';
import { Button } from '@/components/ui/Button';
import { findRack, type RackEntry, type WarehouseModel } from './model';

interface RackSearchProps {
  model: WarehouseModel | null;
  onFound: (rack: RackEntry) => void;
}

const MESSAGE_ID = 'rack-search-message';

export function RackSearch({ model, onFound }: RackSearchProps) {
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!model || !query.trim()) return;
    const result = findRack(query, model);
    if (result.status === 'found') {
      setMessage(null);
      onFound(result.rack);
    } else if (result.status === 'invalid') {
      setMessage('Введите адрес в формате зона-ряд-стеллаж, например A-2-5');
    } else {
      setMessage(`Стеллаж ${result.code} не найден`);
    }
  };

  return (
    <form role="search" aria-label="Поиск стеллажа" onSubmit={submit} className="relative flex flex-wrap items-center gap-2.5">
      <SearchField
        value={query}
        onChange={(value) => {
          setQuery(value);
          setMessage(null);
        }}
        label="Адрес стеллажа"
        placeholder="Адрес стеллажа, например A-2-5"
        invalid={Boolean(message)}
        describedBy={message ? MESSAGE_ID : undefined}
      />
      <Button variant="dark" type="submit" disabled={!model}>
        Найти
      </Button>
      <p
        id={MESSAGE_ID}
        role="status"
        className="absolute left-0 top-full m-0 mt-1.5 whitespace-nowrap text-[13px] text-danger-text empty:hidden"
      >
        {message}
      </p>
    </form>
  );
}
