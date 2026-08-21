/* eslint-disable react/jsx-props-no-spreading */
import Hero from '@src/pages/about/components/hero/Hero';
import Overview from '@src/pages/about/components/overview/Overview';
import Services from '@src/pages/about/components/services/Services';
import Process from '@src/pages/about/components/process/Process';
import CustomHead from '@src/components/dom/CustomHead';

const seo = {
  title: 'Madhesh Yuvaraj - About',
  description: 'A 17-year-old student developer from India building software he is curious about — web apps, AI experiments, developer tools, and interactive experiences.',
  keywords: [
    'Madhesh Yuvaraj',
    'About Madhesh Yuvaraj',
    'About me',
    'Student Developer',
    'Software Developer India',
    'Software Development',
    'Web Development',
    'AI and Machine Learning',
    'Developer Tools',
    'CLI Applications',
    'Interactive Websites',
    'Learn by Building',
  ],
};
function Page() {
  return (
    <>
      <CustomHead {...seo} />

      <Hero />
      <Overview />
      <Services />
      <Process />
    </>
  );
}

export default Page;
