import React from 'react'
import best_characteristics from '../assets/best_characteristics.png'

const productPage = () => {
  return (
    <div>
      <div className="bg-[#01AEE7] text-white text-center p-10">
        <p className="text-sm mb-3">НАШИ ПРЕИМУЩЕСТВА</p>
        <h1 className="text-3xl mb-5">ПРЕИМУЩЕСТВА TRUE FITNESS</h1>
        <p className="text-sm">БЛАГОДАРЯ КОТОРЫМ МЫ ЯВЛЯЕМСЯ МИРОВЫМ ЛИДЕРОМ В ПРОИЗВОДСТВЕ ФИТНЕС-ОБОРУДОВАНИЯ</p>
      </div>

      <div className="flex flex-wrap justify-center p-10">
        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">ЛУЧШИЕ ХАРАКТЕРИСТИКИ В КЛАССЕ</h3>
          <p className="text-gray-500 text-sm">Наши тренажеры имеют самые совершенные характеристики в классе, от более мощных технических показателей до расширенных функциональных возможностей</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">ВЫСОКАЯ НАДЕЖНОСТЬ ОБОРУДОВАНИЯ</h3>
          <p className="text-gray-500 text-sm">Высокое качество тренажеров это визитная карточка TRUE, кроме того TRUE предоставляет до 5 лет полной гарантии на кардио тренажеры</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">НИЗКАЯ СТОИМОСТЬ ВЛАДЕНИЯ</h3>
          <p className="text-gray-500 text-sm">Тренажеры способны выдерживать серьезную эксплуатационную нагрузку, сохраняя минимальные затраты на сервис, что обеспечивает минимальную стоимость владения</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">КАЧЕСТВЕННЫЙ И ОПЕРАТИВНЫЙ СЕРВИС</h3>
          <p className="text-gray-500 text-sm">Оборудование должно работать бесперебойно, поэтому мы уделяем особое внимание наличию всех необходимых запчастей и высокой срочности их технического ремонта</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">ЦЕНЫ НИЖЕ ЧЕМ У АНАЛОГОВ</h3>
          <p className="text-gray-500 text-sm">Стоимость тренажеров вас приятно удивит. Несмотря на то что мы полностью превосходим конкурентов, наши цены ниже</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">СОВЕРШЕННАЯ ПРОИЗВОДИТЕЛЬНОСТЬ</h3>
          <p className="text-gray-500 text-sm">Тренажеры TRUE обеспечивают непревзойденный уровень тренировок для достижения самых высоких результатов</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">АБСОЛЮТНЫЕ ЛИДЕРЫ ПО КОЛИЧЕСТВУ ИННОВАЦИЙ</h3>
          <p className="text-gray-500 text-sm">Наши тренажеры имеют самые совершенные характеристики в классе, от более мощных технических показателей до расширенных функциональных возможностей</p>
        </div>

        <div className="w-60 text-center p-4">
          <img src={best_characteristics} className="w-full h-36 mb-4" />
          <h3 className="text-[#01AEE7] mb-2">МАКСИМАЛЬНОЕ УДОБСТВО И ФУНКЦИОНАЛЬНОСТЬ</h3>
          <p className="text-gray-500 text-sm">Компания TRUE продумывает все технические нюансы и делает тренажеры максимально удобными и функциональными</p>
        </div>
      </div>

      <div className="text-center p-10">
        <span className="bg-[#01AEE7] text-white text-sm p-2">TOP 5</span>
        <h2 className="text-xl mt-5">БРЕНД TRUE FITNESS ВХОДИТ В ТОП 5 КРУПНЕЙШИХ ПРОИЗВОДИТЕЛЕЙ ФИТНЕС ОБОРУДОВАНИЯ</h2>
        <hr className="mt-6" />
      </div>
    </div>
  )
}

export default productPage