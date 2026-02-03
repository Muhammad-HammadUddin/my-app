import React from 'react'
import Explorebtn from './components/Explorebtn'
import EventCard from './components/EventCard'
import { events } from '@/lib/constants'




const Page = () => {
  
  return (
    <section>
      <h1 className='text-center'>
        The Hub for Every Dev<br/>Event you Can't Miss
      </h1>
      <p className="text-center mt-5">Hackathons,Meetups,and Conferences,All in One Place</p>

      <Explorebtn/>
      <div className="mt-20 space-y-2">

      </div>
      <ul className='events'>
        {events.map((event)=>
         (
          <li key={event.title}>

          <EventCard {...event}/>
          </li>
         ))}

      </ul>


    </section>
  )
}

export default Page


