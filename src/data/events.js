import reactImg from "../assets/images/react-conference.jpg";
import aiImg from "../assets/images/ai-workshop.jpg";
import webImg from "../assets/images/web-summit.jpg";

const events = [
  {
    id: 1,
    title: "React Conference 2026",
    date: "15 August 2026",
    location: "Hyderabad",
    price: 999,
    image: reactImg,
    description: "Learn React from industry experts.",
  },

  {
    id: 2,
    title: "AI Workshop",
    date: "20 August 2026",
    location: "Bangalore",
    price: 1499,
    image: aiImg,
    description: "Hands-on Artificial Intelligence workshop.",
  },

  {
    id: 3,
    title: "Web Development Summit",
    date: "28 August 2026",
    location: "Chennai",
    price: 799,
    image: webImg,
    description: "Latest trends in web development.",
  },
];

export default events;
