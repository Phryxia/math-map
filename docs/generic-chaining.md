# 일반 사슬

# 개요

**일반 사슬(generic chaining)** 은 정규분포를 따르는 값들의 모임에서 가장 큰 값의 평균을, 값들 사이의 거리만으로 상수배 안에서 계산하는 방법이다. 서로 독립인 표준정규 값 $N$ 개의 최댓값은 평균이 $\sqrt{2\log N}$ 근처이지만, 값들이 서로 닮을수록 최댓값은 작아진다. 거리가 주어진 점 집합마다 그 최댓값이 얼마인지가 물음이다.

일반 사슬은 점 집합을 점점 촘촘해지는 유한 집합들로 근사하고, 점마다 근사 오차를 더한 양 $\gamma_2$ 로 최댓값의 평균을 위아래에서 같은 차수로 누른다.

# 직관

$\ell^2$ 의 표준 기저 $e_n$ 에 대해 $n\ge 3$ 에서 점 $t_n=e_n/\sqrt{\log n}$ 을 둔다. 독립 표준정규 $g_n$ 으로 각 점의 값을 다음처럼 만든다.

$$
X(t_n)=\frac{g_n}{\sqrt{\log n}}
$$

$n$ 이 클수록 값의 표준편차가 작아진다. 표준정규의 꼬리 한계에 $\sqrt{\log n}$ 을 곱한 문턱을 넣으면 다음이 나온다.

$$
\begin{aligned}
\mathbb P\bigl(X(t_n)\gt u\bigr)
&=\mathbb P\bigl(g_n\gt u\sqrt{\log n}\bigr)\cr
&\le e^{-u^2\log n/2}=n^{-u^2/2}
\end{aligned}
$$

$u\gt 2$ 이면 지수가 $-2$ 보다 작아 이 값을 $n$ 에 대해 더한 합이 유한하고, $u$ 가 커질수록 그 합이 빠르게 $0$ 으로 간다. 그래서 최댓값이 $u$ 를 넘을 확률이 큰 $u$ 에서 빠르게 줄고, $\mathbb E\sup_nX(t_n)$ 은 유한하다.

[경험 과정](empirical-process.md)의 Dudley 적분은 이 값을 누르지 못한다. 길이가 $\varepsilon$ 보다 긴 $t_n$ 은 $\sqrt{\log n}\lt 1/\varepsilon$, 곧 $n\lt e^{1/\varepsilon^2}$ 인 것들이고 서로 거리가 $\varepsilon$ 보다 크다. 반지름 $\varepsilon/2$ 인 공 하나는 그런 점을 하나만 덮으므로 대략 $e^{1/\varepsilon^2}$ 개가 든다. 그러면 $\sqrt{\log N(\varepsilon)}$ 이 $1/\varepsilon$ 꼴이어서 $0$ 근처에서 적분하는 Dudley 적분이 발산한다.

Dudley 적분은 모든 점을 같은 눈의 그물로 근사한다. 그런데 $t_n$ 은 $n$ 이 클수록 원점에 가깝다. 원점 하나만으로 $t_n$ 을 오차 $1/\sqrt{\log n}$ 안에서 근사할 수 있으므로, 점마다 근사를 멈추는 단계를 다르게 잡으면 낭비가 사라진다. 일반 사슬은 단계 $k$ 의 근사 집합 크기를 $2^{2^k}$ 로 정해 두고 점마다 오차를 따로 더한다.

크기를 $2^{2^k}$ 로 잡는 까닭은 다음과 같다. 점 $M$ 개 가운데 최댓값을 다루면 $\sqrt{\log M}$ 이 붙는데, $M=2^{2^k}$ 이면 이 값이 $2^{k/2}$ 의 상수배가 되어 단계마다 등비로 커진다.

# 정의

## 허용 열과 감마 2 범함수

$(T,d)$ 는 거리공간이다. $k\ge 0$ 마다 부분집합 $T_k$ 를 하나씩 고른 열이 $\vert T_0\vert=1$ 이고 $k\ge 1$ 에서 $\vert T_k\vert\le 2^{2^k}$ 이면 **허용 열(admissible sequence)** 이라 한다. 다음 값을 $T$ 의 **$\gamma_2$ 범함수($\gamma_2$ functional)** 라 한다.

$$
\gamma_2(T,d)=\inf_{(T_k)}\thinspace\sup_{t\in T}\thinspace\sum_{k\ge 0}2^{k/2}d(t,T_k)
$$

