# 초과 간격 기법

# 개요

**초과 간격 기법(excessive gap technique, EGT)** 은 두 사람 영합 게임의 균형처럼 매끄럽지 않은 최소최대 문제를, 최댓값을 매끄러운 근사로 바꾼 뒤 가속 경사법으로 풀어 반복 $T$ 번에 오차 $1/T$ 규모를 얻는 방법이다. 큰 포커 게임의 균형은 [선형계획법](linear-programming.md)으로 풀기에는 변수가 너무 많아 반복법을 쓰는데, 상대의 최선 응답에 대한 손실 $\max_y$ 는 꺾인 점이 있어 경사법이 느리다. 초과 간격 기법은 최댓값을 온도 $\mu$ 의 부드러운 최댓값으로 바꾸고, 두 참가자의 근사 사이의 간격 조건을 지키며 $\mu$ 를 줄여 간다.

# 직관

가위바위보에서 참가자 1 이 혼합전략 $x$ 를 쓰면 상대가 얻는 최대 기대 이득 $f(x)=\max_j(A^\top x)\_j$ 를 줄이려 한다. $A$ 는 상대의 이득 행렬이다. 늘 바위를 내는 $x=(1,0,0)$ 에서는 상대가 보를 내어 $f(x)=1$ 이고, 고른 전략 $(1/3,1/3,1/3)$ 에서 $f=0$ 이 최소다.

$f$ 는 상대의 최선 응답이 바뀌는 곳에서 꺾이므로 기울기가 갑자기 바뀌고, 꺾인 함수의 경사법은 오차 $\varepsilon$ 에 $1/\varepsilon^2$ 번 정도의 반복이 든다. 최댓값 대신 다음 부드러운 최댓값을 쓴다.

$$
f_\mu(x)=\mu\log\Bigl(\frac13\sum_je^{(A^\top x)\_j/\mu}\Bigr)
$$

$x=(1,0,0)$, $\mu=0.1$ 이면 $(A^\top x)$ 가 $(0,1,-1)$ 이므로 다음이 나온다.

$$
f_\mu(x)=0.1\log\frac{1+e^{10}+e^{-10}}3\approx 0.890
$$

$f_\mu$ 는 $f$ 보다 작고 그 차이는 $\mu\log 3\approx 0.11$ 이하이며, 기울기가 매끄럽게 바뀐다. 매끄러운 함수에는 [Nesterov 가속법](nesterov-acceleration.md)을 써서 반복 수를 $1/\varepsilon$ 규모로 줄인다.

# 정의

## 매끄러운 근사

$X$, $Y$ 는 콤팩트 볼록집합이고, 문제는 $\min_{x\in X}\max_{y\in Y}x^\top Ay$ 다. $d_Y$ 는 $Y$ 위에서 $0$ 이상이고 상수 $\sigma_Y$ 로 강볼록(strongly convex)한 함수이며, $D_Y=\max_Yd_Y$ 다. 이런 함수를 **근접 함수(prox function)** 라 한다. 다음을 $f$ 의 매끄러운 근사라 한다.

$$
f_\mu(x)=\max_{y\in Y}\bigl(x^\top Ay-\mu d_Y(y)\bigr)
$$

$f_\mu\le f\le f_\mu+\mu D_Y$ 이고, $\nabla f_\mu$ 는 Lipschitz 상수 $\Vert A\Vert^2/(\mu\sigma_Y)$ 를 갖는다[^1]. 직관 절은 $Y$ 가 확률단체이고 $d_Y(y)=\sum_jy_j\log y_j+\log 3$ 인 경우로, $D_Y=\log 3$ 이다.

상대 쪽도 같은 방식으로 $\phi(y)=\min_{x\in X}x^\top Ay$ 와 근사 $\phi_\mu(y)=\min_{x\in X}\bigl(x^\top Ay+\mu d_X(x)\bigr)$ 를 둔다.

## 초과 간격 조건

$\mu_1,\mu_2\gt 0$ 과 $x\in X$, $y\in Y$ 가 다음을 만족하면 **초과 간격 조건(excessive gap condition)** 을 만족한다고 한다.

$$
f_{\mu_2}(x)\le\phi_{\mu_1}(y)
$$

이 조건 아래에서 쌍대 간격은 $0\le f(x)-\phi(y)\le\mu_1D_X+\mu_2D_Y$ 이다. 초과 간격 기법은 이 조건을 지키며 매 반복에 $\mu_1$ 과 $\mu_2$ 가운데 하나를 줄이고, 그쪽 참가자의 점을 매끄러운 근사의 경사 단계로 옮긴다.

# 성질

## 수렴 속도

Nesterov 의 갱신 규칙을 따르면 $k$ 번 반복한 뒤 다음이 성립한다[^1].

$$
f(x_k)-\phi(y_k)\le\frac{4\Vert A\Vert}{k+1}\sqrt{\frac{D_XD_Y}{\sigma_X\sigma_Y}}
$$

오차 $\varepsilon$ 에 드는 반복은 $1/\varepsilon$ 규모다. 반복마다 드는 계산은 $f_\mu$ 와 $\phi_\mu$ 의 기울기, 곧 두 참가자의 부드러운 최선 응답이다.

## 열 형식 다면체 위의 근접 함수

차례 게임에서는 $X$, $Y$ 가 [열 형식](sequence-form.md)의 실현 계획 다면체다. S. Hoda, A. Gilpin, J. Peña, T. Sandholm 은 정보집합마다 확률단체의 엔트로피를 두고, 그 정보집합에 이르는 열의 실현 확률을 곱해 더한 근접 함수를 만들었다[^2]. 이 함수의 부드러운 최선 응답은 게임 나무를 잎에서 뿌리로 한 번 훑어 정보집합마다 부드러운 최댓값을 계산하면 나온다.

## 반사실적 후회 최소화와의 비교

[반사실적 후회 최소화](counterfactual-regret-minimization.md)는 평균 전략의 오차가 $1/\sqrt T$ 규모이고, 초과 간격 기법은 $1/T$ 규모다. 두 방법 모두 반복마다 게임 나무를 몇 번 훑는다. 상수와 실제 수렴은 게임에 따라 달라, 큰 포커 게임에서는 두 계열이 함께 쓰였다.

# 활용

- 포커의 균형 계산. 열 형식 선형계획으로 풀 수 없을 만큼 큰 추상화 게임에서 근사 균형을 구한다.
- 매끄럽지 않은 볼록 최적화. 최댓값 꼴의 목적함수를 가진 문제, 예를 들어 행렬 게임의 값이나 최대 마진 문제를 같은 방식으로 푼다.
- 안장점 문제의 1차 방법. 쌍선형 안장점 문제를 근접 함수로 매끄럽게 하는 생각은 거울 근접법(mirror-prox) 같은 다른 1차 방법과 같은 $1/T$ 규모를 준다.

[^1]: Y. Nesterov, "Excessive gap technique in nonsmooth convex minimization", *SIAM Journal on Optimization* 16 (2005).

[^2]: S. Hoda, A. Gilpin, J. Peña, T. Sandholm, "Smoothing techniques for computing Nash equilibria of sequential games", *Mathematics of Operations Research* 35 (2010).

# 연관 문서

## 선수지식

- [열 형식](sequence-form.md)
- [Nesterov 가속법](nesterov-acceleration.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #algorithms
