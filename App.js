import { useEffect, useState } from "react";
import Prayer from "./components/Prayer";

function App() {
  const [prayertime,setprayertime] = useState({})
  const [datetime,setdatetime] = useState("")
  const [city,setcity] = useState("Damascus")
const cities = [
  {name:"دمشق" , value:"Damascus"},
  {name:"حمص" , value:"Homs"},
  {name:"حلب" , value:"Aleppo"},
  {name:"اللاذقية" , value:"Latakia"},
  {name:"حماة" , value:"Hama"},
  {name:"طرطوس" , value:"Tartous"}
]

useEffect(() => {
  const fetchPrayerTimes = async () =>{
    try{

      const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/12-02-2026?city=Eg&country=${city}`)
      const data_prayer = await response.json()
      setprayertime(data_prayer.data.timings)
      setdatetime(data_prayer.data.date.gregorian.date)
      console.log(data_prayer.data.timings)
    }catch(error){
      console.error(error)
    }
  }
  fetchPrayerTimes()
},[city])

const formatTimes = (time) => {
  if(!time){
    return "00:00"
  }
  let [hours,minutes] = time.split(":").map(Number)
  const perd = hours >= 12 ? "PM" : "AM"
  hours = hours % 12 || 12
  return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${perd}`
}

  return (
  <section>
    <div className="container">
      <div className="top-sec">
        <div className="city">
          <h3>المدينة</h3>
          <select onChange={(e) => setcity(e.target.value)}> 
            {cities.map((city) => (
              <option key={city.value} value={city.value}>{city.name}</option>
            ))}
          </select>

        </div>
        <div className="date">
          <h3>التاريخ</h3>
          <h4>{datetime}</h4>
        </div>
      </div>
      <hr></hr>

      <Prayer name={"الفجر :"} time={formatTimes(prayertime.Fajr)}/>
      <Prayer name={"الظهر :"} time={formatTimes(prayertime.Dhuhr)}/>
      <Prayer name={"العصر :"} time={formatTimes(prayertime.Asr)}/>
      <Prayer name={"المغرب :"} time={formatTimes(prayertime.Maghrib)}/>
      <Prayer name={"العشاء :"} time={formatTimes(prayertime.Isha)}/>
    </div>
      
  </section>
    );
}

export default App;
