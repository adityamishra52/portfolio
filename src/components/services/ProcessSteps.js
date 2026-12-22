import { nextSteps } from "../../data/hireFlow";

// The same steps as "What happens after you send it" on /hire-me.
function ProcessSteps({ title }) {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold leading-tight text-slate-950 dark:text-white">{title}</h2>
      <ol className="m-0 mt-6 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {nextSteps.map((item, index) => (
          <li key={item.title} className="border-t border-slate-300 pt-4 dark:border-white/20">
            <h3 className="text-base font-bold leading-snug text-slate-950 dark:text-white">
              {index + 1}. {item.title}
            </h3>
            <p className="mt-1 text-sm leading-6">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default ProcessSteps;
