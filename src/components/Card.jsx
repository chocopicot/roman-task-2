import { useContext, useEffect, useState } from "react";
import { NewsInfoContext } from "../newsInfoContext";

function Card({
  author,
  title,
  content: { brief, all } = {},
  date,
  full,
  popularity,
}) {
  const [popular, setPopularity] = useState(popularity);
  const { setInfo } = useContext(NewsInfoContext);

  return (
    <a
      onClick={() => {
        setInfo({ author, title, content: { all }, date });
        window.history.pushState({}, "", "/news");
        window.dispatchEvent(new Event("popstate"));
      }}
      className={`
    group
    ${full ? "w-11/12" : "w-40"}
    flex flex-col rounded-2xl p-5
    bg-gradient-to-b from-white/95 to-gray-100
    text-gray-800
    shadow-lg shadow-gray-400/20
    hover:shadow-2xl hover:shadow-blue-950/40
    hover:-translate-y-1 hover:scale-105
    relative
    transition-all duration-500 ease-in-out
    border border-gray-200
  `}
    >
      <span
        className={`text-lg font-semibold flex ${full ? "flex-row" : "flex-col"} gap-3 items-center`}
      >
        <img
          src="/avatar.svg"
          className="w-8 h-8 rounded-full shadow-inner shadow-gray-300/50"
        />
        {title}
      </span>

      {full && (
        <>
          <span className="text-xs text-gray-500 mb-2">{date}</span>
          <span className="text-sm text-gray-700 leading-relaxed">{brief}</span>
        </>
      )}

      {!full && (
        <div
          className="
        group-hover:translate-y-4 group-hover:opacity-100
        absolute bottom-0 left-1/2 -translate-x-1/2
        opacity-0 p-2
        flex justify-center gap-3
        bg-white/95 backdrop-blur-sm text-gray-800
        rounded-xl shadow-inner shadow-gray-300/40
        transition-all duration-300 ease-in-out
        font-bold
      "
        >
          <span className="h-fit">{popular}</span>
          <img
            src="/like.svg"
            className="w-5 h-fit hover:scale-125 transition-transform"
            onClick={(e) => {
              e.stopPropagation();
              setPopularity((prev) => prev + 1);
            }}
          />
        </div>
      )}
    </a>
  );
}

export default Card;
