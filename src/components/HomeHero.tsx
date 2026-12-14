import { motion } from "framer-motion";
import heroImage from "../assets/hero/side_hero.jpg";

export default function HomeHero() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 md:px-10 py-10 md:py-16 flex flex-col gap-8 md:gap-10">
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="font-bold italic text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug text-alef-ink text-center"
      >
        Alef Research is building the foundations for humanity's utopian future beyond Earth
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="w-full max-w-xl mx-auto rounded-2xl overflow-hidden shadow-lg shadow-black/20 border border-alef-gold/30"
      >
        <img
          src={heroImage}
          alt="Concept art of the outer structures on Alef Research's hollowed-asteroid cities"
          className="w-full h-auto object-cover"
          loading="eager"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="font-semibold italic text-alef-ink text-sm md:text-base leading-relaxed text-left space-y-4"
      >
        <p>
          We are designing all techno-social systems required for humans to 
          reach the kosmos ( space ) and live and travel in the kosmos, 
          in a simple, natural, intellectual, democratic and harmonious way.
        </p>
        <p>
          We are the only company on Earth with the design capability and
          the social ideology to enable any human from any Earthen society and
          every human society to be able to get to the kosmos in mass numbers and 
          live in the kosmos in mass numbers, without that human spending 
          a single rupee or be of privileged classes.
        </p>
        <p>
          Towards this we are re-building all human techno-social systems 
          using simple ideas... some ideas old, some ideas of others in the now 
          and some our ideas.
        </p>
        <p>
          {'\u2002'}{'\u2002'}{'\u2002'}{'\u2002'}{'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Our radical techno ideas include designing machines which don't require
          electricity, like our wearable computer called Dune Buk 
          which is largely driven by sound... or using simple old ideas like 
          using airship method to ascend and descend worlds, 
          and this airship of ours we call Zarra-A... or using biological elements
          in our systems like in our kosmos suit ( space suit ) called 
          Stillsuit... or other radical ideas like converting suitable asteroids
          into self-sufficient and self-propelled underground human cities 
          we call as Zarra-C, which can travel anywhere in the kosmos.
        </p>
        <p>
          Such radical things are actually required for settlement of the kosmos
          rather than the non-imaginative traditional space industry of now 
          which cannot practically take more than three or four humans beyond 
          the Moon.
        </p>
        <p>
          {'\u2002'}{'\u2002'}{'\u2002'}{'\u2002'}{'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          Our company's techno systems will be defined by simplified engineering,
          gentleness, realness, beauty, circular production, 
          bio-mimicry, biological innovation, decentralized production and
          in this way will be producible in massive numbers anywhere on Earth and 
          anywhere in the kosmos. 
        </p>
        <p>
          Our radical social systems for the kosmos include 
          the equality-based Worker Cooperative way to socially organize
          humans in the kosmos and forwarding of other natural values like
          abolishing feudalism, tax ( including money ), profit, class system,
          competition, tribalism and personal vehicles.
        </p>
        <p>
          {'\u2002'}{'\u2002'}{'\u2002'}{'\u2002'}{'\u2015'}{'\u2015'}{'\u2015'}{'\u273B'}{'\u2015'}{'\u2015'}{'\u2015'}
        </p>
        <p>
          We do not participate in the anti-human, anti-natural, dystopian and 
          presently fashionable "Space economy".
        </p>
        <p>
          We are designing the simple ways towards a unified human utopia 
          spread across the timeless and infinite kosmos.
        </p>
      </motion.div>
    </section>
  );
}
