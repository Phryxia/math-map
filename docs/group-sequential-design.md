# 군축차 설계

# 개요

**군축차 설계(group sequential design)** 는 표본이 차례로 들어오는 검정에서 정해진 몇 시점에 중간분석을 하고, 미리 정한 경계를 넘으면 멈추는 검정 설계다. 환자 $100$ 명을 $20$ 명마다 들여다보며 $p\lt 0.05$ 가 되면 멈추면, 다섯 번의 분석 가운데 한 번이라도 잘못 기각할 확률이 $0.05$ 보다 커진다. 군축차 설계는 분석 시점마다 쓰는 유의수준을 나누어 정해, 전체 1 종 오류율을 목표값 $\alpha$ 로 유지한다.

# 직관

고정 표본 검정을 환자 $100$ 명으로 설계하고, $20$ 명마다 중간에 들여다보며 $p\lt 0.05$ 가 되면 멈춘다고 한다. 각 분석에서 귀무가설이 맞을 때 기각할 확률이 $0.05$ 이므로, 다섯 번 들여다보면 한 번이라도 기각할 확률은 $0.05$ 보다 크다.

다섯 분석의 검정통계량은 누적 표본에서 계산되므로 독립이 아니다. 정규 근사 아래에서 시점 $k$ 의 통계량은 [Brown 운동](brownian-motion.md)을 시각 $t_k$ 에서 본 값과 같은 분포를 갖고, 그 상관이 $\sqrt{t_j/t_k}$ 다. 이 상관을 넣고 계산하면 등간격 다섯 분석에서 실제 1 종 오류율이 약 $0.14$ 다.

오류율을 $0.05$ 로 낮추려면 각 분석의 문턱을 올려야 한다. 다섯 분석에 같은 문턱을 쓰면 $p\lt 0.0158$ 꼴이 되고, 앞쪽 분석에 더 높은 문턱을 두면 마지막 분석의 문턱이 고정 표본 검정에 가까워진다. 어느 쪽을 고를지가 설계의 선택이다.

앞의 두 방식은 분석 횟수와 시점을 미리 정해야 한다. 실제 시험에서는 등록 속도가 달라 시점이 바뀐다. 그래서 문턱을 직접 정하지 않고 "시각 $t$ 까지 쓸 오류율의 누적량" 을 함수로 정해 두고, 분석을 실제로 할 때 그 함수에서 문턱을 계산한다. 표본마다 판정하는 [순차확률비 검정](sequential-probability-ratio-test.md)과 달리 분석 시점은 유한 개다.

# 정의

## 군축차 검정

**군축차 검정(group sequential test)** 은 다음 절차다. 누적 표본 크기 $n_1\lt n_2\lt\dots\lt n_K$ 의 각 시점에서 검정통계량 $Z_k$ 를 계산하고 경계 $c_1,\dots,c_K$ 를 정한다. $\lvert Z_k\rvert\ge c_k$ 인 첫 $k$ 에서 귀무가설을 기각하고 멈추며, $K$ 번째까지 넘지 않으면 기각하지 않는다. 경계는 전체 1 종 오류율이 목표값과 같도록 다음 등식에 맞추어 잡는다.

$$
P_0\lbrace \exists k:\thinspace\lvert Z_k\rvert\ge c_k\rbrace=\alpha
$$

$t_k=n_k/n_K$ 를 **정보 비율(information fraction)** 이라 한다. 귀무가설 아래에서 $Z_k$ 들의 결합분포는 $j\le k$ 에 대해 $\mathrm{Cov}(Z_j,Z_k)=\sqrt{t_j/t_k}$ 인 다변량 [정규분포](normal-distribution.md)로 근사된다.

직관 절의 시험은 $K=5$, $n_k=20k$ 인 경우다. 정보 비율은 $t_k=0.2k$ 이고, 첫 분석과 마지막 분석의 통계량은 상관이 $\sqrt{0.2}\approx 0.447$ 이다.

## 알파 소비 함수

$\alpha^\ast:\lbrack 0,1\rbrack\to\lbrack 0,\alpha\rbrack$ 가 증가하고 $\alpha^\ast(0)=0$, $\alpha^\ast(1)=\alpha$ 이면 **알파 소비 함수(alpha spending function)** 라 한다. 시점 $t_k$ 의 경계 $c_k$ 는 다음 등식을 만족하도록 차례로 정한다.

$$
P_0\lbrace \exists j\le k:\thinspace\lvert Z_j\rvert\ge c_j\rbrace=\alpha^\ast(t_k)
$$

$c_1,\dots,c_{k-1}$ 이 정해진 뒤 $c_k$ 를 푸는 재귀이므로, 분석 횟수와 시점을 미리 정하지 않아도 된다[^3].

