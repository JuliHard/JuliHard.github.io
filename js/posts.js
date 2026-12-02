/* ==========================================================
   BLOG POSTS
   Add new posts at the TOP of the list. Each post needs:
     id      – short unique slug, used in the URL (blog.html#your-id)
     month / day / year
     title, tags, excerpt
     body    – HTML inside backticks
   ========================================================== */
const POSTS = [
  {
    id: 'post-1',
    month: 'Jun',
    day: '03',
    year: '2026',
    title: 'On Getting Started with Computational Methods',
    tags: ['Methods', 'Grad School'],
    excerpt: 'A reflection on the learning curve of computational social science and resources that helped me get started.',
    body: `
      <p>When I first started using computational methods in my research, I had no idea where to begin. This post is for anyone who feels the same way — a brief roadmap of how I got oriented and what I'd tell my earlier self.</p>
      <h3>Start with the question, not the tool</h3>
      <p>The biggest mistake I see (and made myself) is learning a method in the abstract, untethered to a real research question. Pick a project you care about and let the question drive your choice of method. The learning sticks so much better when there's a stake involved.</p>
      <h3>Resources I keep returning to</h3>
      <p>A few things that genuinely helped: <em>Text as Data</em> by Grimmer, Stewart & Roberts for text analysis; the Mixtape for causal inference; and the <em>R for Data Science</em> book for getting comfortable in R. All are freely available online.</p>
      <p>The most important thing is to just start. Run something on real data, even if it's wrong. The errors teach you more than the documentation.</p>
    `
  },
  {
    id: 'post-2',
    month: 'Mar',
    day: '18',
    year: '2026',
    title: 'Notes from a Conference I Almost Didn\'t Attend',
    tags: ['Academic Life'],
    excerpt: 'Reflections on the unexpected value of going even when you feel like you have nothing ready to show.',
    body: `
      <p>I almost skipped this year's [Conference Name]. My paper wasn't finished, I felt underprepared, and the flight was expensive. I went anyway. Here's what I learned.</p>
      <h3>Conferences are about people, not papers</h3>
      <p>I presented a half-finished argument and got the most generative feedback I've received all year. The discussant pointed me toward two papers I hadn't read that changed how I think about one of my core mechanisms.</p>
      <p>The hallway conversations, the dinners, the chance encounters — those are the real conference. The panels are almost secondary.</p>
      <h3>Go anyway</h3>
      <p>If you're a grad student on the fence: go. The paper doesn't need to be finished. You need to be in the room.</p>
    `
  },
  {
    id: 'post-3',
    month: 'Jan',
    day: '07',
    year: '2026',
    title: 'What I\'m Reading This Semester',
    tags: ['Reading', 'Dissertation'],
    excerpt: 'A running list of books and articles on my desk as I work through the second chapter of my dissertation.',
    body: `
      <p>Here's what's currently on my desk, sorted loosely by how central it is to my current chapter:</p>
      <h3>Core reads</h3>
      <p>[Book or article title] — This one is reshaping how I think about [concept]. I keep coming back to the third chapter.</p>
      <p>[Book or article title] — Dense but worth it. The framework in chapter two maps almost directly onto my empirical context.</p>
      <h3>Background reading</h3>
      <p>[Book or article title] — Context-setting. Less directly relevant but I'm glad I read it.</p>
      <p>I'll update this list as the semester goes on. Feel free to reach out if you're working on related questions — I'd love to compare notes.</p>
    `
  }
];
