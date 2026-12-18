import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import masks from '@site/docs/projects/rs-cd-thesis/ablation.png';
import styles from './styles.module.css';

const policies = [
  ['무작위 이동', 52],
  ['기본 Q-learning', 90],
  ['기본 + 구슬 방향', 86],
  ['기본 + 두 번째 적 방향', 95],
  ['규칙 기반 봇', 203],
];

function SurvivalChart() {
  return (
    <figure className={styles.chart}>
      <figcaption>이동 정책별 평균 생존 시간</figcaption>
      <ul>
        {policies.map(([policy, seconds]) => (
          <li key={policy}>
            <span>{policy}</span>
            <span className={styles.track} aria-hidden="true">
              <span style={{width: `${(seconds / 300) * 100}%`}} />
            </span>
            <strong>{seconds}초</strong>
          </li>
        ))}
      </ul>
      <small>마법사 4종 평균 · 한 판 최대 300초 · 최종 평가 시드 100개</small>
    </figure>
  );
}

function Predictions() {
  return (
    <figure>
      <img className={styles.masks} src={masks} width="1112" height="514"
        alt="세 장면의 변화 지도. 둘째와 셋째 장면에서 보정 전 흰색으로 표시됐던 오탐이 보정 후 사라졌다." />
      <figcaption className={styles.labels}>
        <span>시점 1</span><span>시점 2</span><span>정답</span>
        <span>미보정</span><span>보정</span><span>줄어든 오탐</span>
      </figcaption>
    </figure>
  );
}

export default function HomepageFeatures() {
  return (
    <>
      <article className={styles.study}>
        <div>
          <div className={styles.field}>01 / 컴퓨터 비전 · 석사 연구</div>
          <Heading as="h2">위성영상에서 실제 변화 가려내기</Heading>
          <p>촬영 조건 때문에 생기는 오탐을 줄이려고 주파수 보정 모듈(AFM)을 설계했습니다. 두 영상을 비교하기 전에 보정하자 여섯 데이터셋의 평균 F1이 <strong>72.7%에서 77.5%로</strong> 올랐습니다.</p>
          <div className={styles.links}>
            <Link to="/docs/projects/rs-cd-thesis/overview">보정 방법과 예측 결과 <span aria-hidden="true">→</span></Link>
            <Link href="https://doi.org/10.1007/s10044-026-01740-w">공저 논문 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <Predictions />
      </article>
      <article className={styles.study}>
        <div>
          <div className={styles.field}>02 / 게임 AI · 강화학습</div>
          <Heading as="h2">두 번째 적을 보면 더 오래 살아남을까?</Heading>
          <p>직접 만든 Unity 게임에서 에이전트에 가장 가까운 적과 두 번째로 가까운 적의 방향을 함께 알려줬습니다. Q-learning의 평균 생존 시간은 <strong>90초에서 95초로</strong> 늘었지만, 마법사 네 명 중 두 명은 더 일찍 쓰러졌습니다.</p>
          <div className={styles.links}>
            <Link to="/docs/projects/survivor-rl-qa/overview">학습 조건과 캐릭터별 결과 <span aria-hidden="true">→</span></Link>
            <Link href="https://github.com/shinkm1104/survivor-rl-qa">게임 코드 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <SurvivalChart />
      </article>
    </>
  );
}
