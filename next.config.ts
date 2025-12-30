
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    images: {
        domains: ['panel.newtrendy.pl', 'data.newtrendy.pl', 'localhost', 'developers.newtrendy.usermd.net', 'player.newtrendy.usermd.net'],
    }
};

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts');
export default withNextIntl(nextConfig);