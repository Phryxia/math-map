# 일반 사슬

# 개요

**일반 사슬(generic chaining)** 은 정규분포를 따르는 값들의 모임에서 가장 큰 값의 평균을, 값들 사이의 거리만으로 상수배 안에서 계산하는 방법이다. 서로 독립인 표준정규 값 $N$ 개의 최댓값은 평균이 $\sqrt{2\log N}$ 근처이지만, 값들이 서로 닮을수록 최댓값은 작아진다. 거리가 주어진 점 집합마다 그 최댓값이 얼마인지가 물음이다.

일반 사슬은 점 집합을 점점 촘촘해지는 유한 집합들로 근사하고, 점마다 근사 오차를 더한 양 $\gamma_2$ 로 최댓값의 평균을 위아래에서 같은 차수로 누른다.

# 직관

$\ell^2$ 의 표준 기저 $e_n$ 에 대해 $t_n=e_n/\sqrt{\log n}$ ($n\ge 3$) 으로 두고, 독립 표준정규 $g_n$ 으로 $X\_{t_n}=g_n/\sqrt{\log n}$ 을 만든다. $u\gt 2$ 이면 $\mathbb P(g_n\gt u\sqrt{\log n})\le n^{-u^2/2}$ 이고 이것을 $n$ 에 대해 더한 값이 유한하므로, $\mathbb E\sup_nX\_{t_n}$ 은 유한하다.

[경험 과정](empirical-process.md)의 Dudley 적분은 이 값을 누르지 못한다. 길이가 $\varepsilon$ 보다 긴 $t_n$ 은 $n\lt e^{1/\varepsilon^2}$ 인 것들이고 서로 거리가 $\varepsilon$ 보다 크므로, 반지름 $\varepsilon/2$ 인 공으로 덮으려면 대략 $e^{1/\varepsilon^2}$ 개가 든다. $\sqrt{\log N(\varepsilon)}$ 이 $1/\varepsilon$ 꼴이어서 적분 $\int_0\varepsilon^{-1}\thinspace d\varepsilon$ 이 발산한다.

Dudley 적분은 모든 점을 같은 눈의 그물로 근사한다. 그런데 $t_n$ 은 $n$ 이 클수록 원점에 가깝다. 원점 하나만으로 $t_n$ 을 오차 $1/\sqrt{\log n}$ 안에서 근사할 수 있으므로, 점마다 근사를 멈추는 단계를 다르게 잡으면 낭비가 사라진다. 일반 사슬은 단계 $k$ 의 근사 집합 크기를 $2^{2^k}$ 로 정해 두고 점마다 오차를 따로 더한다.

# 정의

## 허용 열과 감마 2 범함수

$(T,d)$ 는 거리공간이다. 부분집합의 열 $(T_k)\_{k\ge 0}$ 이 $\vert T_0\vert=1$ 이고 $k\ge 1$ 에서 $\vert T_k\vert\le 2^{2^k}$ 이면 **허용 열(admissible sequence)** 이라 한다. 다음 값을 $T$ 의 **$\gamma_2$ 범함수($\gamma_2$ functional)** 라 한다.

$$
\gamma_2(T,d)=\inf_{(T_k)}\thinspace\sup_{t\in T}\thinspace\sum_{k\ge 0}2^{k/2}d(t,T_k)
$$

하한은 허용 열 전체에 걸친다. 직관 절의 점들에서 $T_k$ 를 원점과 $n\le 2^{2^{k-1}}$ 인 $t_n$ 들로 잡으면, $t_n$ 의 합에서 $0$ 이 아닌 항은 $2^{2^{k-1}}\lt n$ 인 $k$ 뿐이고 각 항은 $2^{k/2}/\sqrt{\log n}$ 이다. 가장 큰 $k$ 에서 $2^{k/2}$ 가 $\sqrt{\log n}$ 의 상수배이고 항들이 등비로 줄어들므로 합이 $n$ 과 무관하게 막히고, $\gamma_2$ 가 유한하다.

## Gauss 과정의 거리

평균이 $0$ 인 [Gauss 과정](gaussian-processes.md) $(X_t)\_{t\in T}$ 에는 $d(s,t)=(\mathbb E(X_s-X_t)^2)^{1/2}$ 로 거리를 준다. 직관 절의 거리는 $\ell^2$ 의 거리 $\Vert t_m-t_n\Vert$ 와 같다.

# 성질

## 다수 측도 정리

정리(Fernique, Talagrand)[^1][^2]. 절대상수 $c,C\gt 0$ 이 있어 평균이 $0$ 인 모든 Gauss 과정에서 다음이 성립한다.

$$
c\thinspace\gamma_2(T,d)\le\mathbb E\sup_{t\in T}X_t\le C\thinspace\gamma_2(T,d)
$$

위쪽은 Fernique, 아래쪽은 Talagrand 가 증명했다. 원래 진술은 $T$ 위의 확률측도로 적은 다수 측도(majorizing measure)의 꼴이고, 허용 열의 꼴은 Talagrand 가 나중에 정리했다[^3].

## 위쪽 한계의 증명

$\pi_k(t)$ 를 $T_k$ 에서 $t$ 에 가장 가까운 점이라 하고 다음과 같이 쓴다.

$$
X_t-X\_{\pi_0(t)}=\sum_{k\ge 1}\bigl(X\_{\pi_k(t)}-X\_{\pi\_{k-1}(t)}\bigr)
$$

단계 $k$ 의 증분은 많아야 $\vert T_k\vert\vert T\_{k-1}\vert\le 2^{2^{k+1}}$ 가지다.

각 증분은 분산이 $d(\pi_k(t),\pi\_{k-1}(t))^2$ 인 정규분포이므로 다음이 성립한다.

$$
\mathbb P\Bigl(\vert X\_{\pi_k(t)}-X\_{\pi\_{k-1}(t)}\vert\gt u2^{k/2}d(\pi_k(t),\pi\_{k-1}(t))\Bigr)\le 2e^{-u^22^k/2}
$$

$u$ 가 충분히 크면 $2^{2^{k+1}}\cdot 2e^{-u^22^k/2}$ 를 $k$ 에 대해 더한 값이 $e^{-u^2/4}$ 의 상수배 이하다. 이 사건 밖에서는 모든 $t$ 에서 다음이 성립한다.

$$
X_t-X\_{\pi_0(t)}\le u\sum_k2^{k/2}d(\pi_k(t),\pi\_{k-1}(t))\le u\sum_k2^{k/2}\bigl(d(t,T_k)+d(t,T\_{k-1})\bigr)
$$

둘째 부등식은 삼각부등식이고, 오른쪽은 $\sum_k2^{k/2}d(t,T_k)$ 의 상수배 이하다.

## Dudley 적분과 Sudakov 하한과의 비교

$T_k$ 를 $T$ 를 덮는 가장 작은 $\varepsilon_k$ 그물로 잡고 $N(T,d,\varepsilon_k)\le 2^{2^k}$ 가 되는 가장 작은 $\varepsilon_k$ 를 고르면 다음이 나온다.

$$
\gamma_2(T,d)\le C\int_0^\infty\sqrt{\log N(T,d,\varepsilon)}\thinspace d\varepsilon
$$

반대쪽으로 [Slepian 보조정리](slepian-lemma.md) 문서의 Sudakov 하한 $\varepsilon\sqrt{\log N(T,d,\varepsilon)}$ 은 모든 $\varepsilon$ 에서 $\gamma_2$ 의 상수배 이하다. 직관 절의 점들은 Sudakov 하한과 $\gamma_2$ 가 유한하고 Dudley 적분이 무한한 예다.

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
