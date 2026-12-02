# 기회 제약 계획법

# 개요

**기회 제약 계획법(chance-constrained programming)** 은 제약에 확률변수가 들어 있을 때, 제약이 정해 둔 확률 이상으로 지켜지는 결정 가운데 비용이 가장 작은 것을 찾는 최적화다. 빵집이 내일 팔 빵을 오늘 굽는데 수요가 정규분포를 따르면, 모든 수요를 맞추려면 빵을 끝없이 구워야 한다. 기회 제약 계획법은 빵이 모자랄 확률을 $5$ 퍼센트 이하로 묶고, 그 조건을 결정 변수의 확정적인 부등식으로 바꾸어 푼다.

# 직관

빵집이 빵 $x$ 개를 굽고, 내일의 수요 $\xi$ 는 평균 $100$, 표준편차 $20$ 인 [정규분포](normal-distribution.md)를 따른다. 빵을 적게 구울수록 비용이 작다. 제약 $x\ge\xi$ 를 모든 $\xi$ 에 대해 요구하면, 정규분포는 아무리 큰 값도 양의 확률로 내므로 만족하는 $x$ 가 없다.

그래서 모자랄 확률이 $0.05$ 이하이기만을 요구한다.

$$
P(\xi\le x)\ge 0.95
$$

$\xi$ 를 표준화하면 이 조건은 $(x-100)/20\ge 1.645$ 와 같다. 그래서 확률이 든 조건이 $x\ge 132.9$ 라는 보통의 부등식이 되고, 비용이 가장 작은 결정은 $133$ 개다.

가게가 둘이면 조건이 볼록하지 않을 수 있다. 두 가게의 수요 $(\xi_1,\xi_2)$ 가 확률 $1/2$ 씩 $(10,0)$ 이나 $(0,10)$ 이고, 재고 $(x_1,x_2)$ 가 두 가게의 수요를 함께 맞출 확률이 $1/2$ 이상이어야 한다고 하자. $(10,0)$ 과 $(0,10)$ 은 이 조건을 만족하지만, 두 점의 중점 $(5,5)$ 는 어느 경우의 수요도 맞추지 못해 확률이 $0$ 이다.

# 정의

결정 변수 $x\in\mathbb R^n$, 확률변수 $\xi$, 함수 $g:\mathbb R^n\times\mathbb R^s\to\mathbb R^m$ 과 $\varepsilon\in(0,1)$ 에 대해 다음 조건을 **기회 제약(chance constraint)** 이라 한다.

$$
P\bigl(g(x,\xi)\le 0\bigr)\ge 1-\varepsilon
$$

부등식은 성분마다 성립한다는 뜻이다. $m=1$ 이면 개별 기회 제약(individual chance constraint), $m\ge 2$ 이면 결합 기회 제약(joint chance constraint)이라 한다. 직관 절의 빵집은 $g(x,\xi)=\xi-x$, $\varepsilon=0.05$ 인 개별 기회 제약이고, 두 가게는 $g=(\xi_1-x_1,\xi_2-x_2)$, $\varepsilon=1/2$ 인 결합 기회 제약이다.

집합 $\mathcal X$ 와 목적함수 $f$ 에 대해 기회 제약 아래 $x\in\mathcal X$ 에서 $f(x)$ 를 최소로 하는 문제를 **기회 제약 계획(chance-constrained program)** 이라 한다[^1].

# 성질

## 정규분포의 반공간 제약

계수 벡터 $a$ 가 평균 $\bar a$, 공분산 $\Sigma$ 인 다변량 정규분포를 따르고 $\varepsilon\le 1/2$ 이면, 기회 제약 $P(a^{\mathsf T}x\le b)\ge 1-\varepsilon$ 은 다음과 동치다.

$$
\bar a^{\mathsf T}x+\Phi^{-1}(1-\varepsilon)\sqrt{x^{\mathsf T}\Sigma x}\le b
$$

$\Phi$ 는 표준정규분포의 분포함수다. 이 부등식은 이차 원뿔 제약(second-order cone constraint)이므로 $x$ 에 대해 볼록하다.

