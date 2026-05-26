import { author } from "./author";
import { blogPost } from "./blog-post";
import { caseStudy } from "./case-study";
import { contactDetails } from "./contact-details";
import { faq } from "./faq";
import { homepage } from "./homepage";
import { seo } from "./seo";
import { service } from "./service";
import { teamMember } from "./team-member";
import { testimonial } from "./testimonial";

export const schemaTypes = [
  seo,
  homepage,
  service,
  caseStudy,
  blogPost,
  author,
  testimonial,
  teamMember,
  faq,
  contactDetails
];