$\alpha=0.05$ 에서 $\alpha^\ast(t)=\alpha t$ 를 쓰면 첫 분석 $t_1=0.2$ 에서 쓸 오류율이 $0.01$ 이므로 $P_0(\lvert Z_1\rvert\ge c_1)=0.01$ 에서 $c_1=2.576$ 이다. 둘째 경계 $c_2$ 는 첫 분석에서 멈추지 않은 경로까지 합한 누적 기각확률이 $0.02$ 가 되도록 정한다.

## 두 경계족

- Pocock 경계(Pocock boundary)는 모든 $k$ 에서 $c_k$ 가 같은 경계다[^1]. $\alpha=0.05$, $K=5$ 에서 $c_k=2.413$ 이고, 이 값은 분석마다 $p\lt 0.0158$ 을 요구하는 것과 같다.
- O'Brien–Fleming 경계(O'Brien–Fleming boundary)는 $c_k=c/\sqrt{t_k}$ 꼴의 경계다[^2]. $\alpha=0.05$, $K=5$ 에서 $c=2.040$ 이고 경계는 차례로 $4.562$, $3.226$, $2.634$, $2.281$, $2.040$ 이다. 마지막 문턱이 고정 표본 검정의 $1.96$ 에 가깝다.

# 성질

## 1 종 오류율의 통제

알파 소비 함수로 정한 경계에서 전체 1 종 오류율은 $\alpha$ 다. 정의의 재귀는 각 단계의 누적 기각확률을 $\alpha^\ast(t_k)$ 로 맞추고, 마지막 단계에서 $t_K=1$ 이므로 누적 기각확률이 $\alpha^\ast(1)=\alpha$ 다.

## 검정력과 표본 크기

같은 검정력을 얻는 데 필요한 최대 표본 크기는 고정 표본 설계보다 크다. $K=5$ 의 O'Brien–Fleming 경계에서 그 증가가 약 2% 이고 Pocock 경계에서 약 20% 다. 반면 기대 표본 크기는 대립가설이 참일 때 더 작다.

두 경계의 차이는 조기 종료 확률과 최대 표본 크기의 교환이다. Pocock 경계는 앞쪽에서 멈출 확률이 높고 그 대가로 최대 표본 크기가 크다.

## Brown 운동 근사

귀무가설 아래에서 $W(t_k)=Z_k\sqrt{t_k}$ 로 놓으면 $j\le k$ 에 대해 $\mathrm{Cov}(W(t_j),W(t_k))=t_j$ 이므로, $W$ 는 Brown 운동을 시각 $t_1,\dots,t_K$ 에서 본 것과 같은 [공분산](covariance.md) 구조를 갖는다. 경계 넘기 확률의 계산이 Brown 운동의 경계 통과 확률 계산이 되고, 수치적으로는 시점마다 정규밀도를 재귀로 적분한다.

## 추정의 편향

멈춘 시점에서 계산한 표본평균은 참값을 과대추정한다. 조기 종료가 통계량이 큰 경로에서 일어나므로, 멈춤 규칙이 표본평균의 분포를 자른다. 편향을 보정한 추정량과 순서를 정해 만든 [신뢰구간](confidence-intervals.md)을 따로 쓴다.

# 활용

- 임상시험의 중간분석. 효과가 분명하면 조기에 끝내 환자를 덜 노출시킨다.
- 무용성 종료(futility stopping). 효과가 없다는 쪽의 경계를 따로 두고, 2 종 오류율을 배분하는 베타 소비 함수(beta spending function)로 그 경계를 정한다. 두 경계 사이에 통계량이 머무는 동안만 시험이 이어진다.
- 온라인 실험. 지표를 계속 들여다보는 A/B 시험에서 [가설검정](hypothesis-testing.md)의 유의수준이 $\alpha$ 를 넘지 않게 한다. 분석 시점을 유한 개로 정하면 군축차 설계를 쓰고, 시점을 정하지 않으면 [신뢰열](confidence-sequences.md)을 쓴다.

[^1]: S. J. Pocock, "Group sequential methods in the design and analysis of clinical trials", *Biometrika* **64** (1977), 191–199.

[^2]: P. C. O'Brien and T. R. Fleming, "A multiple testing procedure for clinical trials", *Biometrics* **35** (1979), 549–556.

[^3]: K. K. G. Lan and D. L. DeMets, "Discrete sequential boundaries for clinical trials", *Biometrika* **70** (1983), 659–663. 알파 소비 함수로 경계를 정하는 방식을 준다.

# 연관 문서

## 선수지식

- [순차확률비 검정](sequential-probability-ratio-test.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