합의 각 항은 단계 $k$ 에서 점 $t$ 를 $T_k$ 로 근사한 오차에 $\sqrt{\log\vert T_k\vert}$ 크기의 가중치를 곱한 것이다. 점마다 그 합을 구하고, 가장 나쁜 점의 값을 허용 열 전체에서 가장 작게 만든 것이 $\gamma_2$ 다.

직관 절의 점들에서 $T_0$ 은 원점 하나로, $k\ge 1$ 의 $T_k$ 는 원점과 $n\le 2^{2^{k-1}}$ 인 $t_n$ 들로 잡는다. $T_k$ 의 크기는 $1+2^{2^{k-1}}\le 2^{2^k}$ 라 허용 열이다. 점 $t_n$ 이 $T_k$ 에 들면 오차가 $0$ 이고, 들지 않으면 가장 가까운 점이 원점이라 오차가 $1/\sqrt{\log n}$ 이다. 그래서 $t_n$ 의 합은 $2^{2^{k-1}}\lt n$ 인 $k$ 의 항만 남는다.

$$
\sum_{k\ge 0}2^{k/2}d(t_n,T_k)=\sum_{k\thinspace:\thinspace 2^{2^{k-1}}\lt n}\frac{2^{k/2}}{\sqrt{\log n}}
$$

남는 $k$ 는 $2^{k-1}\lt\log_2n$ 인 것들이라, 가장 큰 $k$ 에서 $2^{k/2}$ 가 $\sqrt{\log n}$ 의 상수배다. 항들이 비 $\sqrt 2$ 인 등비로 커지므로 합은 마지막 항의 상수배이고, $n$ 과 무관한 상수로 막힌다. 그래서 $\gamma_2$ 가 유한하다.

## Gauss 과정의 거리

평균이 $0$ 인 [Gauss 과정](gaussian-processes.md)이 각 $t\in T$ 마다 값 $X(t)$ 를 가질 때, 두 점 사이에 다음 거리를 준다.

$$
d(s,t)=\sqrt{\mathbb E\bigl(X(s)-X(t)\bigr)^2}
$$

직관 절에서는 이 거리가 $\ell^2$ 의 거리 $\Vert t_m-t_n\Vert$ 와 같다. 두 값의 차의 분산이 $1/\log m+1/\log n$ 이기 때문이다.

# 성질

## 다수 측도 정리

정리(Fernique, Talagrand)[^1][^2]. 절대상수 $c,C\gt 0$ 이 있어 평균이 $0$ 인 모든 Gauss 과정에서 다음이 성립한다.

$$
c\thinspace\gamma_2(T,d)\le\mathbb E\sup_{t\in T}X(t)\le C\thinspace\gamma_2(T,d)
$$

곧 최댓값의 평균은 거리 구조 $\gamma_2$ 만으로 상수배 안에서 정해진다. 위쪽은 Fernique, 아래쪽은 Talagrand 가 증명했다. 원래 진술은 $T$ 위의 확률측도로 적은 다수 측도(majorizing measure)의 꼴이고, 허용 열의 꼴은 Talagrand 가 나중에 정리했다[^3].

## 위쪽 한계의 증명

$T_k$ 에서 $t$ 에 가장 가까운 점을 $\pi_k(t)$ 라 한다. $t$ 에서 출발해 근사점을 거꾸로 따라가는 사슬을 생각하면, $X(t)$ 와 시작점의 값의 차가 단계별 증분의 합으로 쪼개진다.

$$
\begin{aligned}
X(t)-X\bigl(\pi_0(t)\bigr)
&=\sum_{k\ge 1}\Delta_k(t)\cr
\Delta_k(t)&=X\bigl(\pi_k(t)\bigr)-X\bigl(\pi_{k-1}(t)\bigr)
\end{aligned}
$$

$\pi_0(t)$ 는 $T_0$ 의 유일한 점이라 모든 $t$ 에서 같고, 그 값의 평균은 $0$ 이다. 단계 $k$ 의 증분은 두 끝점이 $T_k$ 와 $T_{k-1}$ 에서 오므로, 서로 다른 것은 많아야 다음 개수다.

$$
\vert T_k\vert\thinspace\vert T_{k-1}\vert\le 2^{2^k}\cdot 2^{2^{k-1}}\le 2^{2^{k+1}}
$$

각 증분은 표준편차가 $d_k(t)=d\bigl(\pi_k(t),\pi_{k-1}(t)\bigr)$ 인 정규분포이므로, 표준편차의 $u2^{k/2}$ 배를 넘을 확률은 다음 이하다.

$$
\mathbb P\Bigl(\vert\Delta_k(t)\vert\gt u2^{k/2}d_k(t)\Bigr)\le 2e^{-u^22^k/2}
$$

