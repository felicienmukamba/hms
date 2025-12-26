import { PropsWithChildren, ReactNode } from 'react';
import PremiumLayout from './Layout';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    return (
        <PremiumLayout header={header}>
            {children}
        </PremiumLayout>
    );
}

