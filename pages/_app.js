import { Hanken_Grotesk } from "next/font/google";
import Layout from "@/components/Layout";
import "@/styles/globals.css";

// next/font downloads the font when the site is built, so the browser doesn't call Google
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });

// _app wraps every page: the layout (navbar + footer) is shared by all of them
export default function App({ Component, pageProps }) {
  return (
    <div className={hanken.className}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
