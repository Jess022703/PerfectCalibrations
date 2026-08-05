import { ContactForm } from 'perfect-calibrations';

// No props — self-contained form, used as-is on app/contact/page.tsx inside a
// max-w-2xl column.
export function Default() {
  return (
    <div style={{ maxWidth: 480 }}>
      <ContactForm />
    </div>
  );
}
