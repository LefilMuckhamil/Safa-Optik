import { useState } from 'react'
import { doctor } from '../data/content.js'
import { PhotoPlaceholder } from './PhotoPlaceholder.jsx'

function getTodayName() {
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(new Date())
}

export function DokterMata() {
  const today = getTodayName()
  const [selectedDay, setSelectedDay] = useState(
    doctor.schedule.find(({ day }) => day.toLowerCase() === today)?.day ??
      doctor.schedule[0].day,
  )
  const selectedSchedule = doctor.schedule.find(
    ({ day }) => day === selectedDay,
  )

  return (
    <section className="doctor-section" id="dokter-mata" data-reveal>
      <div className="section-wrap">
        <div className="section-heading">
          <p className="eyebrow">Praktik dokter</p>
          <h2>Dokter spesialis mata</h2>
        </div>
        <div className="doctor-layout">
          <PhotoPlaceholder
            description={doctor.photoDescription}
            className="doctor-photo"
          />
          <div className="doctor-information">
            <h3>{doctor.name}</h3>
            <p className="doctor-expertise">
              Keahlian: {doctor.expertise}
            </p>
            <div className="schedule">
              <h4>Jadwal praktik</h4>
              <div className="schedule-days" aria-label="Pilih hari praktik">
                {doctor.schedule.map(({ day }) => {
                  const isToday = day.toLowerCase() === today
                  const isSelected = day === selectedDay

                  return (
                    <button
                      className={`day-button${isSelected ? ' day-selected' : ''}${isToday ? ' day-today' : ''}`}
                      key={day}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedDay(day)}
                    >
                      {day}
                      {isToday && <span className="today-label">Hari ini</span>}
                    </button>
                  )
                })}
              </div>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Hari</th>
                    <th scope="col">Jam</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">{selectedSchedule.day}</th>
                    <td>{selectedSchedule.time}</td>
                  </tr>
                </tbody>
              </table>
              <p className="schedule-note">
                Silakan konfirmasi jadwal praktik sebelum berkunjung.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
