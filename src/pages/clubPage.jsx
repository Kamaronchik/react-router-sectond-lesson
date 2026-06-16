import Header from "../components/Header";
import Footer from "../components/Footer";
import preimushestvo from "../assets/preimushestvo.png";

const ClubPage = () => {
  return (
    <>
      <Header />

      <main>
        <section className="bg-[#01AEE7] py-8 text-center">
          <p className="text-yellow-300 text-sm font-semibold uppercase">
            КЛУБ TRUE
          </p>

          <h1 className="text-white text-4xl font-bold mt-2 uppercase">
            ОТКРЫТЬ КЛУБ ВМЕСТЕ С TRUE
          </h1>
        </section>

        <section className="bg-white py-10">
          <div className="max-w-7xl mx-auto px-6">
            <img
              src={preimushestvo}
              alt="План клуба"
              className="w-full object-contain"
            />
          </div>
        </section>

        <section className="bg-gray-200 py-20">
          <div className="max-w-md mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              ОТПРАВИТЬ ЗАЯВКУ
            </h2>

            <form className="space-y-8">
              <div>
                <label className="block font-bold text-sm mb-2">
                  ВАШЕ ИМЯ
                </label>

                <input
                  type="text"
                  placeholder="ИМЯ"
                  className="w-full bg-transparent border-b border-gray-500 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">
                  E-MAIL:
                </label>

                <input
                  type="email"
                  placeholder="E-MAIL"
                  className="w-full bg-transparent border-b border-gray-500 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">
                  НОМЕР ТЕЛЕФОНА
                </label>

                <input
                  type="tel"
                  placeholder="+998 (99)-999-99-99"
                  className="w-full bg-transparent border-b border-gray-500 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">
                  ГОРОД
                </label>

                <input
                  type="text"
                  placeholder="ГОРОД"
                  className="w-full bg-transparent border-b border-gray-500 py-2 outline-none"
                />
              </div>

              <div>
                <h3 className="font-bold text-sm mb-3">
                  ХОТИТЕ ОТКРЫТЬ:
                </h3>

                <div className="space-y-1 text-sm">
                  <label className="block">
                    <input type="radio" name="club" /> Фитнес студия
                  </label>

                  <label className="block">
                    <input type="radio" name="club" /> Фитнес клуб
                  </label>

                  <label className="block">
                    <input type="radio" name="club" /> Домашний спортзал
                  </label>

                  <label className="block">
                    <input type="radio" name="club" /> Тренажерный зал в отеле,
                    санатории
                  </label>

                  <label className="block">
                    <input type="radio" name="club" /> Корпоративный спортзал
                  </label>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm mb-3">
                  ПЛАНИРУЕМЫЙ СРОК ЗАПУСКА ПРОЕКТА:
                </h3>

                <div className="space-y-1 text-sm">
                  <label className="block">
                    <input type="radio" name="time" /> До 3 месяцев
                  </label>

                  <label className="block">
                    <input type="radio" name="time" /> 3–6 месяцев
                  </label>

                  <label className="block">
                    <input type="radio" name="time" /> 6–12 месяцев
                  </label>

                  <label className="block">
                    <input type="radio" name="time" /> Более 1 года
                  </label>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm mb-3">
                  КАКИЕ УСЛУГИ ВАС ИНТЕРЕСУЮТ:
                </h3>

                <div className="space-y-1 text-sm">
                  <label className="block">
                    <input type="checkbox" /> Консультация
                  </label>

                  <label className="block">
                    <input type="checkbox" /> Подбор оборудования
                  </label>

                  <label className="block">
                    <input type="checkbox" /> Расстановка тренажеров на плане
                  </label>

                  <label className="block">
                    <input type="checkbox" /> Лизинг
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-sm mb-3">
                  ЗАГРУЗИТЬ ПЛАН ПОМЕЩЕНИЯ
                </label>

                <input
                  type="file"
                  className="file:bg-[#01AEE7] file:text-white file:border-0 file:px-4 file:py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-sm mb-2">
                  КОММЕНТАРИЙ
                </label>

                <textarea
                  rows="4"
                  className="w-full bg-transparent border-b border-gray-500 resize-none outline-none"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[#01AEE7] text-white px-10 py-3 font-bold uppercase"
                >
                  ОТПРАВИТЬ
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>


    </>
  );
};

export default ClubPage;