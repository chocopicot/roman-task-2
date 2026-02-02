import Card from "../components/card";
import Footer from "../components/Footer";
import Header from "../components/header";
import article from "../data/article.json";

function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-col lg:flex-row justify-center lg:gap-2 p-12">
        <section className="flex flex-col gap-4 mb-6 lg:mb-0 w-full lg:w-2/3 justify-center">
          <h1 className="text-2xl sm:text-3xl font-bold mb-4">Новости</h1>
          {article.map((card) => (
            <Card key={card.id} {...card} full={true} />
          ))}
        </section>
        <section className="flex flex-col gap-4 w-full lg:w-1/3">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Топ 3 новостей
          </h3>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
            <Card {...article[4]} full={false} popularity={701} />
            <Card {...article[0]} full={false} popularity={564} />
            <Card {...article[1]} full={false} popularity={387} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default HomePage;
