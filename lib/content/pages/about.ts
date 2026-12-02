import { photos } from "../local-media";
import { links } from "../settings";
import type { SitePage } from "../schema";

export const about = {
  path: "/about-us",
  title: "About Dundeal Building | Experienced Hawke’s Bay Builders",
  description: "Learn about Dundeal Building, a hands-on Hawke’s Bay building company led by Sam, with 23 years of experience and a long-serving local team.",
  hero: {
    heading: "Experience Behind Every Build",
    intro: "Led by Sam and supported by a longstanding team, Dundeal Building brings experience, practical advice and genuine care to every project across Hawke’s Bay from day one.",
    image: photos.aboutHero,
    actions: [links.contactUs, links.ourServices],
  },
  blocks: [
    {
      blockType: "split",
      eyebrow: "Who We Are",
      title: "Where Experience Leads",
      paragraphs: [
        "Sam’s path into building began in Australia, where he moved at 17 to play professional rugby. Alongside rugby, he was given a job in construction and quickly discovered that building was the career he truly enjoyed. After returning to New Zealand, Sam stepped away from professional rugby and committed himself fully to learning the trade.",
        "He spent around eight years gaining practical experience before completing his apprenticeship, having already worked on and managed major residential projects. With approximately 23 years in the industry, Sam is now an experienced Licensed Building Practitioner who remains hands-on with clients and worksites. His straightforward, practical approach has shaped Dundeal Building since he founded the company in 2009.",
      ],
      image: photos.outdoorCard,
      imageSide: "right",
      cta: links.contactUs,
    },
    {
      blockType: "team",
      eyebrow: "Our Team",
      title: "The Right Builder For The Right Client",
      intro: "Dundeal Building is made up of experienced, long-standing builders who know how to keep a project moving and make clients feel looked after. Sam stays hands on throughout the process, while trusted team members like Kaylin, Jake and Sammy bring years of knowledge to site. Every project is matched with the right builder, helping clients feel comfortable, understood and supported from first meeting through to handover.",
      image: photos.teamCrew,
    },
    {
      blockType: "mission",
      eyebrow: "Our Mission",
      title: "“Built With Genuine Care”",
      intro: "From new homes to renovations and outdoor spaces, Dundeal Building guides Hawke’s Bay clients with experienced builders, practical advice, quality workmanship and genuine care throughout projects.",
      image: photos.newBuildCard,
    },
    { blockType: "values", cta: links.ourServices },
    { blockType: "credentials" },
    { blockType: "contact", layout: "details" },
  ],
} satisfies SitePage;
