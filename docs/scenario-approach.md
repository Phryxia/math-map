# 시나리오 방법

# 개요

**시나리오 방법(scenario approach)** 은 불확실한 값의 분포를 모를 때, 그 값의 표본 여러 개를 모두 만족하는 해를 구하고 그 해가 새 값을 어길 확률을 표본 수만으로 보장하는 방법이다. 하루 수요를 모르는 창고가 재고를 정해, 수요가 재고를 넘는 날이 5% 이하이기를 바란다. 지난 59 일의 수요 가운데 가장 큰 값을 재고로 정하면, 수요의 분포가 무엇이든 이 재고가 5% 넘게 모자랄 확률은 5% 미만이다.

# 직관

하루 수요 $\delta$ 는 날마다 독립으로 같은 분포를 따르고, 분포는 연속이지만 모른다. 재고 $x$ 가 모자랄 확률 $\Pr(\delta\gt x)$ 가 $0.05$ 이하이기를 바란다. 분포를 모르므로 이 확률을 계산할 수 없다.

지난 $N$ 일의 수요 $\delta_1,\dots,\delta_N$ 을 모으고 모두를 감당하는 가장 작은 재고 $x_N=\max_i\delta_i$ 를 고른다. 모자랄 확률이 정확히 $0.05$ 가 되는 수요를 $q$ 라 하면 $\Pr(\delta\le q)=0.95$ 다. 정한 재고가 5% 넘게 모자라는 것은 $x_N\lt q$ 일 때이고, 이것은 표본 $N$ 개가 모두 $q$ 보다 작을 때다. 그 확률은 다음과 같다.

$$
\Pr(x_N\lt q)=0.95^N
$$

$N=59$ 이면 $0.95^{59}=0.0485$ 이고 $N=58$ 이면 $0.0510$ 이다. 그래서 59 일의 기록이면, 이렇게 정한 재고가 5% 넘게 모자랄 확률이 5% 미만이다. 계산에 분포가 쓰이지 않았다.

# 정의

## 시나리오 문제

결정 변수 $x\in\mathbb R^d$ 와 불확실한 값 $\delta$ 에 대해, $x$ 에 대한 [볼록](convexity.md) 함수 $f(x,\delta)$ 로 제약 $f(x,\delta)\le 0$ 을 둔다. 볼록집합 $\mathcal X$ 와 벡터 $c$ 에 대해, 다음 문제를 **기회 제약 문제(chance-constrained problem)** 라 한다.

$$
\min\_{x\in\mathcal X}\ c^{\mathsf T}x\qquad\text{조건}\quad\Pr\bigl(f(x,\delta)\le 0\bigr)\ge 1-\varepsilon
$$

이 문제는 [기회 제약 계획법](chance-constrained-programming.md)에서 제약이 하나인 경우다.

$\delta$ 의 독립 표본 $\delta_1,\dots,\delta_N$ 을 **시나리오(scenario)** 라 하고, 다음 문제를 **시나리오 문제(scenario program)** 라 한다.

$$
\min\_{x\in\mathcal X}\ c^{\mathsf T}x\qquad\text{조건}\quad f(x,\delta_i)\le 0,\quad i=1,\dots,N
$$

그 해를 $x_N^\ast$ 로 쓴다. 해 $x$ 의 **위반 확률(violation probability)** 은 $V(x)=\Pr\bigl(f(x,\delta)\gt 0\bigr)$ 이다. $x_N^\ast$ 는 시나리오에 따라 달라지므로 $V(x_N^\ast)$ 는 확률변수다.

직관 절은 $d=1$, $c=1$, $f(x,\delta)=\delta-x$ 인 경우이고 $x_N^\ast=\max_i\delta_i$ 다.

## 지지 제약

시나리오 문제에서 제약 $f(x,\delta_j)\le 0$ 하나를 뺐을 때 해가 바뀌면 그 제약을 **지지 제약(support constraint)** 이라 한다. 직관 절에서는 가장 큰 수요의 제약 하나만 지지 제약이다.

# 성질

## 지지 제약의 개수

시나리오 문제의 해가 존재하고 유일하면 지지 제약은 많아야 $d$ 개다[^1].

