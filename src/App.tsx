/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Globe, 
  Award, 
  Shield, 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight,
  CheckCircle2,
  Building2,
  Scale,
  Languages
} from 'lucide-react';
import { motion } from 'motion/react';

const SectionHeader = ({ icon: Icon, title }: { icon: any, title: string }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shadow-lg shadow-slate-200">
      <Icon className="w-5 h-5 text-white" />
    </div>
    <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
  </div>
);

const ExperienceCard = ({ period, title, company, description, points }: any) => (
  <div className="relative pl-8 pb-12 last:pb-0">
    <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200" />
    <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-slate-900 ring-4 ring-white" />
    
    <div className="space-y-2">
      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{period}</span>
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>
      <div className="flex items-center gap-2 text-slate-600 font-medium">
        <Building2 className="w-4 h-4" />
        <span>{company}</span>
      </div>
      <p className="text-slate-500 leading-relaxed mt-2">{description}</p>
      {points && (
        <ul className="mt-4 space-y-2">
          {points.map((point: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      {/* Hero Section */}
      <header className="relative bg-white border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-32 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-3 h-3" />
              Legal Expert in Telecom & IT
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Юридическая экспертиза <br />
              <span className="text-slate-400 italic font-serif">в сфере технологий.</span>
            </h1>
            
            <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
              Более 15 лет опыта правового сопровождения крупнейших телеком-операторов. 
              Специализируюсь на IT-праве, защите данных и цифровой трансформации.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="mailto:contact@example.com" className="h-12 px-6 rounded-xl bg-slate-900 text-white font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                <Mail className="w-4 h-4" />
                Связаться
              </a>
              <div className="flex items-center gap-4 px-4 text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">Бишкек, Кыргызстан</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32">
        
        {/* Entrepreneurship Section */}
        <section>
          <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-12 opacity-10">
              <Scale className="w-64 h-64" />
            </div>
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider">
                С 2024 года
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Основатель и руководитель юридической компании</h2>
              <p className="text-slate-300 text-lg max-w-2xl">
                Специализация: телекоммуникации, IT-право, защита персональных данных, цифровые сервисы, корпоративное сопровождение в сфере связи и технологий.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {[
                  "Телекоммуникации и связь",
                  "IT-право и SaaS",
                  "Защита персональных данных",
                  "Цифровые сервисы и E-commerce"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section>
          <SectionHeader icon={Briefcase} title="Профессиональный опыт" />
          <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-100 shadow-sm">
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">ЗАО «Альфа Телеком» (MegaCom)</h3>
              <p className="text-slate-500">Ведущий оператор мобильной связи Кыргызстана</p>
            </div>
            
            <div className="space-y-0">
              <ExperienceCard 
                period="2020 – 2023"
                title="Заведующий юридическим отделом"
                company="MegaCom"
                description="Руководство юридической службой компании, стратегическое планирование и минимизация правовых рисков."
              />
              <ExperienceCard 
                period="2015 – 2019"
                title="Главный специалист юридического отдела"
                company="MegaCom"
                description="Правовое сопровождение ключевых проектов цифровизации и внедрения новых технологий."
              />
              <ExperienceCard 
                period="2008 – 2014"
                title="Юрист юридического отдела"
                company="MegaCom"
                description="Договорная работа, лицензирование и регуляторные отношения."
              />
              <ExperienceCard 
                period="2007 – 2008"
                title="Начало карьеры"
                company="MegaCom"
                description="Старт профессионального пути в телеком-секторе."
              />
            </div>

            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                Ключевые направления деятельности:
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Лицензирование", "Регуляторные отношения", "Роуминг и Интерконнект", 
                  "SaaS контракты", "Информационная безопасность", "Судебная защита",
                  "Цифровизация услуг", "Compliance"
                ].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Development */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <SectionHeader icon={GraduationCap} title="Образование" />
            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm h-full">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">2002 – 2007</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">Кыргызская государственная юридическая академия (КГЮА)</h3>
                  <p className="text-slate-500 text-sm mt-2">Специальность: Юриспруденция</p>
                  <p className="text-slate-500 text-sm italic">Квалификация: Юрист</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Фундаментальное юридическое образование с акцентом на гражданское, предпринимательское и информационное право.
                </p>
              </div>
            </div>
          </section>

          <section>
            <SectionHeader icon={Award} title="Повышение квалификации" />
            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm h-full">
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400">2019 | Китай</span>
                    <p className="text-sm font-medium text-slate-900">Правовые аспекты 4G/5G и цифровых технологий</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400">2020 – 2024</span>
                    <p className="text-sm font-medium text-slate-900">Цифровое право, защита данных и кибербезопасность</p>
                    <p className="text-xs text-slate-500 mt-1">Академия права АЮКК, АУЦА, LegalTech программы</p>
                  </div>
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* International Experience */}
        <section>
          <SectionHeader icon={Globe} title="Международный опыт" />
          <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <p className="text-slate-500 leading-relaxed">
                  2015–2022 — Служебные командировки и международное сотрудничество.
                </p>
              </div>
              <div className="md:col-span-2 grid grid-cols-2 gap-4">
                {["Казахстан", "Россия", "Турция", "ОАЭ"].map((country, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                    <span className="font-semibold text-slate-700">{country}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100">
              <p className="text-slate-600 text-sm">
                Переговоры по роумингу и интерконнекту, участие в рабочих группах РСС, изучение международных стандартов телеком-регулирования и цифровизации.
              </p>
            </div>
          </div>
        </section>

        {/* Competencies */}
        <section>
          <SectionHeader icon={Award} title="Ключевые компетенции" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "15+ лет опыта", desc: "В телеком и IT секторе", icon: Briefcase },
              { title: "Законодательство КР", desc: "Связь, информация, E-commerce", icon: Scale },
              { title: "Переговоры", desc: "Международный уровень и Compliance", icon: Globe },
              { title: "English", desc: "Upper-Intermediate (Business)", icon: Languages }
            ].map((skill, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-4">
                  <skill.icon className="w-5 h-5 text-slate-400" />
                </div>
                <h4 className="font-bold text-slate-900">{skill.title}</h4>
                <p className="text-xs text-slate-500 mt-1">{skill.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center space-y-8 py-20">
          <h2 className="text-3xl font-bold text-slate-900">Готов к сотрудничеству</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Предоставляю юридические услуги на проектной или почасовой основе. 
            Гарантирую глубокую экспертизу и профессиональный подход.
          </p>
          <div className="flex justify-center gap-4">
            <button className="h-14 px-10 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
              Нанять эксперта
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <Scale className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight">Legal Portfolio</span>
          </div>
          <p className="text-sm text-slate-400">
            © 2026 Юридическая экспертиза в сфере Телеком и IT.
          </p>
        </div>
      </footer>
    </div>
  );
}
