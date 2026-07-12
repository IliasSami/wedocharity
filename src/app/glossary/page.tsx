import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glossary | We Do Charity",
  description: "Learn about the Islamic terms and concepts that guide our philanthropic efforts at We Do Charity Foundation.",
};

export default function GlossaryPage() {
  const terms = [
    {
      term: "Sadaqah",
      definition: "Voluntary charity given out of compassion, love, friendship (fraternity), religious duty or generosity. It can be money, food, clothing, or even a smile. Our foundation operates heavily on the principles of Sadaqah.",
    },
    {
      term: "Zakat",
      definition: "Obligatory almsgiving in Islam, which is one of the Five Pillars of Islam. It is an annual payment made on qualifying wealth that is distributed to specific categories of people in need.",
    },
    {
      term: "Madrasa",
      definition: "An educational institution, often associated with Islamic learning, where students study subjects ranging from theology and law to mathematics and literature. We frequently support Madrasas through our 'Sharing Knowledge' pillar.",
    },
    {
      term: "Alhamdulillah",
      definition: "An Arabic phrase meaning 'Praise be to Allah'. We use this to express gratitude to God for the success of our projects and the generosity of our donors.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-8 border-b border-gray-200 dark:border-gray-800 pb-8">
        Glossary of Terms
      </h1>
      <dl className="space-y-12">
        {terms.map((item, index) => (
          <div key={index}>
            <dt className="text-2xl font-bold mb-3">{item.term}</dt>
            <dd className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {item.definition}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
