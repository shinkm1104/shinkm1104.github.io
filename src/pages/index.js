import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="연구 포트폴리오"
      description="신경민의 위성영상 변화탐지 연구와 생존 게임 강화학습 실험을 소개합니다.">
      <main className={styles.home}>
        <header className={styles.intro}>
          <Heading as="h1">신경민 <span>AI Researcher</span></Heading>
          <p>위성영상에서 어떤 차이를 걸러낼지, 게임 속 에이전트에 어떤 정보를 줄지 실험합니다.</p>
        </header>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
