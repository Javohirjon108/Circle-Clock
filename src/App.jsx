import { useState, useRef, useEffect } from "react";
import "./App.css";
function App() {
  const [clock, setClock] = useState(new Date());
  const [arr, setArr] = useState([]);
  const months = [ "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr" ];
  let [start, setStart] = useState(false);
  let hour = useRef(null),
    minute = useRef(null),
    secund = useRef(null);
  useEffect(() => {
    if (!start) return;
    let tick = () => {
      const date = new Date();
      let hours = date.getHours() * 30,
        minutes = date.getMinutes() * 6,
        seconds = date.getSeconds() * 6;
      hour.current.style.transform = `rotateZ(${hours + minutes / 12}deg)`;
      minute.current.style.transform = `rotateZ(${minutes}deg)`;
      secund.current.style.transform = `rotateZ(${seconds}deg)`;
      setClock(new Date());
    };
    tick();
    let int = setInterval(tick, 1000);
    return () => clearInterval(int);
  }, [start]);
  let handlerStart = () => {
    setStart((prew) => !prew);
    setArr((prew) => [
      ...prew,
      {
        hours: clock.getHours(),
        minutes: clock.getMinutes(),
        seconds: clock.getSeconds(),
      },
    ]);
  };
  return (
    <>
      <section className="clock container">
        <div className="clock__container grid">
          <div className="clock__content grid">
            <div className="clock__circle">
              <span className="clock__twelve">12</span>
              <span className="clock__three">3</span>
              <span className="clock__six">6</span>
              <span className="clock__nine">9</span>
              <div className="clock__rounder" />
              <div className="clock__hour" id="clock-hour" ref={hour} />
              <div className="clock__minutes" id="clock-minutes" ref={minute} />
              <div className="clock__seconds" id="clock-seconds" ref={secund} />
              <div className="clock__theme">
                <i className="fa-solid fa-moon" id="theme-button"></i>
              </div>
            </div>
            <div className="div">
              {start && (
                <div className="clock__text">
                  <div className="clock__text-hour" id="text-hour">
                    {" "}
                    {clock.getHours() < 10
                      ? "0" + clock.getHours()
                      : clock.getHours()}
                    :{" "}
                  </div>
                  <div className="clock__text-minutes" id="text-minutes">
                    {clock.getMinutes() < 10
                      ? "0" + clock.getMinutes()
                      : clock.getMinutes()}
                    :
                  </div>
                  <div className="clock__text-minutes" id="text-minutes">
                    {clock.getSeconds() < 10
                      ? "0" + clock.getSeconds()
                      : clock.getSeconds()}{" "}
                  </div>
                </div>
              )}
              {start && (
                <div className="clock__date">
                  <span id="date-day">
                    {clock.getDate() < 10
                      ? "0" + clock.getDate()
                      : clock.getDate()}
                    ,{" "}
                  </span>
                  <span id="date-month">{months[clock.getMonth()]}, </span>
                  <span id="date-year">{clock.getFullYear()}-year </span>
                </div>
              )}
              {start ? (
                <button className="tugma" onClick={() => setStart((prew) => !prew)}>Stop</button>
              ) : (
                <button className="tugma" onClick={() => handlerStart()}>Start</button>
              )}
            </div>
          </div>

          <a
            href="https://t.me/Xamdamb0yev/"
            target="_blank"
            className="clock__logo"
          >
            I'm
          </a>
        </div>
        <div className="lists">
          {arr &&
            arr.map((val, ind) => {
              console.log(val);
              let { hours, minutes, seconds } = val;
              return (
                <div>
                  <span>{ind + 1}.</span>{" "}
                  <span>
                    {hours}:{minutes}:{seconds}
                  </span>{" "}
                  (
                  <span>
                    {months[clock.getMonth()]}, {clock.getDate()}-kun,{" "}
                    {clock.getFullYear()}-yil
                  </span>
                  )
                </div>
              );
            })}
        </div>
      </section>
    </>
  );
}

export default App;