증명의 요지. $t^\ast=c^{\mathsf T}x_N^\ast$ 로 두고, 열린 반공간 $H=\lbrace x:c^{\mathsf T}x\lt t^\ast\rbrace$ 와 집합 $C_i=\lbrace x\in\mathcal X:f(x,\delta_i)\le 0\rbrace$ 를 본다. $H$ 와 모든 $C_i$ 의 교집합은 $t^\ast$ 가 최솟값이므로 비어 있다.

[Helly 정리](helly-theorem.md)로 이 볼록집합들 가운데 $d+1$ 개의 교집합이 이미 비어 있다. $C_i$ 들만의 교집합은 $x_N^\ast$ 를 포함하므로 그 $d+1$ 개에는 $H$ 와 $C_i$ 가 $d$ 개 들어 있다. 이 $d$ 개의 제약만 남긴 문제도 최솟값이 $t^\ast$ 이상이므로, 나머지 제약 하나를 빼도 최솟값은 $t^\ast$ 이고 유일성으로 해는 그대로다.

## 위반 확률의 상계

모든 표본에서 시나리오 문제의 해가 존재하고 유일하면 다음이 성립한다[^2].

$$
\Pr\bigl(V(x_N^\ast)\gt\varepsilon\bigr)\le\sum\_{i=0}^{d-1}\binom{N}{i}\varepsilon^i(1-\varepsilon)^{N-i}
$$

우변은 성공 확률 $\varepsilon$ 인 시행 $N$ 번에서 성공이 $d$ 번 미만일 [이항분포](binomial-distribution.md)의 확률이다. 해가 언제나 지지 제약을 정확히 $d$ 개 갖는 문제에서는 등호가 성립하므로 이 상계는 개선되지 않는다. $d=1$ 이면 우변이 $(1-\varepsilon)^N$ 이고 직관 절의 계산과 같다.

이 상계에 $\delta$ 의 분포는 나오지 않는다. 같은 조건에서 위반 확률의 기댓값은 $d/(N+1)$ 이하다.

## 필요한 표본 수

$\varepsilon=0.05$ 이고 우변을 $0.05$ 이하로 하려면 $d=1$ 에서 $N=59$, $d=5$ 에서 $N=181$, $d=10$ 에서 $N=311$ 이면 된다. 우변은 $\varepsilon N$ 이 $d$ 보다 충분히 크면 지수적으로 작아지므로, 필요한 $N$ 은 $d/\varepsilon$ 과 $\log(1/\beta)/\varepsilon$ 에 비례해 늘어난다. 여기서 $\beta$ 는 우변에 허용하는 값이다.

## 제약 버리기

시나리오 $k$ 개를 정해진 규칙으로 버리고 나머지로 풀면 목적값이 작아지는 대신 위반 확률이 커진다. 버린 시나리오를 해가 모두 어기면 상계는 다음으로 바뀐다[^3].

$$
\Pr\bigl(V(x^\ast)\gt\varepsilon\bigr)\le\binom{k+d-1}{k}\sum\_{i=0}^{k+d-1}\binom{N}{i}\varepsilon^i(1-\varepsilon)^{N-i}
$$

# 활용

- [확률적 모형 예측 제어](stochastic-mpc.md). 외란의 분포를 모를 때 외란 궤적의 표본을 시나리오로 두고 시각마다 시나리오 문제를 푼다. 결정 변수의 수 $d$ 가 예측 입력의 수이므로 필요한 표본 수가 정해진다.
- 강건 제어 설계. 모형 매개변수의 표본마다 선형 행렬 부등식(linear matrix inequality)을 두고 [반정부호 계획법](semidefinite-programming.md)으로 공통 해를 구하면, 매개변수 집합 전체에 대한 강건 문제 대신 표본 수만큼의 부등식으로 확률적 보장을 얻는다.
- 포트폴리오와 재고 문제. 손실이나 수요의 과거 기록을 시나리오로 두고 손실 한도나 재고 수준을 정한다.

[^1]: G. C. Calafiore, M. C. Campi, "The scenario approach to robust control design", *IEEE Transactions on Automatic Control* 51 (2006), 742–753.
[^2]: M. C. Campi, S. Garatti, "The exact feasibility of randomized solutions of uncertain convex programs", *SIAM Journal on Optimization* 19 (2008), 1211–1230.
[^3]: M. C. Campi, S. Garatti, "A sampling-and-discarding approach to chance-constrained optimization: feasibility and optimality", *Journal of Optimization Theory and Applications* 148 (2011), 257–280.

# 연관 문서

## 선수지식

- [Helly 정리](helly-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability #combinatorics
