export type ExampleThumbId =
  | "company"
  | "product"
  | "pitch"
  | "startup"
  | "investors"
  | "sales"
  | "kpi"
  | "report"
  | "hire"
  | "ai";

type Tone =
  | "moss"
  | "volt"
  | "candy"
  | "ink"
  | "neon"
  | "sunset"
  | "amber"
  | "split"
  | "coral"
  | "ocean"
  | "defense"
  | "night"
  | "bricks"
  | "wine";

type ThumbSpec = {
  tone: Tone;
  kicker: string;
  title: string;
  sub: string;
  chips?: string[];
  steps?: string[];
};

const SPECS: Record<ExampleThumbId, ThumbSpec> = {
  company: {
    tone: "ink",
    kicker: "Компания",
    title: "Кто мы и что делаем",
    sub: "Оффер → аудитория → шаг",
  },
  product: {
    tone: "ocean",
    kicker: "Продукт",
    title: "Кому и зачем",
    sub: "Ценность на одном слайде",
  },
  pitch: {
    tone: "volt",
    kicker: "Питч",
    title: "Одна идея — один слайд",
    sub: "Без PowerPoint",
  },
  startup: {
    tone: "neon",
    kicker: "Стартап",
    title: "Проблема → решение",
    sub: "Рынок и метрики",
    chips: ["Problem", "Solution", "Ask"],
  },
  investors: {
    tone: "defense",
    kicker: "Инвесторы",
    title: "Питч-дек",
    sub: "Структура на 10 минут",
    chips: ["Why now", "Traction", "Ask"],
  },
  sales: {
    tone: "amber",
    kicker: "КП",
    title: "Оффер клиенту",
    sub: "Выгоды и следующий шаг",
  },
  kpi: {
    tone: "bricks",
    kicker: "Отчёт",
    title: "Цифры недели",
    sub: "Рост, конверсия, next step",
    chips: ["+18%", "OKR", "Go"],
  },
  report: {
    tone: "coral",
    kicker: "Итоги",
    title: "Отчёт о работе",
    sub: "Период → цифры → вывод",
    steps: ["Период", "Цифры", "Вывод"],
  },
  hire: {
    tone: "sunset",
    kicker: "Партнёрам",
    title: "Совместный шаг",
    sub: "Роль → выгода → оффер",
  },
  ai: {
    tone: "split",
    kicker: "Показо",
    title: "Нейросеть собирает слайды",
    sub: "По теме за минуты",
  },
};

export function ExampleThumb(props: { id: ExampleThumbId; title: string }) {
  const { id, title } = props;
  const spec = SPECS[id];
  if (!spec) {
    return (
      <div className="example-thumb" aria-label={title}>
        <div className="example-thumb__inner example-thumb__pad">
          <span className="example-thumb__title">{title}</span>
        </div>
      </div>
    );
  }

  const label = title || spec.title;

  if (spec.tone === "split") {
    return (
      <div className={`example-thumb example-thumb--${id}`} aria-label={label}>
        <div className="example-thumb__inner example-thumb__split">
          <div className="example-thumb__split-text">
            <span className="example-thumb__kicker">{spec.kicker}</span>
            <span className="example-thumb__title">{spec.title}</span>
            <span className="example-thumb__sub">{spec.sub}</span>
          </div>
          <div className="example-thumb__stack" aria-hidden>
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  }

  if (spec.steps) {
    return (
      <div className={`example-thumb example-thumb--${id}`} aria-label={label}>
        <div className={`example-thumb__inner example-thumb__pad example-thumb__tone-${spec.tone}`}>
          <span className="example-thumb__kicker">{spec.kicker}</span>
          <span className="example-thumb__title">{spec.title}</span>
          <ol className="example-thumb__steps">
            {spec.steps.map((step, i) => (
              <li key={step}>
                <span className="example-thumb__n">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className={`example-thumb example-thumb--${id}`} aria-label={label}>
      <div className={`example-thumb__inner example-thumb__pad example-thumb__tone-${spec.tone}`}>
        <span className="example-thumb__kicker">{spec.kicker}</span>
        <span className="example-thumb__title example-thumb__title--lg">{spec.title}</span>
        <span className="example-thumb__sub">{spec.sub}</span>
        {spec.chips ? (
          <div className="example-thumb__chips">
            {spec.chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
