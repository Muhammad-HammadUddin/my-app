
export type EventItem={
    title:string,
    image:string,
    slug:string,
    location:string,
    date:string,
    time:string
}
export const events:EventItem[] = [
  {
    title: "React Conf 2024",
    image: "/images/event1.png",
    slug: "react-conf-2024",
    location: "Las Vegas, NV",
    date: "May 15-16, 2024",
    time: "9:00 AM - 5:00 PM"
  },
  {
    title: "Google I/O 2024",
    image: "/images/event2.png",
    slug: "google-io-2024",
    location: "Mountain View, CA",
    date: "May 14-16, 2024",
    time: "10:00 AM - 6:00 PM"
  },
  {
    title: "JSConf EU 2024",
    image: "/images/event3.png",
    slug: "jsconf-eu-2024",
    location: "Berlin, Germany",
    date: "June 10-12, 2024",
    time: "8:00 AM - 6:00 PM"
  },
  {
    title: "Major League Hacking Hackathon",
    image: "/images/event4.png",
    slug: "mlh-hackathon-2024",
    location: "San Francisco, CA",
    date: "April 20-21, 2024",
    time: "12:00 PM - 12:00 AM"
  },
  {
    title: "TechCrunch Disrupt 2024",
    image: "/images/event5.png",
    slug: "techcrunch-disrupt-2024",
    location: "San Francisco, CA",
    date: "October 28-30, 2024",
    time: "9:00 AM - 5:00 PM"
  },
  {
    title: "PyCon US 2024",
    image: "/images/event6.png",
    slug: "pycon-us-2024",
    location: "Pittsburgh, PA",
    date: "May 15-23, 2024",
    time: "9:00 AM - 5:00 PM"
  }
];
