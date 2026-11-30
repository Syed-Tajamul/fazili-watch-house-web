import type React from "react";

import { Container, Eyebrow } from "@/components/general/BaseComponents";
import type { BrandEditTheme } from "@/lib/brand-presets";
import type { WatchBrand } from "@/lib/store-data";

interface BrandStoryProps {
  brand: WatchBrand;
  theme: BrandEditTheme | WatchBrand["theme"];
}

function EditorialNotes({
  items,
}: {
  items: Array<[string, string, string]>;
}) {
  return (
    <Container className="edit-notes">
      {items.map(([num, title, body]) => (
        <article key={num}>
          <span>{num}</span>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </Container>
  );
}

export const BrandStory: React.FC<BrandStoryProps> = ({ theme }) => {
  if (theme === "timex") {
    return (
      <EditorialNotes
        items={[
          [
            "01",
            "A retro point of view",
            "Look for familiar proportions, a playful dial, or a favourite from another era.",
          ],
          [
            "02",
            "An everyday companion",
            "Find a style that goes from your first coffee to your last plan.",
          ],
          [
            "03",
            "A story of your own",
            "Pick the watch that feels like you. Let the memories follow.",
          ],
        ]}
      />
    );
  }

  if (theme === "police") {
    return (
      <section className="police-manifesto container mx-auto px-5 md:px-8 lg:px-[52px]">
        <Eyebrow>THE CITY IS YOUR BACKDROP</Eyebrow>
        <h2>
          Small detail.
          <br />
          <em>Big presence.</em>
        </h2>
        <p>
          Choose a strong dial, a striking bracelet, or a darker finish. Wear
          the detail that makes your whole look feel complete.
        </p>
      </section>
    );
  }

  if (theme === "kenneth-cole") {
    return (
      <Container className="kenneth-story">
        <span>THE CONSIDERED CITY EDIT</span>
        <h2>
          From your morning meeting
          <br />
          to <em>your own time.</em>
        </h2>
        <p>
          Texture, proportion and a polished finish. Find a versatile companion
          that adds something to your day without asking for all the attention.
        </p>
      </Container>
    );
  }

  if (theme === "ducati") {
    return (
      <EditorialNotes
        items={[
          [
            "01",
            "The starting line",
            "Discover a look with a strong case, readable face and a little racing attitude.",
          ],
          [
            "02",
            "The details count",
            "Red accents, dynamic shapes and purposeful proportions set the tone.",
          ],
          [
            "03",
            "Find your pace",
            "Wear the spirit. Choose the style that moves with your day.",
          ],
        ]}
      />
    );
  }

  if (theme === "fossil") {
    return (
      <Container className="fossil-story">
        <div>
          <Eyebrow>COLLECT MOMENTS</Eyebrow>
          <h2>
            A little vintage.
            <br />
            <em>A lot of you.</em>
          </h2>
        </div>
        <p>
          Choose warm leather or a polished bracelet. Keep it classic, or try a
          different shape. A great everyday watch should feel like an old
          favourite from the very first day.
        </p>
      </Container>
    );
  }

  if (theme === "tommy-hilfiger") {
    return (
      <EditorialNotes
        items={[
          [
            "01",
            "Easy-going classics",
            "A crisp dial and familiar proportions are an effortless place to start.",
          ],
          [
            "02",
            "A nautical mood",
            "Pair navy and steel with fresh whites, or add a flash of colour.",
          ],
          [
            "03",
            "Everyday weekend",
            "Bring that relaxed, well-dressed feeling to the rest of your week.",
          ],
        ]}
      />
    );
  }

  if (theme === "citizen") {
    return (
      <Container className="citizen-story">
        <Eyebrow className="justify-center">PURPOSE IN EVERY DETAIL</Eyebrow>
        <h2>
          Consider the details.
          <br />
          <em>Discover the difference.</em>
        </h2>
        <p>
          A finely finished dial. A well-considered case. A movement that suits
          your routine. Find a watch with the design and features that matter to
          you.
        </p>
      </Container>
    );
  }

  if (theme === "armani-exchange") {
    return (
      <Container className="armani-story">
        <h2>
          YOUR LOOK.
          <br />
          <span>YOUR SIGNATURE.</span>
        </h2>
        <div>
          <Eyebrow>A SHARPER PERSPECTIVE</Eyebrow>
          <p>
            Build your own uniform. Black on black, polished metal, or a strong
            graphic dial. Your watch is the detail that brings it all together.
          </p>
        </div>
      </Container>
    );
  }

  if (theme === "fastrack") {
    return (
      <Container className="curated-story">
        <div className="story-index">01 / MAIN CHARACTER ENERGY</div>
        <h2>
          Wear your
          <br />
          <em>personality.</em>
        </h2>
        <div className="story-body">
          <p>
            Your rotation deserves a little attitude. Play with colour, choose a
            bold face, or keep it effortlessly casual. The only rule: make it
            feel like you.
          </p>
          <span className="story-signature">Big energy. Small details.</span>
        </div>
      </Container>
    );
  }

  if (theme === "casio") {
    return (
      <Container className="curated-story">
        <div className="story-index">01 / STILL AHEAD OF ITS TIME</div>
        <h2>
          Good design.
          <br />
          <em>Great staying power.</em>
        </h2>
        <div className="story-body">
          <p>
            A familiar digital face. A clean analog dial. The kind of design
            that slips into your everyday life and stays there. Explore a
            collection with a little nostalgia and plenty of character.
          </p>
          <span className="story-signature">
            Timeless by design. Yours by choice.
          </span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="curated-story">
      <div className="story-index">01 / THE CONSIDERED EDIT</div>
      <h2>
        For the moments
        <br />
        <em>you want to keep.</em>
      </h2>
      <div className="story-body">
        <p>
          Some details make all the difference. A rich dial. A familiar weight.
          The watch you reach for before a big day, and every day after.
        </p>
        <span className="story-signature">
          Take your time. Find your favourite.
        </span>
      </div>
    </Container>
  );
};

export default BrandStory;
