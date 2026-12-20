import {
  FiBarChart2,
  FiBriefcase,
  FiCpu,
  FiGlobe,
  FiLayers,
  FiMessageCircle,
  FiRefreshCw,
  FiShoppingBag,
  FiSmartphone,
  FiTool,
  FiZap,
} from "react-icons/fi";
import {
  MAX_DESCRIPTION,
  MIN_DESCRIPTION,
  NOT_SURE_BUDGET,
  budgets,
  contactMethods,
  detailKey,
  features,
  getTypes,
  needsPhone,
  projectTypes,
  roleQuestions,
  startingPoints,
  supportOptions,
  timelines,
} from "../../data/hireFlow";
import { Choice, ChoiceRow, FieldError, Question, TextField } from "./fields";

const typeIcons = {
  website: FiGlobe,
  webapp: FiLayers,
  store: FiShoppingBag,
  mobile: FiSmartphone,
  software: FiTool,
  dashboard: FiBarChart2,
  ai: FiCpu,
  automation: FiZap,
  fix: FiRefreshCw,
  other: FiMessageCircle,
};

const dividerClass = "border-t border-slate-200/80 pt-6 dark:border-white/10";
const toggleIn = (list, item) => (list.includes(item) ? list.filter((value) => value !== item) : [...list, item]);

export const stepHeadings = {
  project: { title: "What do you need to build?", text: "Choose everything that applies." },
  details: { title: "Tell me about it", text: "Only the description is required. Skip anything you don't know yet." },
  features: { title: "What should it include?", text: "Nothing here is required. A rough list helps me estimate." },
  plan: { title: "Budget and timeline", text: "A rough range is enough. If it's small, I can suggest a first version that fits." },
  role: { title: "Tell me about the role", text: "The basics are enough to start a conversation." },
  contact: { title: "Where should I reply?", text: "I use these details only to answer this request." },
  review: { title: "Check your request", text: "Change anything that looks wrong, then send it." },
};

export function ProjectStep({ answers, update, errors }) {
  return (
    <div className="grid gap-6">
      <fieldset className="m-0 min-w-0 border-0 p-0" aria-describedby={errors.types ? "hire-types-error" : undefined}>
        <legend className="sr-only">What do you need to build?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {projectTypes.map((type) => (
            <Choice
              key={type.id}
              card
              type="checkbox"
              name="types"
              field="types"
              icon={typeIcons[type.id]}
              label={type.label}
              hint={type.hint}
              checked={!answers.isRole && answers.types.includes(type.id)}
              onChange={() => update({ isRole: false, types: toggleIn(answers.types, type.id) }, "types")}
            />
          ))}
        </div>
      </fieldset>
      <div className={`grid gap-3 ${dividerClass}`}>
        <p className="text-sm font-semibold">Not a project?</p>
        <Choice
          card
          type="checkbox"
          name="isRole"
          icon={FiBriefcase}
          label="I'm hiring for a job or internship"
          hint="A shorter form about the role"
          checked={answers.isRole}
          onChange={() => update({ isRole: !answers.isRole, types: [] }, "types")}
        />
      </div>
      <FieldError id="hire-types-error">{errors.types}</FieldError>
    </div>
  );
}

function Description({ answers, update, errors, label, placeholder }) {
  const length = answers.description.trim().length;
  return (
    <TextField
      multiline
      field="description"
      label={label}
      value={answers.description}
      maxLength={MAX_DESCRIPTION}
      onChange={(event) => update({ description: event.target.value }, "description")}
      placeholder={placeholder}
      error={errors.description}
      footer={length < MIN_DESCRIPTION ? `At least ${MIN_DESCRIPTION} characters` : `${length} of ${MAX_DESCRIPTION} characters`}
    />
  );
}

