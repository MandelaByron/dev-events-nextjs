
export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
    {
      image: "/images/event1.png",
      title: "Apple WWDC 2024",
      slug: "apple-wwdc-2024",
      location: "San Jose, CA",
      date: "2024-06-10",
      time: "10:00 AM"
    },
    {
      image: "/images/event2.png",
      title: "Google I/O 2024",
      slug: "google-io-2024",
      location: "Mountain View, CA",
      date: "2024-05-14",
      time: "09:00 AM"
    },
    {
      image: "/images/event3.png",
      title: "Next.js Conf",
      slug: "nextjs-conf-2024",
      location: "Online",
      date: "2024-10-01",
      time: "16:00 PM"
    },
    {
      image: "/images/event4.png",
      title: "JSNation 2024",
      slug: "jsnation-2024",
      location: "Amsterdam, Netherlands",
      date: "2024-06-13",
      time: "09:30 AM"
    },
    {
      image: "/images/event5.png",
      title: "Global Hackathon",
      slug: "global-hackathon-2024",
      location: "Berlin, Germany",
      date: "2024-08-20",
      time: "12:00 PM"
    }
  ];