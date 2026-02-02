import { useContext } from "react";
import { NewsInfoContext } from "../newsInfoContext";
import Header from "../components/header";
import Footer from "../components/Footer";

function NewsPage() {
  const { info } = useContext(NewsInfoContext);

  if (!info) {
    return (
      <div className="flex items-center justify-center bg-blue-950 text-white">
        Новость не выбрана
      </div>
    );
  }

  const { author, title, date, content } = info;
  const { all = [] } = content || {};

  return (
    <>
      <Header />
      <main className="bg-[#242424] text-gray-100 flex justify-center relative">
        <article className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl bg-blue-900/80 rounded-2xl p-4 sm:p-6 shadow-xl my-6 sm:my-10 transition-all">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
            {title}
          </h1>
          <a
            onClick={() => {
              window.history.pushState({}, "", "/author");
              window.dispatchEvent(new Event("popstate"));
            }}
            className="text-sd underline mb-2 cursor-pointer hover:text-blue-300 transition-colors"
          >
            {author}
          </a>
          <p className="text-sm sm:text-base text-blue-300 mb-6">{date}</p>
          <div className="space-y-4 sm:space-y-6">
            {all.map((text, index) => (
              <section
                key={index}
                className="space-y-2 sm:space-y-3 rounded-2xl bg-blue-900/90 p-4 sm:p-6"
              >
                <h2 className="text-base sm:text-lg md:text-xl font-semibold text-blue-200">
                  Подзаголовок {index + 1}
                </h2>
                <p className="text-gray-100 text-sm sm:text-base md:text-lg">
                  {text}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}

export default NewsPage;