export function DetailsStep({ answers, update, errors }) {
  const types = getTypes(answers).filter((type) => type.questions.length);
  return (
    <div className="grid gap-8">
      <Description
        answers={answers}
        update={update}
        errors={errors}
        label="What should it do, and for whom?"
        placeholder="Example: Patients book visits at our three clinics and pay online. Staff see the day's bookings on one screen."
      />
      {types.map((type) => (
        <section key={type.id} className={`grid gap-6 ${dividerClass}`}>
          {types.length > 1 && <h3 className="text-base font-bold text-teal-700 dark:text-teal-300">{type.label}</h3>}
          {type.questions.map((question) => {
            const key = detailKey(type.id, question.id);
            return (
              <Question key={key} legend={question.label} note={question.multiple ? "choose any" : ""}>
                <ChoiceRow
                  name={key}
                  options={question.options}
                  multiple={question.multiple}
                  value={answers.details[key]}
                  onChange={(value) => update({ details: { ...answers.details, [key]: value } })}
                />
              </Question>
            );
          })}
        </section>
      ))}
      <div className={`grid gap-5 sm:grid-cols-2 ${dividerClass}`}>
        <TextField
          field="projectName"
          label="Project name"
          optional
          maxLength={120}
          value={answers.projectName}
          onChange={(event) => update({ projectName: event.target.value })}
        />
        <TextField
          field="links"
          label="Links"
          optional
          maxLength={600}
          value={answers.links}
          onChange={(event) => update({ links: event.target.value })}
          placeholder="Sites you like, Figma, Drive"
        />
      </div>
    </div>
  );
}

export function FeaturesStep({ answers, update }) {
  const suggestedIds = getTypes(answers).flatMap((type) => type.features);
  const suggested = features.filter((item) => suggestedIds.includes(item.id));
  const others = features.filter((item) => !suggestedIds.includes(item.id));
  const renderGroup = (items) => (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Choice
          key={item.id}
          type="checkbox"
          name="features"
          label={item.label}
          checked={answers.features.includes(item.id)}
          onChange={() => update({ features: toggleIn(answers.features, item.id) })}
        />
      ))}
    </div>
  );

  return (
    <div className="grid gap-8">
      {suggested.length > 0 && <Question legend="Often needed for this">{renderGroup(suggested)}</Question>}
      <Question legend={suggested.length ? "Other features" : "Features"}>{renderGroup(others)}</Question>
      <Question legend="What do you have already?">
        <ChoiceRow name="have" multiple options={startingPoints} value={answers.have} onChange={(have) => update({ have })} />
      </Question>
    </div>
  );
}

export function PlanStep({ answers, update, errors }) {
  const isShort = answers.timeline === "As soon as possible" || answers.timeline === "Within 1 month";
  const isLarge = answers.features.length >= 6 || answers.types.length >= 3;
  const switchCurrency = (currency) => {
    if (currency === answers.currency) return;
    update({ currency, budget: answers.budget === NOT_SURE_BUDGET ? NOT_SURE_BUDGET : "" });
  };

  return (
    <div className="grid gap-8">
      <Question legend="What is your budget?" error={errors.budget} errorId="hire-budget-error">
        <div className="flex gap-2" role="group" aria-label="Currency">
          {Object.keys(budgets).map((currency) => (
            <button
              key={currency}
              type="button"
              aria-pressed={answers.currency === currency}
              onClick={() => switchCurrency(currency)}
              className={`min-h-11 rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40 ${
                answers.currency === currency
                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:bg-slate-950/5 dark:text-slate-300 dark:hover:bg-white/10"
              }`}
            >
              {currency === "INR" ? "₹ INR" : "$ USD"}
            </button>
          ))}
        </div>
        <ChoiceRow
          name="budget"
          field="budget"
          options={[...budgets[answers.currency], NOT_SURE_BUDGET]}
          value={answers.budget}
          onChange={(budget) => update({ budget }, "budget")}
        />
      </Question>
      <Question legend="When do you need it?" error={errors.timeline} errorId="hire-timeline-error">
        <ChoiceRow
          name="timeline"
          field="timeline"
          options={timelines}
          value={answers.timeline}
          onChange={(timeline) => update({ timeline }, "timeline")}
        />
        {isShort && isLarge && (
          <p className="text-sm leading-6 text-amber-800 dark:text-amber-200" role="status">
            That is a lot for a short timeline. I may suggest launching a smaller first version, then adding the rest.
          </p>
        )}
      </Question>
      <Question legend="And after launch?" note="optional">
        <ChoiceRow name="support" options={supportOptions} value={answers.support} onChange={(support) => update({ support })} />
      </Question>
    </div>
  );
}

