// pages/_app.js
import "@/styles/globals.css";
import Header from "../components/Header"; // make sure this path is correct

export default function App({ Component, pageProps }) {
  return (
    <>
      <Header />           
      <main className="pt-[70px]">  
        <Component {...pageProps} />
      </main>
    </>
  );
}
