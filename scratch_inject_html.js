const fs = require('fs');

function injectHtml(file, htmlContent) {
  let content = fs.readFileSync(file, 'utf8');
  // Avoid duplicate injection
  if (content.includes('full_story_html')) {
    content = content.replace(/"full_story_html": ".*",\n/s, '');
  }
  
  // Insert before "url":
  const safeHtml = JSON.stringify(htmlContent);
  content = content.replace(/"url":/, `"full_story_html": ${safeHtml},\n  "url":`);
  fs.writeFileSync(file, content);
  console.log(`Injected HTML into ${file}`);
}

const p1Html = `
<h2>The Vision: A Joyous Eid for Every Child</h2>
<p>In the heart of Sirajganj, a humble family-operated Madrasa serves as a beacon of hope and education for 31 dedicated students and teachers. For many of these students, especially those orphaned at a young age, the Madrasa is more than just a place of learning—it is their home, their sanctuary, and their family. As the holy month of Ramadan approached, followed by the joyous occasion of Eid-ul-Fitr, the stark reality of poverty threatened to overshadow the festivities.</p>
<p>Eid is a time of celebration, new clothes, and special meals. But for these vulnerable children, the prospect of an empty plate and worn-out clothes was a painful reminder of their struggles. Recognizing this profound need, We Do Charity launched its very first initiative: <strong>The Sirajganj Family Madrasa Eid Packages Project</strong>. Our mission was clear—to ensure that no student or teacher at this Madrasa would feel forgotten on the day of Eid.</p>

<h3>The Challenge of Poverty in Rural Education</h3>
<p>Rural Madrasas often operate on shoestring budgets, relying heavily on local community goodwill to keep their doors open. The teachers, who dedicate their lives to imparting moral and academic education, often do so with minimal compensation. The students, many of whom come from extremely impoverished backgrounds, lack basic necessities. The intersection of poverty and education is a critical challenge in Bangladesh, where financial constraints frequently force children out of school and into child labor.</p>
<p>By providing these Eid packages, we aimed not only to bring immediate joy but also to validate their dedication to learning. An Eid package is more than just food; it is a profound psychological uplift. It tells these children that they matter, that their community cares, and that their pursuit of education is valued.</p>

<h2>Our Transparent Process and Execution</h2>
<p>We set an initial fundraising target of 26,000 BDT to cover the basic Eid packages for the students. The response from our compassionate donors was overwhelming. We rapidly exceeded our target, raising a total of 46,920 BDT. This incredible generosity allowed us to significantly expand the scope of our impact.</p>
<p>With the expanded budget, we meticulously planned the distribution to maximize the benefit. The cost per standard package was carefully negotiated and procured at 1,423 BDT, ensuring high-quality items while maintaining financial efficiency. Every single Taka donated went directly into the packages—true to our 100% donation policy.</p>
<ul>
<li><strong>Target Reached:</strong> 26,000 BDT</li>
<li><strong>Total Funds Raised:</strong> 46,920 BDT</li>
<li><strong>Total Funds Expended:</strong> 46,920 BDT</li>
</ul>

<h3>Special Provisions for Orphaned Students</h3>
<p>Because we exceeded our target by 20,920 BDT, we were able to provide something truly special. We allocated an additional 4,500 BDT specifically to purchase extra gifts for the orphaned students at the Madrasa. For children who have lost their parents, Eid can be a particularly lonely time. These special gifts brought immeasurable smiles to their faces, providing a sense of warmth and familial love.</p>
<p>Furthermore, the surplus funds allowed us to extend our gratitude to the hardworking teachers. They received comprehensive Eid packages as well, honoring their selfless dedication to shaping the future of these children.</p>

<h2>The Impact: A Transformative First Step</h2>
<p>The successful execution of this project was a watershed moment for We Do Charity. As our inaugural project, it proved that collective compassion could tangibly change lives. When our volunteers arrived at the Madrasa in Sirajganj, the atmosphere transformed. The joy on the faces of the 31 beneficiaries as they received their packages was indescribable.</p>
<p>The Eid packages brought immediate relief to families who would have otherwise struggled to afford a festive meal. For the teachers, it was a moment of deep appreciation. This project did more than just provide food; it fostered a profound sense of community solidarity and hope.</p>
<p>We Do Charity continues to carry the spirit of this first project into all our current endeavors. It taught us the power of transparency, the importance of focusing on the most vulnerable, and the incredible impact that a united group of donors can achieve. The Sirajganj Madrasa Eid project remains a foundational pillar of our organizational ethos, inspiring us to keep expanding our reach and deepening our impact across Bangladesh.</p>
`;

injectHtml('src/data/projects/project-1.ts', p1Html);

