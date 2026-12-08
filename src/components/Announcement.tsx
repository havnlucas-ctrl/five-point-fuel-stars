import { Star } from "lucide-react";

const phrases = ["JUST BLEND AND GO", "FUEL BEFORE", "RECOVER AFTER"];
export function Announcement() {
  return <div className="announcement" aria-label={phrases.join(". ")}><div className="announcement-track" aria-hidden="true">{[0, 1].map(copy => <div className="announcement-group" key={copy}>{[0, 1, 2].flatMap(repeat => phrases.map(phrase => <span key={`${repeat}-${phrase}`}>{phrase}<Star size={12} fill="currentColor" /></span>))}</div>)}</div></div>;
}