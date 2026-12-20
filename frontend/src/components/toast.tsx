import { CheckIcon, XIcon } from 'lucide-react';
import { toast, Toaster as Sonner } from 'sonner';

export function Toaster() {
  return <Sonner position="bottom-right" offset={40} toastOptions={{ unstyled: true, className: 'flex w-full justify-end' }} />;
}

function Toast({ id, title, description }: { id: string | number; title: string; description: string }) {
  return (
    <div
      role="status"
      className="flex max-w-[520px] items-center gap-4 rounded-[18px] bg-ink py-3.5 pl-5 pr-3.5 font-sans text-white shadow-toast"
    >
      <span aria-hidden="true" className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
        <CheckIcon className="size-4" strokeWidth={2.6} />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="text-[13px] text-frame-text">{description}</span>
      </div>
      <button
        type="button"
        aria-label="Закрыть уведомление"
        onClick={() => toast.dismiss(id)}
        className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-frame-text hover:text-white focus-visible:outline-accent"
      >
        <XIcon className="size-[18px]" />
      </button>
    </div>
  );
}

export function showToast(title: string, description: string) {
  toast.custom((id) => <Toast id={id} title={title} description={description} />, { duration: 6000 });
}
