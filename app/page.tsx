'use client';

import { useState } from 'react';

const days = [
  { date: '17 FEB', place: 'Osaka · Kansai Airport', title: 'Arrival in Japan', notes: ['Arrive at Kansai International Airport', 'Pick up Toyota rental car', 'Stay: Hatago Inn Kansai Airport'] },
  { date: '18 FEB', place: 'Kobe · Amagasaki', title: 'Kobe Exploration', notes: ['Travel toward Kobe', 'Explore the planned Kobe stops', 'Stay: Y’s Hotel Amagasaki'] },
  { date: '19 FEB', place: 'Kyoto', title: 'Journey to Kyoto', notes: ['Drive to Kyoto', 'Explore Kyoto city', 'Stay: Loisir Hotel Kyoto Toji'] },
  { date: '20 FEB', place: 'Kyoto', title: 'Kyoto Heritage Day', notes: ['Visit selected temples and cultural sites', 'Enjoy local food and neighbourhood walks'] },
  { date: '21 FEB', place: 'Biwako Valley', title: 'Winter & Snow Experience', notes: ['Biwako Valley visit', 'Return to Kyoto'] },
  { date: '22 FEB', place: 'Kyoto', title: 'Kyoto Discovery', notes: ['Continue the Kyoto itinerary', 'Stay: Loisir Hotel Kyoto Toji'] },
  { date: '23 FEB', place: 'Takayama', title: 'Scenic Drive to Takayama', notes: ['Travel toward Hida Takayama', 'Stay: Tabino Hotel Hida Takayama'] },
  { date: '24 FEB', place: 'Takayama', title: 'Hida Takayama', notes: ['Explore Takayama and nearby attractions', 'Second night in Takayama'] },
  { date: '25 FEB', place: 'Osaka', title: 'Return to Osaka', notes: ['Return Toyota rental car', 'Travel to Osaka', 'Stay: Hotel Relief Namba Daikokuchou'] },
  { date: '26 FEB', place: 'Osaka', title: 'Osaka City Day', notes: ['Explore Osaka at your own pace', 'Final full day in Japan'] },
  { date: '27 FEB', place: 'Departure', title: 'Farewell Japan', notes: ['Check out and travel to the airport', 'Departure day'] },
];

const hotels = [
  ['17–18 FEB', 'Hatago Inn Kansai Airport', '1 night', 'Kansai Airport'],
  ['18–19 FEB', 'Y’s Hotel Amagasaki', '1 night', 'Amagasaki'],
  ['19–23 FEB', 'Loisir Hotel Kyoto Toji', '4 nights', 'Kyoto'],
  ['23–25 FEB', 'Tabino Hotel Hida Takayama', '2 nights', 'Takayama'],
  ['25–27 FEB', 'Hotel Relief Namba Daikokuchou', '2 nights', 'Osaka'],
];

