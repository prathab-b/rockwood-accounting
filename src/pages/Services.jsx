
import { Link } from "react-router-dom";
import servicesHeroImage from "../assets/landing-banner-background.jpeg";

const services = [
  {
    number: "01",
    category: "Financial reporting",
    icon: "accounting",
    title: "Accounting Services",
    description:
      "Accurate financial information is essential to understanding your business. We provide accounting support to keep your records organized and give you a clear picture of your financial performance.",
    offerings: [
      "Preparation of financial statements",
      "Year-end accounting and reporting",
      "Financial statement review and analysis",
      "General accounting support",
      "Accounting records and reconciliations",
    ],
  },
  {
    number: "02",
    category: "Business planning",
    icon: "advisory",
    title: "Business Advisory Services",
    description:
      "Make informed business decisions with a better understanding of your financial position. We provide practical insight to help you plan, manage cash flow, and evaluate business performance.",
    offerings: [
      "Financial performance analysis",
      "Budgeting and financial forecasting",
      "Cash flow planning and management",
      "Business planning",
      "Financial guidance and support",
    ],
  },
  {
    number: "03",
    category: "Estate administration",
    icon: "estate",
    title: "Estate & Trust",
    description:
      "Estate and trust matters come with important accounting and tax responsibilities. We provide support to help executors, trustees, and beneficiaries manage these financial requirements.",
    offerings: [
      "Estate and trust accounting",
      "Estate and trust tax return preparation",
      "Financial records and reporting",
      "Tax support during estate administration",
      "Accounting support for executors and trustees",
      "Assist with CRA audits",
    ],
  },
  {
    number: "04",
    category: "Tax preparation",
    icon: "tax",
    title: "Taxation Services",
    description:
      "Stay on top of your tax responsibilities with accurate preparation and practical guidance. We support individuals and businesses with their tax filing and compliance needs.",
    offerings: [
      "Personal income tax returns",
      "Corporate income tax returns",
      "Tax planning and guidance",
      "Estate and trust tax returns",
      "Tax compliance support",
    ],
  },
  {
    number: "05",
    category: "Financial recordkeeping",
    icon: "bookkeeping",
    title: "Bookkeeping Support",
    description:
      "Well-maintained financial records make it easier to understand and manage your business. We provide bookkeeping support to keep your day-to-day financial information organized.",
    offerings: [
      "Recording financial transactions",
      "Bank and credit card reconciliations",
      "Accounts payable and receivable",
      "Maintaining organized financial records",
      "General bookkeeping assistance",
    ],
  },
  {
    number: "06",
    category: "Employee payroll",
    icon: "payroll",
    title: "Payroll Services",
    description:
      "Managing payroll accurately and on time is essential to keeping your business running smoothly. We provide payroll support to help businesses manage employee payments, payroll records, and related remittance requirements.",
    offerings: [
      "Weekly, biweekly, semi-monthly, and monthly payroll processing",
      "Calculation of employee wages, salaries, and deductions",
      "Assistance preparing and filing ROEs",
      "Preparation of T4 slips and T4 summaries",
      "Payroll year-end reporting and reconciliation",
      "Assistance with payroll-related CRA audits",
    ],
  },
];

function ServiceIcon({ type }) {
  const artwork = {
    accounting: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    advisory: (
      <>
        <path d="M4 19h16" />
        <path d="m5 15 4-4 4 2 6-8" />
        <path d="M15 5h4v4" />
      </>
    ),
    estate: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
    tax: (
      <>
        <circle cx="7.5" cy="7.5" r="2.5" />
        <circle cx="16.5" cy="16.5" r="2.5" />
        <path d="m18 5-12 14" />
      </>
    ),
    bookkeeping: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h4" />
      </>
    ),
    payroll: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 20c0-3 2.4-5 5.5-5s5.5 2 5.5 5" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8M17 15c2.2.3 3.5 2 3.5 4" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {artwork[type]}
    </svg>
  );
}

export default function Services() {
  return (
    <>
      <section className="services-hero">
        <img
          src={servicesHeroImage}
          alt=""
          className="services-hero-image"
        />

        <div className="services-hero-overlay" />

        <div className="container services-hero-content">
          <h1>Our Services</h1>
        </div>
      </section>

      <section
        className="section services-details"
        id="service-catalogue"
      >
        <div className="container">
          <div className="services-section-heading">
            <div className="services-heading-copy">
              <span className="services-eyebrow">
                Our Capabilities
              </span>
              <h2>Support for every part of your financial picture.</h2>
            </div>
          </div>

          <div className="services-detail-list">
            {services.map((service) => (
              <article
                className="services-detail"
                key={service.title}
              >
                <div className="services-card-topline">
                  <span className="services-card-icon">
                    <ServiceIcon type={service.icon} />
                  </span>
                </div>

                <div className="services-detail-heading">
                  <span className="services-card-category">
                    {service.category}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </div>

                <div className="services-detail-content">
                  <h4>What We Do</h4>

                  <ul>
                    {service.offerings.map((offering) => (
                      <li key={offering}>
                        <span
                          className="service-offering-check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span>{offering}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="services-card-action"
                >
                  Discuss this service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-contact">
        <div className="container services-contact-content">
          <span className="services-eyebrow">
            Let's Get Started
          </span>

          <h2>Let's discuss how we can support you.</h2>

          <p>
            Connect with Rockwood Accounting & Tax Services to discuss
            your accounting and tax needs.
          </p>

          <Link to="/contact" className="button">
            Contact Us <span>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}