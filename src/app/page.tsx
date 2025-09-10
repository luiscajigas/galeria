import Image from "next/image";
import { Dumbbell, Circle } from "lucide-react";
import {
  BriefcaseIcon,
  PlayIcon,
  TrophyIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 md:p-12">
      <div className="grid max-w-7xl mx-auto grid-cols-1 lg:grid-cols-4 gap-x-10 gap-y-12">

        <article className="lg:col-span-3 bg-white rounded-2xl shadow-md overflow-hidden max-w-[850px]">
          <div className="grid md:grid-cols-2">
            <Image
              src="/images/lampara.jpg"
              alt="Lamp"
              width={640}
              height={380}
              className="rounded-2xl object-cover w-100 h-85 ml-3 mt-10"
            />
            <div className="flex flex-col p-6 mt-10">
              <h2 className="text-2xl font-semibold text-black leading-snug max-w-[300px]">
                Green plants are going to Extinct about 500 times faster than they should, Study finds
              </h2>
              <p className="mt-5 text-sm text-gray-500 max-w-[300px]">
                If you are the sort of person who just can not keep a plant alive, you are not alone,
                according to a new study published June 10 in the journal Nature.
              </p>
              <div className="flex items-center gap-4 mt-7">
                <Image
                  src="/images/perfil3.jpg"
                  alt="Alexander"
                  width={60}
                  height={60}
                  className="rounded-full w-15 h-15"
                />
                <div className="text-sm">
                  <p className="font-semibold text-black">Alexander Parkinson</p>
                  <p className="text-gray-400">Jun 20, 2019</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <aside className="bg-white rounded-2xl shadow-md p-6 max-h-[410px] max-w-[210px] lg:col-start-4 lg:-ml-10">
          <nav className="flex flex-col gap-5 text-sm">
            {[{
              icon: <Circle className="w-5 h-5" />,
              label: "Global"
            }, {
              icon: <BriefcaseIcon className="w-5 h-5" />,
              label: "Business"
            }, {
              icon: <PlayIcon className="w-5 h-5" />,
              label: "Entertainment"
            }, {
              icon: <TrophyIcon className="w-5 h-5 text-white" />,
              label: "Sports",
              active: true
            }, {
              icon: <Dumbbell className="w-5 h-5" />,
              label: "Health"
            }].map(({ icon, label, active }) => (
              <button
                key={label}
                type="button"
                className={`w-full flex items-center gap-3 rounded-lg px-2 py-2 font-bold ${
                  active ? "text-gray-700" : "text-gray-400 hover:bg-gray-50"
                }`}
              >
                <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${
                  active ? "bg-blue-700" : "bg-gray-100 text-gray-400"
                } ${active && "text-white"}`}>
                  {icon}
                </div>
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <article className="lg:row-span-2 bg-white rounded-2xl shadow-md overflow-hidden">
          <Image
            src="/images/cafe.jpg"
            alt="Coffee"
            width={520}
            height={400}
            className="rounded-2xl object-cover w-65 h-60 ml-4 mt-4 mb-4"
          />
          <div className="p-6">
            <h3 className="font-bold text-gray-800">
              How to make the perfect morning coffee, according to the Science
            </h3>
            <div className="flex items-center gap-4 mt-6">
              <Image
                src="/images/perfil2.jpg"
                alt="Tara"
                width={60}
                height={60}
                className="rounded-full w-15 h-15"
              />
              <div className="text-sm">
                <p className="font-semibold text-black">Tara Gibson</p>
                <p className="text-gray-400">Jul 13, 2019</p>
              </div>
            </div>
          </div>
        </article>

        <section className="lg:col-start-2 lg:col-end-4 flex justify-center">
          <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-center h-[160px] lg:w-[453px] mx-auto lg:-ml-0.5">
            <div className="flex items-center gap">
              <input
                type="text"
                placeholder="Search for articles"
                className="flex-1 h-10 px-4 rounded bg-gray-100 text-sm font-bold text-gray-600 border border-gray-200 focus:outline-none"
              />
              <button
                className="w-12 h-12 bg-blue-700 text-white rounded flex items-center justify-center transition"
                aria-label="search"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-1 font-bold text-gray-400">
              {["#Politics", "#Science", "#Movies", "#Technology"].map(tag => (
                <button key={tag} className="px-3 py-1 transition">{tag}</button>
              ))}
            </div>
          </div>
        </section>

        <article className="lg:col-span-1 lg:col-start-4 lg:row-start-2 flex items-center bg-white rounded-2xl shadow-md overflow-hidden h-[155px] max-w-[310px] pl-5 pt-5 pb-5 lg:-ml-35">
          <Image
            src="/images/edificios.jpg"
            alt="Short film thumbnail"
            width={160}
            height={120}
            className="rounded-lg w-40 h-30 object-cover"
          />
          <div className="flex flex-col justify-center flex-4 ml-4">
            <div className="flex items-start">
              <div className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-blue-700 text-blue-700 bg-transparent text-xs">
                ▶
              </div>
            </div>
            <h3 className="text-sm font-bold text-black leading-tight mt-2">
              An Inspiring Short Film
            </h3>
            <div className="flex items-center gap-2 mt-2 font-bold text-xs text-gray-400">
              <span aria-hidden="true">👁</span>
              <span>80,989</span>
            </div>
          </div>
        </article>

        <section className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-nowrap max-w-[540px]">
          <div className="flex items-center gap-6 flex-nowrap">
            <Image
              src="/images/perfil.jpg"
              alt="Alex Morrison"
              width={200}
              height={220}
              className="rounded-2xl w-50 h-55 object-cover"
            />
            <div className="flex-1 flex flex-col h-full">
              <div>
                <h4 className="text-2xl font-semibold text-gray-800">Alex Morrison</h4>
                <p className="text-sm font-bold text-gray-400 mt-1">Senior Journalist</p>
              </div>
              <div className="mt-5 flex flex-col items-start">
                <div className="bg-gray-100 rounded-lg px-4 py-3 flex items-center gap-13">
                  {[
                    { label: "Articles", value: "34" },
                    { label: "Followers", value: "980" },
                    { label: "Rating", value: "8.9" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col items-center">
                      <div className="text-xs font-bold text-gray-400">{label}</div>
                      <div className="mt-3 text-2xl font-bold text-black">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-4">
                  <button className="w-[130px] px-10 py-3 border border-gray-300 text-gray-400 font-bold rounded-lg text-sm transition">Chat</button>
                  <button className="w-[130px] px-10 py-3 bg-blue-700 text-white font-bold rounded-lg text-sm transition">Follow</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="lg:col-start-4 lg:row-start-3 flex flex-col gap-10 h-full lg:justify-end">
          <div className="w-[220px] flex justify-between lg:-ml-13">
            <button className="w-18 h-18 rounded-full bg-white text-3xl text-gray-400 shadow-md transition">‹</button>
            <button className="w-18 h-18 rounded-full bg-white text-3xl text-gray-400 shadow-md transition">›</button>
          </div>
          <div className="w-[270px] bg-white rounded-2xl shadow-md p-6 flex flex-wrap gap-5 text-xs lg:-ml-23">
            {[
              { tag: "Donald Trump" },
              { tag: "USA" },
              { tag: "Politics" },
              { tag: "2020", active: true },
            ].map(({ tag, active }) => (
              <span
                key={tag}
                className={`px-6 py-2 rounded-xs cursor-pointer ${
                  active
                    ? "bg-gray-100 text-blue-600 border-2 border-blue-400"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