export default function Home() {
  const [activeDay, setActiveDay] = useState(0);
  const day = days[activeDay];
  const route = 'https://www.google.com/maps/dir/Osaka/Kobe/Kyoto/Biwako+Valley/Takayama/Osaka/';
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top"><span className="monogram">雪</span><span>JAPAN <b>WINTER JOURNEY</b><small>17–27 FEBRUARY 2027</small></span></a>
        <nav><a href="#overview">Overview</a><a href="#itinerary">Itinerary</a><a href="#stays">Hotels</a><a href="#map">Travel map</a></nav>
        <a className="nav-cta" href="#itinerary">Explore trip ↗</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-shade" />
        <div className="hero-copy">
          <div className="eyebrow">✧ JAPAN WINTER COLLECTION · 2027</div>
          <h1>A winter journey<br/><i>through Japan.</i></h1>
          <p>From the energy of Osaka to the timeless streets of Kyoto and the alpine charm of Takayama.</p>
          <div className="hero-facts"><span>▦ &nbsp;17–27 FEB 2027</span><span>⌖ &nbsp;OSAKA · KOBE · KYOTO · TAKAYAMA</span></div>
          <a className="gold-button" href="#itinerary">EXPLORE THE JOURNEY　↗</a>
        </div>
        <div className="hero-label">11 DAYS <span>·</span> 10 NIGHTS</div>
      </section>

      <section className="stats" id="overview">
        <div><small>TRIP DURATION</small><strong>11 <em>Days</em></strong></div>
        <div><small>HOTEL NIGHTS</small><strong>10 <em>Nights</em></strong></div>
        <div><small>DESTINATIONS</small><strong>04 <em>Regions</em></strong></div>
        <div><small>TRAVEL STYLE</small><strong>ROAD <em>Trip</em></strong></div>
      </section>

      <section className="section" id="itinerary">
        <div className="section-heading"><div><div className="eyebrow dark">YOUR JOURNEY, DAY BY DAY</div><h2>Daily itinerary</h2><p>Select a day to explore the travel plan.</p></div><span className="tag">11 DAYS / 2027</span></div>
        <div className="itinerary">
          <div className="day-list">{days.map((d,i)=><button key={d.date+d.place} className={activeDay===i?'day active':'day'} onClick={()=>setActiveDay(i)}><b>DAY {String(i+1).padStart(2,'0')}</b><span>{d.date}</span><label>{d.place}</label><span>›</span></button>)}</div>
          <article className="day-card"><div className="eyebrow dark">DAY {String(activeDay+1).padStart(2,'0')}　·　{day.date} 2027</div><h3>{day.title}</h3><p className="place">⌖　{day.place}</p><div className="rule"/>{day.notes.map((n,i)=><div className="activity" key={i}><span>✦</span>{n}</div>)}<a className="text-link" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(day.place+', Japan')} target="_blank" rel="noreferrer">OPEN THIS DAY IN GOOGLE MAPS ↗</a></article>
        </div>
      </section>

      <section className="section soft" id="stays">
        <div className="section-heading"><div><div className="eyebrow dark">REST & RECHARGE</div><h2>Hotel schedule</h2><p>Accommodation summary based on the booking overview.</p></div><span className="tag">10 NIGHTS</span></div>
        <div className="hotel-grid">{hotels.map(h=><article className="hotel" key={h[1]}><div className="hotel-symbol">⌂</div><small>{h[0]} · {h[2]}</small><h3>{h[1]}</h3><p>{h[3]}</p></article>)}</div>
      </section>

      <section className="section map-section" id="map">
        <div><div className="eyebrow dark">THE ROAD AHEAD</div><h2>Across Japan</h2><p>Connect the cities and mountain landscapes of your winter journey.</p><div className="route">{['Osaka','Kobe','Kyoto','Biwako Valley','Takayama','Osaka'].map((p,i)=><div key={p+i}><span>{String(i+1).padStart(2,'0')}</span>{p}</div>)}</div><a className="text-link" href={route} target="_blank" rel="noreferrer">OPEN ROUTE IN GOOGLE MAPS ↗</a></div>
        <div className="map-visual"><div className="map-caption">WINTER ROAD TRIP<br/>HONSHU · JAPAN</div><span className="map-point p1">OSAKA</span><span className="map-point p2">KOBE</span><span className="map-point p3">KYOTO</span><span className="map-point p4">BIWAKO</span><span className="map-point p5">TAKAYAMA</span><div className="map-path"/></div>
      </section>

      <section className="closing"><div className="eyebrow">TRAVEL WELL · TRAVEL TOGETHER</div><h2>Let the winter memories begin.</h2><p>Japan · February 2027</p></section>
      <footer>JAPAN WINTER JOURNEY 2027 <span>PERSONAL TRAVEL PLANNER · PUBLIC VIEW</span></footer>
      <div className="disclaimer">Planning preview: itinerary stops, route distances, driving times, attraction hours and prices still require verification against the final trip document. Flight numbers and individual payment information are intentionally excluded.</div>
    </main>
  );
}
