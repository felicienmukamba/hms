export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    locale: string;
    theme_preference: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    locale: string;
    flash: {
        success: string | null;
        error: string | null;
    };
};
