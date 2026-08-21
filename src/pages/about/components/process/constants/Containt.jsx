/* eslint-disable react/jsx-key */

const containt = [
  {
    smallTitle: 'Development',
    bigTitle: 'Development Lifecycle',
    desc: [
      <div className="p-l">I start by understanding what I&apos;m actually trying to solve, then research</div>,
      <div className="p-l">the problem, plan an approach, and build a first version. From there it&apos;s</div>,
      <div className="p-l">testing, finding what breaks, and improving it until it actually works.</div>,
    ],
    descMobile: [
      <div className="p-l">I start by understanding what I&apos;m actually trying to</div>,
      <div className="p-l">solve, then research the problem, plan an approach,</div>,
      <div className="p-l">and build a first version. From there it&apos;s testing,</div>,
      <div className="p-l">finding what breaks, and improving until it works.</div>,
    ],
    options: [
      { title: 'Understand the Problem', desc: 'Get clear on what actually needs solving before touching any code' },
      { title: 'Research & Explore', desc: 'Look at how others solved it and which tools could help' },
      { title: 'Plan the Approach', desc: 'Decide on a direction — simple enough to start, solid enough to grow' },
      { title: 'Design the Architecture', desc: 'Sketch how the pieces connect — data flow, modules, and boundaries' },
      { title: 'Build the Prototype', desc: 'Get a rough working version running quickly to test the core idea' },
      { title: 'Develop', desc: 'Turn the prototype into proper, structured code feature by feature' },
      { title: 'Test & Debug', desc: 'Break it on purpose, trace what failed, and fix the real cause' },
      { title: 'Improve', desc: 'Refactor, optimize, and polish based on what testing revealed' },
      { title: 'Deploy & Learn', desc: 'Ship it, watch how it behaves in the real world, and note what to do better' },
    ],
  },
  {
    smallTitle: 'Workflow',
    bigTitle: 'Workflow',
    desc: [
      <div className="p-l">My workflow is simple: understand the idea, figure out what I need to learn,</div>,
      <div className="p-l">build a first version, and keep improving it. I don&apos;t expect perfection —</div>,
      <div className="p-l">most of the interesting learning happens while debugging.</div>,
    ],
    descMobile: [
      <div className="p-l">My workflow is simple: understand the idea, figure out</div>,
      <div className="p-l">what I need to learn, build a first version, and keep</div>,
      <div className="p-l">improving it. I don&apos;t expect perfection — most of the</div>,
      <div className="p-l">interesting learning happens while debugging.</div>,
    ],
    options: [
      { title: 'Idea', desc: 'Every project starts as a question, a problem, or a random thought' },
      { title: 'Research', desc: 'Dig into the topic, existing solutions, and what has been tried before' },
      { title: 'Requirements', desc: 'Define what the thing actually needs to do — and what it does not' },
      { title: 'Planning', desc: 'Break the work into steps that can actually be finished one by one' },
      { title: 'Technology Selection', desc: 'Pick the languages, frameworks, and tools that fit the problem' },
      { title: 'Architecture', desc: 'Decide how the system is structured before diving deep into code' },
      { title: 'Prototype', desc: 'Build a quick, rough version to prove the idea works at all' },
      { title: 'Development', desc: 'Write the real implementation, iterating as understanding grows' },
      { title: 'Testing', desc: 'Check behavior against expectations across inputs and edge cases' },
      { title: 'Debugging', desc: 'Hunt down what broke, read the errors, and fix the actual cause' },
      { title: 'Iteration', desc: 'Repeat the build-test-fix loop until things feel right' },
      { title: 'Polish', desc: 'Refine details — performance, UX, edge cases, and small touches' },
      { title: 'Documentation', desc: 'Write down how it works so future-me and others can understand it' },
      { title: 'Deployment', desc: 'Get it running somewhere real and make sure it stays that way' },
    ],
  },
];
export default containt;
