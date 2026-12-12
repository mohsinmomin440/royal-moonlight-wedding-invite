import type { CSSProperties } from 'react';
import { asset, EVENTS, mapSearchUrl } from '../data/inviteData';
import { SmartImage } from './Skeletons';
import { EventIconSvg, TicketMoonPhase } from './SvgSymbols';

export function CelebrationsSection() {
  return (
    <section className="celebrations rv" aria-label="Wedding functions">
      <div className="lady" data-art="ladyChhatri">
        <SmartImage src={asset('art/lady-chhatri.webp')} alt="" aspectRatio="250 / 369" variant="ghost" priority="low" />
      </div>

      <div className="panel">
        <h2>The Celebrations</h2>
        <p className="lead">Two days of colour, music and blessings</p>
      </div>

      <div className="fns" id="trail">
        {EVENTS.map((ev) => {
          const style: CSSProperties = {
            ['--ev' as string]: ev.color,
            ['--k' as string]: ev.k,
          };

          return (
            <article className="ev" key={ev.k} style={style}>
              <div className="ev-art" data-art={ev.artSlot}>
                <SmartImage
                  src={ev.artSrc}
                  alt=""
                  aspectRatio={ev.artAspect}
                  variant="ghost"
                  priority="low"
                />
              </div>

              <div className="tk">
                <div className="stub">
                  <TicketMoonPhase arcX={ev.phaseArcX} sweep={ev.phaseSweep} />
                  <div className="info-date">
                    <span className="d">{ev.day}</span>
                    <span className="m">{ev.month}</span>
                    <span className="wd">{ev.weekday}</span>
                  </div>
                </div>

                <div className="body">
                  <EventIconSvg type={ev.icon} />
                  <h3>{ev.title}</h3>
                  <span className="rule" aria-hidden="true" />
                  <div className="time">{ev.time || 'Time to be announced'}</div>
                  <div className="place">{ev.place || 'Venue to be announced'}</div>
                  {ev.dress && (
                    <div className="dress">
                      <i />
                      <span className="dtext">{ev.dress}</span>
                    </div>
                  )}
                  {ev.place && (
                    <a
                      className="btn ghost"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={ev.mapUrl || mapSearchUrl(ev.place)}
                    >
                      View on Map
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
