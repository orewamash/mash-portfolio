import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';

function Overview() {
  const isMobile = useIsMobile();

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.title}>
        {isMobile ? (
          <AppearTitle key="mobile-queto">
            <h3 className="h3">Developing is like roaming </h3>
            <h3 className="h3">the universe &mdash; the deeper</h3>
            <h3 className="h3">
              you go, the more <span className="medium">fascinating</span>
            </h3>
            <h3 className="h3">it becomes, revealing</h3>
            <h3 className="h3">
              new <span className="medium">wonders</span> that are as
            </h3>
            <h3 className="h3">
              <span className="medium">satisfying</span> as they are <span className="medium">endless</span>
            </h3>
          </AppearTitle>
        ) : (
          <AppearTitle key="desktop-queto">
            <h3 className="h3">Developing is like roaming the</h3>
            <h3 className="h3">universe &mdash; the deeper you go,</h3>
            <h3 className="h3">
              the more <span className="medium">fascinating</span> it becomes,
            </h3>
            <h3 className="h3">
              revealing new <span className="medium">wonders</span> that are
            </h3>
            <h3 className="h3">
              as <span className="medium">satisfying</span> as they are <span className="medium">endless</span>
            </h3>
          </AppearTitle>
        )}
      </div>
      <div className={clsx(styles.text, 'p-l', styles.myStory)}>
        <AppearTitle>
          <span>Some words</span>
        </AppearTitle>
      </div>
      <div className={styles.desc}>
        {!isMobile ? (
          <AppearTitle key="desktop-overview">
            <h6 className="h6">Hey there! I&apos;m Madhesh, a 17-year-old student developer from India</h6>
            <h6 className="h6">studying Electronics and Communication Engineering, though most of</h6>
            <h6 className="h6">my curiosity pulls me toward software — exploring how things work,</h6>
            <h6 className="h6">then building them myself.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I learn best by building. An idea starts as a question or something I</h6>
            <h6 className="h6">want to understand, so I research, write code, break things, fix them,</h6>
            <h6 className="h6">and slowly shape it into something that actually works.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>My interests sit mostly in software — web development, AI and machine</h6>
            <h6 className="h6">learning, developer tools, and interactive websites I can tinker with.</h6>

            <h6 className={clsx(styles.paddingTop, 'h6')}>Still early in the journey, and honestly, I like it that way.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Madhesh.</h6>
          </AppearTitle>
        ) : (
          <AppearTitle key="mobile-overview">
            <h6 className="h6">Hey there! I&apos;m Madhesh, a 17-year-old student developer </h6>
            <h6 className="h6">from India, studying Electronics and Communication</h6>
            <h6 className="h6">Engineering, though most of my curiosity pulls me toward</h6>
            <h6 className="h6">software and building things myself.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I learn best by building. An idea starts as a question or</h6>
            <h6 className="h6">something I want to understand, so I research, write code,</h6>
            <h6 className="h6">break things, fix them, and slowly shape it into something</h6>
            <h6 className="h6">that actually works.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>My interests sit mostly in software — web development,</h6>
            <h6 className="h6">AI and machine learning, developer tools, and interactive</h6>
            <h6 className="h6">websites I can tinker with.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I&apos;m still early in my journey, and I like that — there&apos;s a</h6>
            <h6 className="h6">lot left to learn and a lot left to build.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Madhesh.</h6>
          </AppearTitle>
        )}
      </div>
    </section>
  );
}
export default Overview;
