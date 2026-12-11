import { Footer, Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import 'nextra-theme-docs/style.css';

export const metadata = {
  metadataBase: new URL('https://docs.thewidlarzgroup.com/react-native-video'),
  title: 'React Native Video',
  description: 'Video component for React Native',
  openGraph: {
    title: 'React Native Video',
    description: 'A Video component for React Native',
    images: ['/thumbnail.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'React Native Video',
    description: 'A Video component for React Native',
    images: ['/thumbnail.jpg'],
  },
  icons: { icon: '/favicon.png' },
};

const navbar = (
  <Navbar
    logo={<span>🎬 <strong>Video component</strong> for React Native</span>}
    projectLink="https://github.com/TheWidlarzGroup/react-native-video"
  />
);
const footer = <Footer>Built with ❤️ by <strong>React Native Community</strong></Footer>;

export default async function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&display=swap" rel="stylesheet" />
      </Head>
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/TheWidlarzGroup/react-native-video/tree/master/docs/content"
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
