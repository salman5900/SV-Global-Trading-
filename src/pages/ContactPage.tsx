import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import {
  PRODUCT_LINES,
  WHATSAPP_TEST_NUMBER,
  buildWhatsAppUrl,
  getProductBySlug,
} from '../data/products';
import { Reveal } from '../components/Reveal';

interface FormState {
  fullName: string;
  companyName: string;
  contactInfo: string;
  productSlug: string;
  quantity: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  contactInfo?: string;
  productSlug?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProductSlug = searchParams.get('product') ?? '';
  const matchedProduct = getProductBySlug(initialProductSlug);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    contactInfo: '',
    productSlug: matchedProduct ? matchedProduct.slug : 'general',
    quantity: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedProductName =
    form.productSlug === 'general'
      ? 'General / Multi-Commodity Inquiry'
      : getProductBySlug(form.productSlug)?.name ?? 'General Inquiry';

  const whatsappMessage = [
    'Hello S V Global Trading L.L.C.,',
    `Product Line: ${selectedProductName}`,
    form.fullName ? `Name: ${form.fullName}` : null,
    form.companyName ? `Company: ${form.companyName}` : null,
    form.contactInfo ? `Contact: ${form.contactInfo}` : null,
    form.quantity ? `Estimated Volume: ${form.quantity}` : null,
    form.notes ? `Notes: ${form.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!form.contactInfo.trim()) {
      nextErrors.contactInfo = 'Please provide an email address or phone number.';
    }
    if (!form.productSlug) {
      nextErrors.productSlug = 'Please select a Product Line.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-[#E3D5C0] py-14 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal immediate>
          <header className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#241B15]">
              Request a Wholesale Quote
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#6E5846]">
              Select a Product Line and share your volume or packaging requirements.
              For this MVP preview, inquiries can also be dispatched straight to our
              testing WhatsApp desk.
            </p>
          </header>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Trade Inquiry Form */}
          <Reveal immediate delay={0.07} className="lg:col-span-7 rounded-sm bg-[#DAC09B] p-6 sm:p-10 border border-[rgba(36,27,21,0.12)]">
            {submitted ? (
              <div className="space-y-6 py-4" role="status" aria-live="polite">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C86D2D] text-[#FAF6F0]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-3xl font-semibold text-[#241B15]">
                    Trade Inquiry Prepared
                  </h2>
                  <p className="text-sm leading-relaxed text-[#6E5846]">
                    Your inquiry for <strong className="text-[#241B15]">{selectedProductName}</strong>{' '}
                    is ready. Because this is an MVP frontend preview without a live
                    email server yet, dispatch it directly via WhatsApp below.
                  </p>
                </div>

                <div className="rounded-sm bg-[#E3D5C0] p-5 text-xs space-y-1.5 border border-[rgba(36,27,21,0.1)]">
                  <p>
                    <span className="font-semibold uppercase tracking-wider text-[#6E5846]">
                      Name:{' '}
                    </span>
                    <span className="text-[#241B15]">{form.fullName}</span>
                  </p>
                  {form.companyName && (
                    <p>
                      <span className="font-semibold uppercase tracking-wider text-[#6E5846]">
                        Company:{' '}
                      </span>
                      <span className="text-[#241B15]">{form.companyName}</span>
                    </p>
                  )}
                  <p>
                    <span className="font-semibold uppercase tracking-wider text-[#6E5846]">
                      Product Line:{' '}
                    </span>
                    <span className="text-[#241B15]">{selectedProductName}</span>
                  </p>
                  {form.quantity && (
                    <p>
                      <span className="font-semibold uppercase tracking-wider text-[#6E5846]">
                        Volume:{' '}
                      </span>
                      <span className="text-[#241B15]">{form.quantity}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C86D2D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp (+91 9544571233)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-sm border border-[#241B15] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#E3D5C0] transition-trade"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-name' : undefined}
                      placeholder="e.g. Tariq Al Mansoor"
                      className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] placeholder:text-[#6E5846]/70 focus:border-[#C86D2D] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p id="error-name" className="mt-1.5 text-xs font-medium text-[#9A3412]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, companyName: e.target.value }))
                      }
                      placeholder="e.g. Gulf Horizon Foods"
                      className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] placeholder:text-[#6E5846]/70 focus:border-[#C86D2D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                    >
                      Email or Phone *
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={form.contactInfo}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, contactInfo: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.contactInfo)}
                      aria-describedby={errors.contactInfo ? 'error-contact' : undefined}
                      placeholder="buyer@company.com / +91..."
                      className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] placeholder:text-[#6E5846]/70 focus:border-[#C86D2D] focus:outline-none"
                    />
                    {errors.contactInfo && (
                      <p id="error-contact" className="mt-1.5 text-xs font-medium text-[#9A3412]">
                        {errors.contactInfo}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-product"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                    >
                      Product Line *
                    </label>
                    <select
                      id="inquiry-product"
                      value={form.productSlug}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, productSlug: e.target.value }))
                      }
                      className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] focus:border-[#C86D2D] focus:outline-none"
                    >
                      <option value="general">General / Multi-Commodity Inquiry</option>
                      {PRODUCT_LINES.map((line) => (
                        <option key={line.slug} value={line.slug}>
                          {line.name} ({line.category})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-quantity"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                  >
                    Estimated Volume / Packaging Requirement
                  </label>
                  <input
                    id="inquiry-quantity"
                    type="text"
                    value={form.quantity}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, quantity: e.target.value }))
                    }
                    placeholder="e.g. 1 × 20ft FCL, 25 kg PP bags, CIF Jebel Ali"
                    className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] placeholder:text-[#6E5846]/70 focus:border-[#C86D2D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15]"
                  >
                    Grade &amp; Delivery Notes
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Specify preferred origin, grade, target delivery window, or destination port."
                    className="mt-2 w-full rounded-sm border border-[rgba(36,27,21,0.22)] bg-[#E3D5C0] px-4 py-3 text-sm text-[#241B15] placeholder:text-[#6E5846]/70 focus:border-[#C86D2D] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C86D2D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
                  >
                    <Send className="h-4 w-4" />
                    <span>Prepare Trade Inquiry</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#241B15] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#241B15] hover:bg-[#E3D5C0] transition-trade"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C86D2D]" />
                    <span>Direct WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </Reveal>

          {/* Right: Direct MVP Testing WhatsApp Card */}
          <Reveal immediate delay={0.14} className="lg:col-span-5 space-y-5">
            <div className="rounded-sm bg-[#DAC09B] p-7 border border-[rgba(36,27,21,0.12)] space-y-4">
              <h2 className="font-serif text-3xl font-semibold text-[#241B15]">
                Direct WhatsApp Dispatch
              </h2>
              <p className="text-sm leading-relaxed text-[#6E5846]">
                During MVP review, all Trade Inquiries route to the configured
                testing WhatsApp line (
                <strong className="font-semibold text-[#241B15]">
                  +91 {WHATSAPP_TEST_NUMBER.slice(2)}
                </strong>
                ). Official corporate phone, address, and email credentials will
                replace this channel upon production sign-off.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C86D2D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] hover:bg-[#B05B20] transition-trade"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
