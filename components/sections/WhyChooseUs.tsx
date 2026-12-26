
import {
  UsersRound,
  HandCoins,
  Gem,
  Headset,
  FileSearch,
  ChartNoAxesCombined,
  FileCheck2,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Experienced Team",
    description:
      "We are equipped with a team of skilled digital marketing experts specialized in delivering results for your business.",
    icon: UsersRound,
    className: "md:col-span-1",
  },
  {
    number: "02",
    title: "Focus On ROI",
    description:
      "Our digital marketing strategies are completely focused on increasing your ROI and enhancing your online presence.",
    icon: HandCoins,
    className: "md:col-span-1",
  },
  {
    number: "03",
    title: "Great Value Service",
    description:
      "Our ethos is to offer the very best digital marketing service at a reasonable price. Our services are flexible and tailored to your business needs.",
    icon: Gem,
    className: "md:col-span-1",
  },
  {
    number: "04",
    title: "Premium Support",
    description:
      "Experience premium support tailored to your needs, ensuring swift resolutions and personalized assistance for seamless operations.",
    icon: Headset,
    className: "md:col-span-1",
  },
  {
    number: "05",
    title: "Full Transparency",
    description:
      "Every penny you spend on your business and every day that we work on your project is fully accountable.",
    icon: FileSearch,
    className: "md:col-span-1",
  },
  {
    number: "06",
    title: "Driven By Result",
    description:
      "Our strategies are driven by results and we measure everything. No hiding. We let the results speak for themselves.",
    icon: ChartNoAxesCombined,
    className: "md:col-span-1",
  },
  {
    number: "07",
    title: "No Contracts",
    description:
      "We want to be your trusted digital partner because we deliver results, not because you're contractually bound.",
    icon: FileCheck2,
    className: "md:col-span-1",
  },
];

export function WhyChooseUs() {
  const intro = benefits.slice(0, 1);
  const remainingBenefits = benefits.slice(1);

  return (
    <section className="relative overflow-hidden bg-[#0B0610] px-5 py-24 text-[#F7EEF4] sm:px-8 lg:px-12 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#F50A58]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Introduction card */}
          <div className="relative flex min-h-[270px] flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#17121B] p-7 sm:p-9 md:col-span-2 lg:min-h-[300px] lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#F50A58]/10 blur-[100px]" />

            <div className="relative">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
                Why We Are The Best
              </span>

              <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                What Makes Us The{" "}
                <span className="text-[#F50A58]">Obvious Choice</span>
              </h2>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-[2px] w-28 bg-white/80 sm:w-40" />
                <span className="h-[5px] w-5 bg-[#F50A58]" />
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-7 text-white/60 sm:text-base">
                We're a growing advertising agency in Coimbatore driven by
                results. It's not just about metrics and analytics; it's
                about delivering real, tangible results for your business.
              </p>
            </div>
          </div>

          {/* Experienced Team */}
          {intro.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.015] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#F50A58]/40 hover:bg-[#F50A58]/[0.035] sm:p-8 lg:min-h-[300px]"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F50A58]/0 blur-[80px] transition-all duration-700 group-hover:bg-[#F50A58]/15" />

                <div className="relative flex items-start justify-between">
                  <Icon
                    size={38}
                    strokeWidth={1.35}
                    className="text-white/85 transition-colors duration-300 group-hover:text-[#F50A58]"
                  />
                  <span className="text-xs tracking-widest text-white/25">
                    / {item.number}
                  </span>
                </div>

                <div className="relative mt-12">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/55">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Remaining benefit cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {remainingBenefits.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.015] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#F50A58]/40 hover:bg-[#F50A58]/[0.035] sm:p-8 lg:min-h-[290px]"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F50A58]/0 blur-[80px] transition-all duration-700 group-hover:bg-[#F50A58]/15" />

                <div className="relative flex items-start justify-between">
                  <Icon
                    size={38}
                    strokeWidth={1.35}
                    className="text-white/85 transition-colors duration-300 group-hover:text-[#F50A58]"
                  />

                  <span className="text-xs tracking-widest text-white/25">
                    / {item.number}
                  </span>
                </div>

                <div className="relative mt-12">
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/55">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
