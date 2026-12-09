import { clsx } from 'clsx';
import type { FC, MouseEventHandler, PropsWithChildren } from 'react';

import styles from './Button.module.css';

interface Props extends PropsWithChildren {
    disabled?: boolean;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    type?: HTMLButtonElement['type'];
    variant?: 'primary' | 'secondary';
}

export const Button: FC<Props> = ({
    children,
    disabled = false,
    onClick,
    variant = 'primary',
    type = 'button',
}) => {
    return (
        <button
            className={clsx(styles.root, { [styles.secondary]: variant === 'secondary' })}
            disabled={disabled}
            onClick={onClick}
            type={type}
        >
            {children}
        </button>
    );
};
