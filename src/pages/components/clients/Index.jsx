import AppearByWords from '@src/components/animationComponents/appearByWords/Index';
import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import Badge from '@src/pages/components/clients/components/Badge';
import clsx from 'clsx';
import { gsap } from 'gsap';
import styles from '@src/pages/components/clients/styles/clients.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';
import { useIsomorphicLayoutEffect } from '@src/hooks/useIsomorphicLayoutEffect';
import { useRef } from 'react';
import { useWindowSize } from '@darkroom.engineering/hamo';

function Clients() {
  const isMobile = useIsMobile();
  const textRefs = useRef([]);
  const badgeRefs = useRef([]);
  const rootRef = useRef();
  const windowSize = useWindowSize();

  const setupScrollAnimation = () => {
    const ctx = gsap.context(() => {
      if (!isMobile) {
        const vw = (coef) => windowSize.height * (coef / 100);
        textRefs.current.forEach((textRef, index) => {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: rootRef.current,
                start: index === 0 ? `top-=${vw(35)}` : `top+=${vw(35 + 5.5555556 * index)}`,
                end: index === 0 ? `bottom-=${vw(35 + 5.5555556 * index)}` : `bottom+=${vw(25)}`,
                toggleActions: 'play none reverse none',
                scrub: true,
                scroller: document?.querySelector('main'),
                invalidateOnRefresh: true,
              },
            })
            .to(textRef, {
              top: `${10 + 30 * index + 5.5555556 * index}vw`,
            });
        });
      }
    });

    return ctx;
  };

  useIsomorphicLayoutEffect(() => {
    const ctx = setupScrollAnimation(textRefs, rootRef, windowSize, isMobile);
    return () => ctx.kill();
  }, [isMobile, windowSize.height]);

  return (
    <section ref={rootRef} className={clsx(styles.root, 'layout-grid-inner')}>
      <h1 className={clsx(styles.sectionTitle, 'h1')}>
        <AppearByWords>Clients</AppearByWords>
      </h1>
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2026</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[0] = el;
        }}
        className={styles.first}
      >
        <Badge name="company1" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Software DevOps</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">At Matrix, I spearheaded the design and</div>
            <div className="p-l">implementation of end-to-end CI/CD pipelines</div>
            <div className="p-l">that dramatically reduced deployment cycles.</div>
            <div className="p-l">I automated infrastructure provisioning using</div>
            <div className="p-l">Infrastructure as Code principles, ensuring</div>
            <div className="p-l">consistent and reproducible environments</div>
            <div className="p-l">across development, staging, and production.</div>
            <div className="p-l">My role involved monitoring system health,</div>
            <div className="p-l">optimizing build processes, and collaborating</div>
            <div className="p-l">closely with development teams to deliver</div>
            <div className="p-l">reliable, scalable software at speed.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.firstEmpty} />
          <div
            ref={(el) => {
              textRefs.current[0] = el;
            }}
            className={styles.firstText}
          >
            <AppearTitle>
              <h6 className="h6">2026</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>Software DevOps</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">At Matrix, I spearheaded the design and</div>
              <div className="p-l">implementation of end-to-end CI/CD pipelines</div>
              <div className="p-l">that dramatically reduced deployment cycles.</div>
              <div className="p-l">I automated infrastructure provisioning using</div>
              <div className="p-l">Infrastructure as Code principles, ensuring</div>
              <div className="p-l">consistent and reproducible environments</div>
              <div className="p-l">across development, staging, and production.</div>
              <div className="p-l">My role involved monitoring system health,</div>
              <div className="p-l">optimizing build processes, and collaborating</div>
              <div className="p-l">closely with development teams to deliver</div>
              <div className="p-l">reliable, scalable software at speed.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
      {!isMobile ? <div className={styles.secondEmpty} /> : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2025</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[1] = el;
        }}
        className={styles.second}
      >
        <Badge name="company2" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>Fullstack DevOps</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">During my time at Mageguide, I contributed</div>
            <div className="p-l">to the full lifecycle of web applications,</div>
            <div className="p-l">from concept to deployment. I developed</div>
            <div className="p-l">responsive frontends and robust backend</div>
            <div className="p-l">services while integrating DevOps workflows</div>
            <div className="p-l">that enabled continuous integration and</div>
            <div className="p-l">containerized deployments. I worked extensively</div>
            <div className="p-l">with Docker and orchestration tools to</div>
            <div className="p-l">streamline environment management, and</div>
            <div className="p-l">implemented monitoring solutions to ensure</div>
            <div className="p-l">application reliability and performance at scale.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div
            ref={(el) => {
              textRefs.current[1] = el;
            }}
            className={styles.secondText}
          >
            <AppearTitle>
              <h6 className="h6">2025</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>Fullstack DevOps</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">During my time at Mageguide, I contributed</div>
              <div className="p-l">to the full lifecycle of web applications,</div>
              <div className="p-l">from concept to deployment. I developed</div>
              <div className="p-l">responsive frontends and robust backend</div>
              <div className="p-l">services while integrating DevOps workflows</div>
              <div className="p-l">that enabled continuous integration and</div>
              <div className="p-l">containerized deployments. I worked extensively</div>
              <div className="p-l">with Docker and orchestration tools to</div>
              <div className="p-l">streamline environment management, and</div>
              <div className="p-l">implemented monitoring solutions to ensure</div>
              <div className="p-l">application reliability and performance at scale.</div>
            </AppearTitle>
          </div>
          <div className={styles.fourthEmpty} />
        </>
      ) : null}
      {isMobile ? <div className={styles.mobileEmpty} /> : null}
      {isMobile ? (
        <div className={styles.mobileCount}>
          <AppearTitle>2025</AppearTitle>
        </div>
      ) : null}
      <div
        ref={(el) => {
          badgeRefs.current[2] = el;
        }}
        className={styles.third}
      >
        <Badge name="company3" />
      </div>
      {isMobile ? <div className={styles.mobileEmptySecond} /> : null}
      {isMobile ? (
        <div className={styles.textMobile}>
          <AppearTitle>
            <h4 className={clsx('h4', 'bold')}>AI/ML DevOps</h4>
          </AppearTitle>
          <AppearTitle>
            <div className="p-l">At Oxinus, I built and maintained the</div>
            <div className="p-l">infrastructure powering machine learning</div>
            <div className="p-l">pipelines from data ingestion to model</div>
            <div className="p-l">deployment. I automated training workflows,</div>
            <div className="p-l">set up version-controlled experiment</div>
            <div className="p-l">tracking, and orchestrated cloud resources</div>
            <div className="p-l">for scalable model serving. My focus was on</div>
            <div className="p-l">bridging the gap between data science and</div>
            <div className="p-l">operations, ensuring models transitioned</div>
            <div className="p-l">smoothly from research to production with</div>
            <div className="p-l">robust monitoring and automated retraining.</div>
          </AppearTitle>
        </div>
      ) : null}
      {!isMobile ? (
        <>
          <div className={styles.fifthEmpty} />
          <div
            ref={(el) => {
              textRefs.current[2] = el;
            }}
            className={styles.thirdText}
          >
            <AppearTitle>
              <h6 className="h6">2025</h6>
            </AppearTitle>
            <AppearTitle>
              <h4 className={clsx('h4', 'bold', styles.title)}>AI/ML DevOps</h4>
            </AppearTitle>
            <AppearTitle>
              <div className="p-l">At Oxinus, I built and maintained the</div>
              <div className="p-l">infrastructure powering machine learning</div>
              <div className="p-l">pipelines from data ingestion to model</div>
              <div className="p-l">deployment. I automated training workflows,</div>
              <div className="p-l">set up version-controlled experiment</div>
              <div className="p-l">tracking, and orchestrated cloud resources</div>
              <div className="p-l">for scalable model serving. My focus was on</div>
              <div className="p-l">bridging the gap between data science and</div>
              <div className="p-l">operations, ensuring models transitioned</div>
              <div className="p-l">smoothly from research to production with</div>
              <div className="p-l">robust monitoring and automated retraining.</div>
            </AppearTitle>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Clients;