export function RoleStep({ answers, update, errors }) {
  const setRole = (patch, field) => update({ role: { ...answers.role, ...patch } }, field);
  return (
    <div className="grid gap-8">
      <TextField
        field="roleTitle"
        label="Job title"
        maxLength={120}
        value={answers.role.title}
        onChange={(event) => setRole({ title: event.target.value }, "roleTitle")}
        placeholder="Example: Full Stack Developer"
        error={errors.roleTitle}
      />
      {roleQuestions.map((question) => (
        <Question
          key={question.id}
          legend={question.label}
          note={question.required ? "" : "optional"}
          error={errors[question.id]}
          errorId={`hire-${question.id}-error`}
        >
          <ChoiceRow
            name={question.id}
            field={question.id}
            options={question.options}
            value={answers.role[question.id]}
            onChange={(value) => setRole({ [question.id]: value }, question.id)}
          />
        </Question>
      ))}
      <Description
        answers={answers}
        update={update}
        errors={errors}
        label="What will the work be?"
        placeholder="The team, the product, the stack and what you need help with."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField field="pay" label="Pay range" optional maxLength={120} value={answers.role.pay} onChange={(event) => setRole({ pay: event.target.value })} />
        <TextField
          field="links"
          label="Link to the job post"
          optional
          maxLength={600}
          value={answers.links}
          onChange={(event) => update({ links: event.target.value })}
        />
      </div>
    </div>
  );
}

export function ContactStep({ contact, updateContact, errors }) {
  const bind = (field) => ({
    field,
    value: contact[field],
    error: errors[field],
    onChange: (event) => updateContact({ [field]: event.target.value }, field),
  });

  return (
    <div className="grid gap-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" maxLength={120} {...bind("name")} />
        <TextField label="Email" type="email" autoComplete="email" maxLength={200} {...bind("email")} />
      </div>
      <Question legend="How do you want to talk?">
        <ChoiceRow name="method" options={contactMethods} value={contact.method} onChange={(method) => updateContact({ method }, "phone")} />
      </Question>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          maxLength={40}
          optional={!needsPhone(contact)}
          placeholder="Include the country code"
          {...bind("phone")}
        />
        <TextField label="Company" autoComplete="organization" maxLength={160} optional {...bind("company")} />
      </div>
      {/* Hidden from people. Bots that fill every field give themselves away here. */}
      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={contact.website} onChange={(event) => updateContact({ website: event.target.value })} />
        </label>
      </div>
    </div>
  );
}

export function ReviewStep({ rows, contact, steps, goTo }) {
  const contactRows = [
    { step: "contact", label: "Name", value: contact.name },
    { step: "contact", label: "Email", value: contact.email },
    { step: "contact", label: "Phone", value: contact.phone },
    { step: "contact", label: "Company", value: contact.company },
    { step: "contact", label: "Contact by", value: contact.method },
  ].filter((row) => row.value.trim());
  const groups = steps
    .map((step) => ({ ...step, rows: [...rows, ...contactRows].filter((row) => row.step === step.id) }))
    .filter((group) => group.rows.length);

  return (
    <div className="divide-y divide-slate-200/80 dark:divide-white/10">
      {groups.map((group) => (
        <section key={group.id} className="grid gap-2 py-5 first:pt-0 last:pb-0">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-base font-bold text-slate-950 dark:text-white">{group.label}</h3>
            <button
              type="button"
              onClick={() => goTo(group.id)}
              aria-label={`Edit ${group.label}`}
              className="min-h-11 rounded-full px-3 text-sm font-bold text-teal-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40 dark:text-teal-300"
            >
              Edit
            </button>
          </div>
          <dl className="m-0 grid gap-3">
            {group.rows.map((row, index) => (
              <div key={`${row.label}-${index}`} className="grid gap-0.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="text-sm text-slate-500 dark:text-slate-400">{row.label}</dt>
                <dd className="m-0 min-w-0 whitespace-pre-wrap break-words text-sm font-semibold text-slate-900 dark:text-slate-100">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