증명의 요지. $a^{\mathsf T}x$ 는 평균 $\bar a^{\mathsf T}x$, 분산 $x^{\mathsf T}\Sigma x$ 인 정규분포를 따르므로 표준화하면 위 식이 나온다. $\varepsilon\le 1/2$ 이면 $\Phi^{-1}(1-\varepsilon)\ge 0$ 이고, $\sqrt{x^{\mathsf T}\Sigma x}$ 는 노름이라 볼록하다. $\varepsilon\gt 1/2$ 이면 계수가 음수라 볼록성이 깨진다.

## 로그 오목 분포와 볼록성

$\xi$ 가 로그 오목(log-concave)인 밀도, 곧 로그가 오목함수인 밀도를 가지면 다음 집합은 볼록하다[^2].

$$
\lbrace x:P(Tx\ge\xi)\ge 1-\varepsilon\rbrace
$$

증명의 요지. [Prékopa–Leindler 부등식](prekopa-leindler-inequality.md)으로 로그 오목 밀도의 분포함수 $F(z)=P(\xi\le z)$ 가 로그 오목이다. $x\mapsto\log F(Tx)$ 는 오목함수와 선형사상의 합성이라 오목하고, 오목함수의 상위 집합 $\lbrace\log F(Tx)\ge\log(1-\varepsilon)\rbrace$ 은 볼록하다.

정규분포, 균등분포, 지수분포의 밀도는 로그 오목이다. 직관 절의 두 가게는 수요가 두 점에만 있어 밀도가 없고, 집합이 볼록하지 않다.

## 볼록 근사

$g$ 가 $x$ 에 대해 볼록인 개별 기회 제약에서, 다음을 만족하는 실수 $t$ 가 있으면 기회 제약이 성립한다[^3].

$$
t+\frac{1}{\varepsilon}E\bigl\lbrack(g(x,\xi)-t)\_+\bigr\rbrack\le 0
$$

좌변은 $(x,t)$ 에 대해 볼록하므로, 이 조건으로 바꾼 문제는 볼록 최적화 문제다. 좌변의 $t$ 에 대한 하한은 $g(x,\xi)$ 의 상위 $\varepsilon$ 꼬리의 평균인 조건부 위험가치(conditional value-at-risk)다.

증명의 요지. 좌변의 둘째 항이 $0$ 이상이므로 $t\le 0$ 이다. $t=0$ 이면 $E\lbrack g\_+\rbrack=0$ 이라 $P(g\gt 0)=0$ 이다. $t\lt 0$ 이면 $g\gt 0$ 인 사건에서 $(g-t)\_+/(-t)\ge 1$ 이므로 $P(g\gt 0)\le E\lbrack(g-t)\_+\rbrack/(-t)\le\varepsilon$ 이다.

## 결합 제약의 분해

결합 기회 제약은 위반 확률을 성분마다 $\varepsilon_j$ 로 나누어 $\sum_j\varepsilon_j\le\varepsilon$ 이 되게 하면 개별 기회 제약 $m$ 개로 바꿀 수 있다. 합사건의 확률은 확률의 합 이하이기 때문이다. 바꾼 제약이 원래 제약보다 강하므로 이 근사는 보수적이다.

# 활용

- [시나리오 방법](scenario-approach.md). 분포를 모르고 표본만 있을 때, 표본마다의 제약을 모두 지키는 해가 기회 제약을 높은 확률로 만족한다.
- [확률적 모형 예측 제어](stochastic-mpc.md). 시각마다 상태 제약을 기회 제약으로 두고, 정규 외란에서 반공간 제약의 확정적 형태로 바꾸어 푼다.
- 저수지와 전력망 운영. 유입량과 수요가 불확실할 때 수위나 공급 부족의 확률을 묶는다.
- 포트폴리오 선택. 손실이 정해 둔 수준을 넘을 확률을 묶는 제약은 위험가치(value-at-risk) 제약이고, 볼록 근사 절의 조건으로 바꾸어 푼다.

[^1]: A. Charnes, W. W. Cooper, "Chance-constrained programming", *Management Science* 6 (1959), 73–79.
[^2]: A. Prékopa, *Stochastic Programming*, Kluwer (1995).
[^3]: A. Nemirovski, A. Shapiro, "Convex approximations of chance constrained programs", *SIAM Journal on Optimization* 17 (2006), 969–996.

# 연관 문서

## 선수지식

- [선형계획법](linear-programming.md)
- [정규분포](normal-distribution.md)

## 더 알아보기

- [확률적 모형 예측 제어](stochastic-mpc.md)

#optimization #probability #statistics
