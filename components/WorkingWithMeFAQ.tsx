'use client';

import { useState, useId } from 'react';

type FAQ = {
  question: string;
  answer: string;
  modellingOnly?: boolean;
};

type FAQCategory = {
  id: string;
  label: string;
  questions: FAQ[];
};




const faqCategories: FAQCategory[] = [
  {
    id: 'hiring',
    label: 'Hiring & Project Scope',
    questions: [
      {
        question:
          'Can I hire you for both photography and modelling on a brand campaign?',
        answer:
          'Yes. You can book me as a photographer, a model or both for the same campaign. Each service is quoted separately based on the creative brief, shoot duration, deliverables and commercial usage.',
        modellingOnly: true,
      },
      {
        question:
          'Do you work directly with brands or through creative and advertising agencies?',
        answer:
          'Both. I work directly with brands, founders and marketing teams, as well as advertising agencies, creative studios and production companies. I’m happy to lead the creative development or work from an existing campaign brief.',
      },
      {
        question:
          'Can I book you for a photography assignment outside Lagos?',
        answer:
          'Yes. I’m based in Lagos, Nigeria, but available for photography assignments nationwide and internationally. For shoots outside Lagos, travel, accommodation, local transportation and equipment logistics will be factored into your project quote.',
      },
      {
        question:
          'Do you take on individual photography assignments and larger commercial campaigns?',
        answer:
          'Yes. You can book me for an individual headshot, a small product shoot or a full-scale commercial photography campaign. My rates and production requirements vary depending on the shoot duration, number of images and intended usage.',
      },
    ],
  },
  {
    id: 'production',
    label: 'Creative Direction & Production',
    questions: [
      {
        question:
          'Is creative direction included in your commercial photography services?',
        answer:
          'Yes, if required. I can develop the creative concept, moodboard, lighting direction and shot list for your campaign. Creative direction is factored into your quote based on how much preparation and concept development the project requires.',
      },
      {
        question:
          'Can you manage a photography project from concept development to final delivery?',
        answer:
          'Absolutely. I can handle the entire photography process, including concept development, shoot preparation, photography and final image delivery. You’ll have an opportunity to approve the creative direction before production and review the selected images before final retouching.',
      },
      {
        question:
          'Can you source models, stylists, makeup artists and studio locations for a commercial shoot?',
        answer:
          'If your project requires additional talent, styling, makeup or a particular studio setup, we can discuss sourcing and coordination during production planning. I’m also happy to work with professionals your team already has in mind. Third-party talent, crew, studio hire and other production expenses will be identified separately in the project quote.',
      },
      {
        question:
          'Can you work with our existing campaign brief, brand guidelines and production team?',
        answer:
          'Yes. If your marketing team or agency has already developed the campaign concept, I can work from your creative brief, moodboard, brand guidelines and shot list. We’ll review the requirements together before production, including lighting, composition, image formats and intended placements, so the photography fits into the wider campaign.',
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing & Booking',
    questions: [
      {
        question:
          'Do you charge per shoot, per day or per project?',
        answer:
          'I charge by the session, half-day, full-day or project, depending on the assignment. You can view my photography packages on the individual service pages. Larger commercial campaigns are quoted separately based on your requirements.',
      },
      {
        question:
          'What production costs are included in your commercial photography quote?',
        answer:
          'Your quote covers the agreed photography fees, creative preparation, image editing, retouching and commercial usage. Additional production costs, including studio hire, models, stylists, makeup artists, props and travel, are itemised separately.',
      },
      {
        question:
          'How far in advance should we book you for a commercial campaign?',
        answer:
          'I recommend getting in touch at least two to four weeks before your preferred shoot date. Campaigns requiring model casting, location sourcing, custom sets or extensive creative development may need additional preparation. Short-notice bookings are subject to availability.',
      },
    ],
  },
  {
    id: 'deliverables',
    label: 'Deliverables & Commercial Usage',
    questions: [
      {
        question:
          'Are commercial image usage rights included in your photography rates?',
        answer:
          'Commercial usage rights are agreed as part of your photography quote. Licensing fees depend on the intended marketing channels, usage duration, geographical reach and exclusivity requirements. Any usage restrictions or additional licensing costs will be outlined before booking.',
      },
      {
        question:
          'Are retouching and post-production included in your photography services?',
        answer:
          'Yes. My photography packages include colour correction, exposure adjustments and retouching of the agreed number of final images. Advanced retouching, complex compositing and additional image edits can be quoted separately.',
      },
      {
        question:
          'Can you work around fixed campaign launch dates and production deadlines?',
        answer:
          'Yes. If your photography is tied to a product launch, seasonal collection, website launch or advertising campaign, share those dates during the initial enquiry. We can work backwards from the delivery deadline to account for creative preparation, shoot days, image selection and post-production. The final schedule is agreed before the booking is confirmed.',
      },
    ],
  },
  {
    id: 'partnerships',
    label: 'Ongoing Brand Partnerships',
    questions: [
      {
        question:
          'Do you offer monthly photography packages for brands that need regular content?',
        answer:
          'Yes. If your marketing team needs fresh imagery every month, I can put together a recurring photography package. This could include dedicated shoot days, creative planning and a set number of retouched images delivered each month.',
      },
      {
        question:
          'Can we book you for multiple product launches or seasonal campaigns throughout the year?',
        answer:
          'Yes. You can book me for multiple campaigns throughout the year without committing to a monthly photography package. We can agree on provisional shoot dates in advance and finalise the creative brief and deliverables for each campaign closer to production.',
      },
    ],
  },
];

export default function WorkingWithMeFAQ({
  photographyOnly = false,
}: {
  photographyOnly?: boolean;
}) {
  const [activeCategory, setActiveCategory] =
    useState('hiring');

  const [openQuestion, setOpenQuestion] =
    useState<number | null>(null);

  const instanceId = useId();

  const currentCategory =
    faqCategories.find(
      (category) => category.id === activeCategory
    ) ?? faqCategories[0];

  const questions = currentCategory.questions.filter(
    (faq) => !photographyOnly || !faq.modellingOnly
  );

  function changeCategory(categoryId: string) {
    setActiveCategory(categoryId);
    setOpenQuestion(null);
  }

  function toggleQuestion(index: number) {
    setOpenQuestion((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section
      className="creative-section shell muiz-faq"
      id="faq"
    >
      <p className="eyebrow muiz-faq-eyebrow">
        02 / Working with me
      </p>

<div className="muiz-faq-heading">
  <h2>
    Everything You Need to <br />
    Know About My Services.
  </h2>
</div>

      <div className="muiz-faq-content">

        {/* Category navigation */}
        <div
          className="muiz-faq-categories"
          role="group"
          aria-label="Frequently asked question categories"
        >
          {faqCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={
                activeCategory === category.id
              }
              className={`muiz-faq-category ${
                activeCategory === category.id
                  ? 'is-active'
                  : ''
              }`}
              onClick={() =>
                changeCategory(category.id)
              }
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div
          className="muiz-faq-accordion"
          aria-label={currentCategory.label}
        >
          {questions.map((faq, index) => {
            const isOpen = openQuestion === index;

            const questionId =
              `${instanceId}-${activeCategory}-${index}-question`;

            const answerId =
              `${instanceId}-${activeCategory}-${index}-answer`;

            return (
              <div
                key={faq.question}
                className={`muiz-faq-item ${
                  isOpen ? 'is-open' : ''
                }`}
              >
                <h3 className="muiz-faq-question">
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      toggleQuestion(index)
                    }
                  >
                    <span>{faq.question}</span>

                    <span
                      className="muiz-faq-icon"
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M3 8H13"
                          stroke="currentColor"
                          strokeWidth="1"
                        />

                        {!isOpen && (
                          <path
                            d="M8 3V13"
                            stroke="currentColor"
                            strokeWidth="1"
                          />
                        )}
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={answerId}
                  className="muiz-faq-answer"
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                >
                  <div className="muiz-faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}