import { Check, Copy } from 'lucide-react';
// oxlint-disable-next-line no-restricted-imports -- whether the copy worked is only known once the clipboard promise settles; no native element reports it.
import { useRef, useState } from 'react';
import * as styles from './CopyButton.module.css';

const MESSAGE_MS = 2000;

interface CopyButtonProps {
  text: string;
  label: string;
}

// Copies text, then says whether it worked for a moment.
export default function CopyButton({ text, label }: CopyButtonProps) {
  const [message, setMessage] = useState('');
  const reset = useRef<ReturnType<typeof setTimeout>>(undefined);

  async function copy() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied!');
    } catch {
      setMessage('Couldn’t copy');
    }
    reset.current = setTimeout(() => setMessage(''), MESSAGE_MS);
  }

  const Icon = message === 'Copied!' ? Check : Copy;
  return (
    <>
      <button type="button" className={styles.button} aria-label={label} title={label} onClick={copy}>
        <Icon className={styles.icon} aria-hidden="true" />
      </button>
      <span className={styles.message} role="status">
        {message}
      </span>
    </>
  );
}