이 확률에 증분의 개수를 곱하고 $k$ 에 대해 더하면, 어느 단계의 어느 증분이라도 문턱을 넘을 확률이 나온다. 개수의 로그는 $2^{k+1}\log 2$ 이고 지수는 $u^22^k/2$ 라, $u$ 가 충분히 크면 지수가 이기고 합이 $e^{-u^2/4}$ 의 상수배 이하다. 이 드문 사건 밖에서는 모든 $t$ 에서 다음이 성립한다.

$$
\begin{aligned}
X(t)-X\bigl(\pi_0(t)\bigr)
&\le u\sum_{k\ge 1}2^{k/2}d_k(t)\cr
&\le u\sum_{k\ge 1}2^{k/2}d(t,T_k)\cr
&\quad+u\sum_{k\ge 1}2^{k/2}d(t,T_{k-1})
\end{aligned}
$$

둘째 부등식은 삼각부등식으로 $d_k(t)$ 를 $t$ 를 거쳐 두 근사 오차의 합으로 누른 것이다. 마지막 합은 첨자를 하나 당기면 $\sqrt 2\sum_k2^{k/2}d(t,T_k)$ 이므로, 오른쪽 전체가 $\gamma_2$ 를 만드는 합의 상수배 이하다. 사건 밖일 확률이 $u$ 에 대해 빠르게 줄므로 평균도 $\gamma_2$ 의 상수배 이하다.

## Dudley 적분과 Sudakov 하한과의 비교

$\varepsilon$ 그물은 $T$ 의 모든 점이 거리 $\varepsilon$ 안에 하나를 갖는 유한 집합이다. $N(T,d,\varepsilon)\le 2^{2^k}$ 가 되는 가장 작은 $\varepsilon$ 을 $\varepsilon_k$ 라 하고, $T_k$ 를 크기가 그 이하인 $\varepsilon_k$ 그물로 잡는다. 그러면 모든 점의 단계 $k$ 오차가 $\varepsilon_k$ 이하라, 점마다 오차를 따로 보지 않고도 다음이 나온다.

$$
\gamma_2(T,d)\le C\int_0^\infty\sqrt{\log N(T,d,\varepsilon)}\thinspace d\varepsilon
$$

반대쪽으로 [Slepian 보조정리](slepian-lemma.md) 문서의 Sudakov 하한 $\varepsilon\sqrt{\log N(T,d,\varepsilon)}$ 은 모든 $\varepsilon$ 에서 $\gamma_2$ 의 상수배 이하다. 직관 절의 점들은 Sudakov 하한과 $\gamma_2$ 가 유한하고 Dudley 적분이 무한한 예다. 그래서 $\gamma_2$ 는 두 한계 사이를 정확히 메운다.

# 활용

- 경험 과정과 무작위 행렬. 함수족 위의 경험 과정, 희소 벡터에서 무작위 행렬이 길이를 거의 보존하는 제한 등거리 성질(restricted isometry property)의 증명에서 기대 상한을 $\gamma_2$ 로 계산한다[^3].
- Bernoulli 과정. 정규분포 대신 무작위 부호 $\varepsilon_i$ 로 만든 $\sum_i t_i\varepsilon_i$ 의 상한은 $\gamma_2$ 와 $\ell^1$ 노름 두 몫으로 나뉜다는 Talagrand 의 추측이 Bednorz 와 Latała 에 의해 증명되었다[^4].
- 그래프의 덮는 시간. 그래프 위의 무작위 걷기가 모든 정점을 방문하는 데 걸리는 시간의 평균은 간선 수와 그 그래프 위 Gauss 자유장의 최댓값의 평균의 제곱의 곱과 상수배 안에서 같다[^5]. 그 최댓값을 $\gamma_2$ 로 계산한다.

[^1]: X. Fernique, "Regularité des trajectoires des fonctions aléatoires gaussiennes", École d'Été de Probabilités de Saint-Flour IV, Lecture Notes in Mathematics 480 (1975), 1–96.
[^2]: M. Talagrand, "Regularity of Gaussian processes", Acta Mathematica 159 (1987), 99–149.
[^3]: M. Talagrand, *Upper and Lower Bounds for Stochastic Processes*, 2nd ed., Springer (2021), 2 장.
[^4]: W. Bednorz, R. Latała, "On the boundedness of Bernoulli processes", Annals of Mathematics 180 (2014), 1167–1203.
[^5]: J. Ding, J. R. Lee, Y. Peres, "Cover times, blanket times, and majorizing measures", Annals of Mathematics 175 (2012), 1409–1471.

# 연관 문서

## 선수지식

- [Slepian 보조정리](slepian-lemma.md)
- [경험 과정](empirical-process.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #analysis
