import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '코딩테스트',
    link: '/docs/coding-test',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        알고리즘 문제 풀이를 유형별로 정리합니다. DP, BFS/DFS, 그래프,
        그리디, 이분탐색과 풀이 중 반복한 실수를 기록합니다.
      </>
    ),
  },
  {
    title: '학습노트',
    link: '/docs/learning-notes',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Python, Node.js, PyTorch, Computer Vision, Git/Linux, Docker 등
        개발과 연구에 필요한 내용을 정리합니다.
      </>
    ),
  },
  {
    title: '프로젝트',
    link: '/docs/projects',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        진행한 프로젝트의 문제 상황, 맡은 역할, 구현 과정, 결과와 배운 점을
        정리합니다.
      </>
    ),
  },
];

function Feature({Svg, title, description, link}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>

      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
        <p>
          <Link to={link}>바로가기 →</Link>
        </p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
