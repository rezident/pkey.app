import { type FC, type SubmitEventHandler, useCallback, useState } from 'react';

import { Button } from '~/components/controls/Button/Button.tsx';
import { FormError } from '~/components/controls/FormError/FormError.tsx';
import { SecretInput } from '~/components/controls/SecretInput/SecretInput.tsx';
import { OnboardingLayout } from '~/components/OnboardingLayout/OnboardingLayout.tsx';
import { Paragraph } from '~/components/Paragraph/Paragraph.tsx';
import { useTouch } from '~/hooks/useTouch.ts';
import { getCreate, getOperation } from '~/store/slices/database.ts';
import { getNavigate } from '~/store/slices/navigation.ts';
import { useStore } from '~/store/useStore.ts';

import styles from './CreateVaultScreen.module.css';

export const CreateVaultScreen: FC = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordTouched, touchPassword] = useTouch();
    const [confirmPasswordTouched, touchConfirmPassword] = useTouch();
    const [createError, setCreateError] = useState<string>();
    const createDatabase = useStore(getCreate);
    const operation = useStore(getOperation);

    const isValid = Boolean(password) && password === confirmPassword;
    const navigate = useStore(getNavigate);
    const handleCreate = useCallback<SubmitEventHandler<HTMLFormElement>>(
        async (event) => {
            event.preventDefault();
            if (!isValid || operation === 'CREATING') return;
            setCreateError(undefined);

            try {
                await createDatabase(password);
            } catch (e) {
                setCreateError(
                    e instanceof Error ? e.message : 'Could not create vault. Try again.',
                );
            }
        },
        [createDatabase, isValid, operation, password],
    );

    const passwordError = passwordTouched && !password ? 'Required' : undefined;
    const confirmPasswordError =
        confirmPasswordTouched && password !== confirmPassword
            ? "Passwords don't match"
            : undefined;

    return (
        <OnboardingLayout header="Create a new vault">
            <Paragraph className={styles.paragraph}>
                Choose a&nbsp;master password to&nbsp;encrypt your vault on&nbsp;this device.
            </Paragraph>
            <form className={styles.form} onSubmit={handleCreate}>
                <div className={styles.fields}>
                    <SecretInput
                        label="Master password"
                        autoComplete="new-password"
                        value={password}
                        error={passwordError}
                        onChange={(e) => setPassword(e.target.value)}
                        onBlur={touchPassword}
                    />
                    <SecretInput
                        label="Confirm master password"
                        autoComplete="new-password"
                        value={confirmPassword}
                        error={confirmPasswordError}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onBlur={touchConfirmPassword}
                    />
                </div>
                <div className={styles.actions}>
                    <Button disabled={!isValid || operation === 'CREATING'} type="submit">
                        Create vault
                    </Button>
                    <Button variant="secondary" onClick={() => navigate('WELCOME')}>
                        Back
                    </Button>
                    <FormError>{createError}</FormError>
                </div>
            </form>
        </OnboardingLayout>
    );
};
