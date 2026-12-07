'use client';

import { useRef, useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { sendGAEvent } from '@next/third-parties/google';

const portraitPackages = [
  {
    id: 'professional_headshots',
    label: 'Professional Headshots: ₦50,000',
    price: 50000,
  },
  {
    id: 'executive_branding',
    label: 'Executive Branding: ₦100,000',
    price: 100000,
  },
  {
    id: 'corporate_team_portraits',
    label: 'Corporate Team Portraits: ₦250,000',
    price: 250000,
  },
  {
    id: 'custom_package',
    label: 'Custom photography package',
    price: null,
  },
];

const nairaBudgets = [
  'Under ₦100,000',
  '₦100,000–₦250,000',
  '₦250,000–₦500,000',
  '₦500,000–₦1,000,000',
  '₦1,000,000+',
  'To be discussed',
];

const modellingBudgets = [
  'Under £1,000',
  '£1,000–£2,500',
  '£2,500–£5,000',
  '£5,000+',
  'To be discussed',
];

const professionalUsage = [
  'LinkedIn and professional profiles',
  'Personal branding',
  'Company website and team profiles',
  'Press and speaking engagements',
  'Multiple uses',
  'Other / to be discussed',
];

const commercialUsage = [
  'Website and e-commerce',
  'Social media',
  'Editorial',
  'Digital campaign',
  'Print and outdoor',
  'Multi-channel campaign',
  'Other / to be discussed',
];

const services = [
  'Modelling',
  'Fashion & editorial photography',
  'Product photography',
  'Professional headshots and executive portraits',
  'Other / to be discussed',
];

function getFormConfig(pathname: string, service?: string) {
  if (pathname.startsWith('/photography/professional-headshots')) {
    return {
      id: 'headshot_enquiry',
      event: 'headshot_enquiry_submit',
      type: 'professional_headshots',
      service: 'Professional headshots and executive portraits',
    };
  }

  if (pathname.startsWith('/photography/fashion-editorial')) {
    return {
      id: 'fashion_enquiry',
      event: 'fashion_enquiry_submit',
      type: 'fashion_editorial',
      service: 'Fashion & editorial photography',
    };
  }

  if (pathname.startsWith('/photography/product-photography')) {
    return {
      id: 'product_enquiry',
      event: 'product_enquiry_submit',
      type: 'product_photography',
      service: 'Product photography',
    };
  }

  if (pathname.startsWith('/modelling')) {
    return {
      id: 'modelling_enquiry',
      event: 'modelling_enquiry_submit',
      type: 'modelling',
      service: 'Modelling',
    };
  }

  if (
    pathname === '/freelance-photographer-in-lagos' ||
    pathname.startsWith('/photography')
  ) {
    return {
      id: 'photography_enquiry',
      event: 'photography_enquiry_submit',
      type: 'photography',
      service: service || 'Photography',
    };
  }

  return {
    id: 'homepage_enquiry',
    event: 'homepage_enquiry_submit',
    type: 'general',
    service: service || '',
  };
}

export default function BookingForm({
  service,
}: {
  service?: string;
} = {}) {

  const pathname = usePathname() || '/';
  const config = getFormConfig(pathname, service);

  const isPortrait = config.type === 'professional_headshots';
  const isFashion = config.type === 'fashion_editorial';
  const isProduct = config.type === 'product_photography';
  const isModelling = config.type === 'modelling';
  const isGeneralPhotography = config.type === 'photography';
  const isHomepage = config.type === 'general';

  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  const [message, setMessage] = useState('');
  const submitting = useRef(false);

  const needsHeadcount =
    selectedPackage === 'corporate_team_portraits' ||
    selectedPackage === 'custom_package';

  const budgets =
    isModelling ||
    (isHomepage && selectedService === 'Modelling')
      ? modellingBudgets
      : nairaBudgets;

  const usageOptions =
    isPortrait ||
    selectedService === 'Professional headshots and executive portraits'
      ? professionalUsage
      : commercialUsage;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting.current) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const chosenPackage = portraitPackages.find(
      (item) => item.id === data.package
    );

    const enquiryService =
      String(data.service || config.service || 'General enquiry');

    const details = [
      `Service: ${enquiryService}`,
      `Source page: ${pathname}`,
      data.date ? `Preferred date: ${data.date}` : '',
      chosenPackage ? `Package: ${chosenPackage.label}` : '',
      data.headcount ? `Number of people: ${data.headcount}` : '',
      data.looks ? `Number of looks: ${data.looks}` : '',
      data.products ? `Number of products: ${data.products}` : '',
      '',
      String(data.project || 'No additional requirements provided.'),
    ].filter(Boolean).join('\n');

    const payload = {
      ...data,
      service: enquiryService,
      form_id: config.id,
      project: details,
      budget: chosenPackage
        ? chosenPackage.label
        : String(data.budget || 'To be discussed'),
    };

    submitting.current = true;
    setStatus('sending');
    setMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(
          result.error || 'Your enquiry could not be sent.'
        );
      }

      setStatus('success');
      setMessage(
        'Thank you for your enquiry. I’ll be in touch shortly.'
      );

      /*
       * Track successful enquiries only.
       * Never send personal information to GA4.
       */

      if (
        result.delivered === true &&
        !data.website &&
        process.env.NEXT_PUBLIC_GA_ID
      ) {
        const analyticsData = {
          form_id: config.id,
          service_type: config.type,
          selected_service: [
            ...services,
            'Photography',
            'Modelling',
          ].includes(enquiryService)
            ? enquiryService
            : config.type,
          page_path: pathname,
          ...(chosenPackage
            ? { package_name: chosenPackage.id }
            : {}),
          ...(chosenPackage?.price != null
            ? {
                package_price: chosenPackage.price,
                currency: 'NGN',
              }
            : {}),
        };

        try {
          sendGAEvent(
            'event',
            config.event,
            analyticsData
          );

          sendGAEvent(
            'event',
            'generate_lead',
            analyticsData
          );
        } catch {
          // Analytics must never interfere with enquiry delivery.
        }
      }

      form.reset();
      setSelectedPackage('');
      setSelectedService('');

    } catch (error) {
      setStatus('error');

      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );

    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      id={config.id}
      className="booking-form service-booking-form"
      onSubmit={submit}
    >

      <label>
        {isPortrait ? 'Full name / Company' : 'Name / Brand'}
        <input
          name="name"
          autoComplete="name"
          maxLength={150}
          required
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>

      {(isHomepage || isGeneralPhotography) && (
        <label className="booking-field-full">
          Service
          <select
            name="service"
            value={selectedService}
            onChange={(event) =>
              setSelectedService(event.target.value)
            }
            required
          >
            <option value="" disabled>
              Select a service
            </option>

            {services
              .filter((item) =>
                !isGeneralPhotography || item !== 'Modelling'
              )
              .map((item) => (
                <option key={item}>{item}</option>
              ))}
          </select>
        </label>
      )}

      {!isHomepage && !isGeneralPhotography && (
        <input
          type="hidden"
          name="service"
          value={config.service}
        />
      )}

      {isPortrait && (
        <label className="booking-field-full">
          Photography package

          <select
            name="package"
            value={selectedPackage}
            onChange={(event) =>
              setSelectedPackage(event.target.value)
            }
            required
          >
            <option value="" disabled>
              Select a photography package
            </option>

            {portraitPackages.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      )}

      {isPortrait && needsHeadcount && (
        <label className="booking-field-full">
          Number of people to photograph

          <input
            name="headcount"
            type="number"
            min={1}
            max={10000}
            placeholder="e.g. 15"
            required
          />
        </label>
      )}

      {isFashion && (
        <label className="booking-field-full">
          Number of looks / outfits

          <input
            name="looks"
            type="number"
            min={1}
            max={10000}
            placeholder="e.g. 8"
          />
        </label>
      )}

      {isProduct && (
        <label className="booking-field-full">
          Number of products

          <input
            name="products"
            type="number"
            min={1}
            max={10000}
            placeholder="e.g. 5"
          />
        </label>
      )}

      <label>
        Preferred shoot date

        <input
          name="date"
          type="date"
        />
      </label>

      <label>
        Shoot location

        <input
          name="location"
          placeholder={
            isPortrait
              ? 'Office, studio or city'
              : 'City / shoot location'
          }
          maxLength={150}
          required
        />
      </label>

      {!isPortrait && (
        <label>
          Budget

          <select
            name="budget"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select a budget
            </option>

            {budgets.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      )}

      <label
        className={
          isPortrait ? 'booking-field-full' : ''
        }
      >
        Intended usage

        <select
          name="usage"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select intended usage
          </option>

          {usageOptions.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="booking-field-full">
        {isPortrait
          ? 'Additional shoot requirements'
          : 'Tell me about your project'}

        <textarea
          name="project"
          rows={4}
          maxLength={2000}
          placeholder={
            isPortrait
              ? 'Any preferences, references or special requirements?'
              : isFashion
                ? 'Tell me about the collection, campaign and creative direction.'
                : isProduct
                  ? 'Tell me about your products and the images you need.'
                  : 'Tell me about your project and requirements.'
          }
          required={!isPortrait}
        />
      </label>

      <div
        className="honeypot"
        aria-hidden="true"
      >
        <label>
          Website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <button
        className="submit"
        disabled={status === 'sending'}
        type="submit"
      >
        {status === 'sending'
          ? 'Sending…'
          : isPortrait
            ? 'Request a portrait session'
            : 'Send enquiry'}

        <span aria-hidden="true">→</span>
      </button>

      <p
        className={`form-message ${status}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>

      <p className="privacy-note">
        Your enquiry details are used to respond to your request.
      </p>

    </form>
  );
}
