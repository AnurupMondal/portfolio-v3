import { useEffect, useRef } from 'react';

/**
 * Calls onSuccess when the keys in targetSequence are typed in order,
 * ignoring keystrokes inside form fields so typing a message can't trigger it.
 */
export const useSecretCode = (targetSequence: string[], onSuccess: () => void) => {
    const code = targetSequence.join('').toLowerCase();
    const onSuccessRef = useRef(onSuccess);

    useEffect(() => {
        onSuccessRef.current = onSuccess;
    });

    useEffect(() => {
        let typed = '';
        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement | null;
            if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
            if (event.key.length !== 1) return;

            typed = (typed + event.key.toLowerCase()).slice(-code.length);
            if (typed === code) {
                typed = '';
                onSuccessRef.current();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [code]);
};
