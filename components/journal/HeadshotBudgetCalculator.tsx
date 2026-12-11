
'use client';

import { useState } from 'react';
import styles from './HeadshotBudgetCalculator.module.css';

const PACKAGES = [
  {
    id: 'individual',
    name: 'Professional Headshots',
    description: 'Individual professionals and LinkedIn portraits',
    price: 50000,
    duration: 'Up to 45 minutes',
    portraits: 3,
    capacity: 1,
  },
  {
    id: 'executive',
    name: 'Executive Branding',
    description: 'Founders, directors and business leaders',
    price: 100000,
    duration: 'Up to 2 hours',
    portraits: 6,
    capacity: 1,
  },
  {
    id: 'corporate',
    name: 'Corporate Team Portraits',
    description: 'On-site team photography from ₦250,000',
    price: 250000,
    duration: 'Up to 4 hours',
    portraits: 2,
    capacity: 10,
  },
] as const;

const RETOUCHING_PRICE = 15000;
const ADDITIONAL_EMPLOYEE_PRICE = 20000;
const CORPORATE_BASE_CAPACITY = 10;
const MAX_EMPLOYEES = 100;

function formatNaira(amount: number) {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

type PackageId = (typeof PACKAGES)[number]['id'];

export default function HeadshotBudgetCalculator() {
  const [selected, setSelected] =
    useState<PackageId>('corporate');

  const [employees, setEmployees] = useState(10);
  const [additionalPortraits, setAdditionalPortraits] =
    useState(0);

  const [productionBudget, setProductionBudget] =
    useState('');

  const selectedPackage =
    PACKAGES.find((item) => item.id === selected)!;

  const isCorporate = selected === 'corporate';

const headcount = isCorporate ? employees : 1;

const additionalEmployees = isCorporate
  ? Math.max(0, employees - CORPORATE_BASE_CAPACITY)
  : 0;

const additionalEmployeeCost =
  additionalEmployees * ADDITIONAL_EMPLOYEE_PRICE;

const photographyCost =
  selectedPackage.price + additionalEmployeeCost;

const includedPortraits =
  selectedPackage.portraits * headcount;
  const retouchingCost =
    additionalPortraits * RETOUCHING_PRICE;

  const parsedExpenses = Number(productionBudget);

  const expenses = Number.isFinite(parsedExpenses)
    ? Math.max(0, parsedExpenses)
    : 0;


    const total =
  photographyCost +
  retouchingCost +
  expenses;


  const totalPortraits =
    includedPortraits + additionalPortraits;

  const costPerPerson = total / headcount;

  function resetCalculator() {
    setSelected('corporate');
    setEmployees(10);
    setAdditionalPortraits(0);
    setProductionBudget('');
  }

  return (
    <div className={styles.calculator}>

      {/* CALCULATOR HEADER */}

      <div className={styles.header}>
        <span className={styles.eyebrow}>
          Photography budget planner
        </span>

        <h3 className={styles.title}>
          Build your headshot budget.
        </h3>

        <p className={styles.description}>
          Choose a package and adjust the requirements
          for your shoot.
        </p>
      </div>

      {/* PACKAGE SELECTION */}

      <div className={styles.section}>
        <span className={styles.sectionLabel}>
          01 / Choose your photography package
        </span>

        <div
          className={styles.packages}
          role="group"
          aria-label="Photography package"
        >
          {PACKAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected === item.id}
              onClick={() => setSelected(item.id)}
              className={`${styles.package} ${
                selected === item.id
                  ? styles.selected
                  : ''
              }`}
            >
              <span
                className={styles.radio}
                aria-hidden="true"
              />

              <div className={styles.packageContent}>
                <strong>{item.name}</strong>

                <span>{item.description}</span>

                <small>
                  {item.duration}
                  {' · '}
                  {item.id === 'corporate'
                    ? '2 portraits per employee'
                    : `${item.portraits} retouched portraits`}
                </small>
              </div>

              <span className={styles.packagePrice}>
                {formatNaira(item.price)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* SHOOT REQUIREMENTS */}

      <div className={styles.section}>
        <span className={styles.sectionLabel}>
          02 / Adjust your requirements
        </span>

        {isCorporate && (
          <div className={styles.controlRow}>
            <div className={styles.controlCopy}>
              <strong>Number of employees</strong>
<span>
  First 10 employees included. ₦20,000 per additional
  employee, including two retouched portraits.
</span>
            </div>

            <div className={styles.stepper}>
              <button
                type="button"
                aria-label="Remove one employee"
                disabled={employees <= 1}
                onClick={() =>
                  setEmployees((value) =>
                    Math.max(1, value - 1)
                  )
                }
              >
                −
              </button>

              <output aria-label="Number of employees">
                {employees}
              </output>

           <button
  type="button"
  aria-label="Add one employee"
  disabled={employees >= MAX_EMPLOYEES}
  onClick={() =>
    setEmployees((value) =>
      Math.min(MAX_EMPLOYEES, value + 1)
    )
  }
>
  +
</button>
            </div>
          </div>
        )}

        <div className={styles.controlRow}>
          <div className={styles.controlCopy}>
            <strong>
              Additional retouched portraits
            </strong>

            <span>
              ₦15,000 per additional photograph
            </span>
          </div>

          <div className={styles.stepper}>
            <button
              type="button"
              aria-label="Remove one additional portrait"
              disabled={additionalPortraits === 0}
              onClick={() =>
                setAdditionalPortraits((value) =>
                  Math.max(0, value - 1)
                )
              }
            >
              −
            </button>

            <output aria-label="Additional portraits">
              {additionalPortraits}
            </output>

            <button
              type="button"
              aria-label="Add one additional portrait"
              disabled={additionalPortraits >= 100}
              onClick={() =>
                setAdditionalPortraits((value) =>
                  Math.min(100, value + 1)
                )
              }
            >
              +
            </button>
          </div>
        </div>

        {/* OPTIONAL PRODUCTION EXPENSES */}

        <div className={styles.expenseField}>
          <label htmlFor="headshot-production-budget">
            Additional production budget
          </label>

          <div className={styles.inputWrap}>
            <span aria-hidden="true">₦</span>

            <input
              id="headshot-production-budget"
              type="number"
              inputMode="numeric"
              min="0"
              step="1"
              placeholder="0"
              value={productionBudget}
              onChange={(event) =>
                setProductionBudget(event.target.value)
              }
            />
          </div>

          <small>
            Optional allowance for studio hire, grooming,
            transportation or other production expenses.
          </small>
        </div>
{isCorporate && employees > CORPORATE_BASE_CAPACITY && (
  <p className={styles.capacityNote}>
    Your estimate includes {additionalEmployees}{' '}
    additional {additionalEmployees === 1 ? 'employee' : 'employees'}.
    For larger teams, I’ll confirm the shooting schedule
    and equipment requirements before finalising your quote.
  </p>
)}

      </div>

      {/* BUDGET BREAKDOWN */}

      <div
        className={styles.summary}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className={styles.sectionLabel}>
          03 / Your estimated budget
        </span>

        <dl className={styles.breakdown}>
       
       <div>
  <dt>
    {isCorporate
      ? 'Corporate package (first 10 employees)'
      : 'Photography package'}
  </dt>

  <dd>
    {formatNaira(selectedPackage.price)}
  </dd>
</div>

{additionalEmployees > 0 && (
  <div>
    <dt>
      {additionalEmployees}{' '}
      {additionalEmployees === 1
        ? 'additional employee'
        : 'additional employees'}
      {' × '}
      {formatNaira(ADDITIONAL_EMPLOYEE_PRICE)}
    </dt>

    <dd>
      {formatNaira(additionalEmployeeCost)}
    </dd>
  </div>
)}



          <div>
            <dt>Additional retouched portraits</dt>
            <dd>{formatNaira(retouchingCost)}</dd>
          </div>

          <div>
            <dt>Additional production expenses</dt>
            <dd>{formatNaira(expenses)}</dd>
          </div>
        </dl>

        <div className={styles.total}>
          <span>Estimated total</span>

          <strong>{formatNaira(total)}</strong>
        </div>

        <div className={styles.metrics}>
          <div>
            <strong>{headcount}</strong>

            <span>
              {headcount === 1
                ? 'Person photographed'
                : 'Employees photographed'}
            </span>
          </div>

          <div>
            <strong>{totalPortraits}</strong>
            <span>Finished retouched portraits</span>
          </div>

          <div>
            <strong>{formatNaira(costPerPerson)}</strong>
            <span>Estimated cost per person</span>
          </div>
        </div>

        {isCorporate && employees < 10 && (
          <p className={styles.capacityNote}>
            This estimate assumes the full ₦250,000
            corporate package is booked. A smaller team
            may be eligible for a custom quote.
          </p>
        )}
      </div>

      {/* ENQUIRY CTA */}

      <div className={styles.actions}>
        <a
          className={styles.enquiry}
          href="/photography/professional-headshots#booking"
        >
          Request a personalised quote
          <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className={styles.reset}
          onClick={resetCalculator}
        >
          Reset calculator
        </button>
      </div>

 <p className={styles.note}>
  Estimates are based on my photography packages and
  additional employee rates. Larger teams may require
  longer shooting sessions or multiple office visits,
  which I’ll account for in your final quote.
</p>

    </div>
  );
}
