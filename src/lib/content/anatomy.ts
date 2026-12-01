import type { Subject } from "@/lib/content-types";

import { cardiovascular } from "@/lib/anatomy/systems/cardiovascular";
import { digestive } from "@/lib/anatomy/systems/digestive";
import { endocrine } from "@/lib/anatomy/systems/endocrine";
import { integumentary } from "@/lib/anatomy/systems/integumentary";
import { lymphatic } from "@/lib/anatomy/systems/lymphatic";
import { muscular } from "@/lib/anatomy/systems/muscular";
import { nervous } from "@/lib/anatomy/systems/nervous";
import { reproductive } from "@/lib/anatomy/systems/reproductive";
import { respiratory } from "@/lib/anatomy/systems/respiratory";
import { senseOrgans } from "@/lib/anatomy/systems/sense-organs";
import { skeletal } from "@/lib/anatomy/systems/skeletal";
import { urinary } from "@/lib/anatomy/systems/urinary";

/**
 * Anatomy & Physiology.
 *
 * The only subject whose entries carry a `placement`, so the only one
 * rendered in the 3D viewer. Its topics keep the "body system"
 * vocabulary because that is what they are.
 */
export const anatomy: Subject = {
  id: "anatomy",
  name: "Anatomy & Physiology",
  short: "Anatomy",
  kind: "subject",
  color: "#d7263d",
  hasModel: true,
  tagline: "The structure of the body and how each part works.",
  overview: {
    school:
      "Anatomy is what the body is made of and where everything sits; physiology is how it works. Together they are the foundation every other health subject builds on.",
    nursing:
      "Structure and function tied to assessment and care: what you are palpating, what a sign means, and why a patient deteriorates the way they do. Every observation you take is a physiological measurement.",
    mbbs:
      "Regional and systemic anatomy with relations, blood supply and innervation, alongside the physiology of each system and the clinical correlates that make them examinable — from surface markings to the mechanism behind a presenting sign.",
  },
  // Ordered roughly as a course runs: structure and movement, then the
  // great systems, then the glands, defences, senses and reproduction.
  topics: [
    skeletal,
    muscular,
    cardiovascular,
    respiratory,
    nervous,
    digestive,
    urinary,
    endocrine,
    lymphatic,
    reproductive,
    senseOrgans,
    integumentary,
  ],
};
