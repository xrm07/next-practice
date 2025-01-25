import { Head, Html, Main, NextScript } from 'next/document';

export const Document = () => {
  return (
    <Html lang='ja'>
      <Head />
      <body className='antialiased'>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
