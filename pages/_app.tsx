
import type { AppProps } from "next/app";
import "../styles/globals.css";
export default function App({ Component, pageProps }: AppProps) {
  return <>
    <div className="header">
      <div>
        <h1>SharkTime</h1>
        <div className="by">by Brian Kimball</div>
      </div>
    </div>
    <div className="container"><Component {...pageProps} /></div>
    <div className="nav">
      <a href="/today">Today</a><a href="/calendar">Calendar</a><a href="/spots">Spots</a><a href="/gear">Gear</a><a href="/status">Status</a>
    </div>
  </>;
}
