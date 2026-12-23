import { FiArrowUpRight } from "react-icons/fi";

function ProductCard({ title, description, image, tags, liveUrl, githubUrl }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/50 sm:p-8 dark:border-white/10 dark:bg-surface dark:hover:border-skyblue/50">
      <img
        src={image}
        alt={`${title} preview`}
        className="aspect-video w-full rounded-xl object-cover"
      />

      <h3 className="mt-6 text-2xl font-semibold">{title}</h3>

      <p className="mt-3 text-base leading-relaxed text-slate-600 lg:text-lg dark:text-slate-300">
        {description}
      </p>

      {/* Technology tags */}
      <ul className="mb-8 mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-blue-100 px-4 py-1.5 font-mono text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-200"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-6 border-t border-slate-200 pt-5 text-base font-medium lg:text-lg dark:border-white/10">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-electric transition-colors duration-200 hover:text-blue-600 dark:text-skyblue dark:hover:text-blue-300"
        >
          Live Demo
          <FiArrowUpRight />
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-200 hover:text-electric dark:hover:text-skyblue"
        >
          GitHub
        </a>
      </div>
    </article>
  );
}

export default ProductCard;