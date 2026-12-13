# 무작위 걷기의 탈출 속도

# 개요

**무작위 걷기의 탈출 속도(rate of escape)** 는 군 위의 무작위 걷기가 출발점에서 한 걸음에 평균 얼마씩 멀어지는지를 나타내는 수다. 갈림길마다 길이 넷인 나무에서 매번 네 길 가운데 하나를 고르면 거리가 확률 $3/4$ 로 늘고 $1/4$ 로 줄어 $n$ 걸음 뒤의 거리가 대략 $n/2$ 이고, 정수 격자에서 같은 방식으로 걸으면 거리가 $\sqrt n$ 정도라 걸음당으로는 $0$ 이다. 탈출 속도에 군의 지수 증가율을 곱한 값이 걷기의 점근 엔트로피 이상이라는 부등식으로, 걷기가 끝까지 남기는 정보가 있는지를 거리만 보고 판정한다.

# 직관

두 문자 $a$, $b$ 로 생성한 자유군에서 매 걸음 $a$, $a^{-1}$, $b$, $b^{-1}$ 가운데 하나를 확률 $1/4$ 로 골라 오른쪽에 곱한다. 항등원이 아닌 점에서는 축약된 낱말의 길이가 확률 $3/4$ 로 $1$ 늘고 $1/4$ 로 $1$ 준다. 한 걸음의 평균 변화가 $3/4-1/4=1/2$ 이고, 항등원에 돌아오는 횟수는 유한하므로 $n$ 걸음 뒤의 길이는 $n/2$ 에 가깝다.

길이가 $k$ 인 축약 낱말은 $4\cdot 3^{k-1}$ 개이고, 길이가 $k$ 라는 조건 아래 걷기의 위치는 이들 사이에 균등하게 퍼진다. 그래서 $n$ 걸음 뒤 위치의 불확실성은 대략 길이 $n/2$ 인 낱말 수의 로그, 곧 $(n/2)\log 3$ 이다. 걸음당으로 나누면 $\frac12\log 3$ 이고, 이 값은 걸음당 멀어지는 거리 $1/2$ 와 반지름이 하나 늘 때 공의 크기가 몇 배가 되는지의 로그 $\log 3$ 의 곱이다.

정수 $\mathbb Z$ 위에서 $+1$ 을 확률 $p$, $-1$ 을 확률 $1-p$ 로 걸으면 걸음당 평균 변화가 $2p-1$ 이다. $p\ne 1/2$ 이면 걷기는 한쪽으로 멀어지지만, 반지름 $n$ 인 공에 점이 $2n+1$ 개뿐이라 위치의 불확실성은 걸음 수에 비례해 자라지 못한다.

# 정의

## 탈출 속도

$G$ 를 유한 생성집합 $S$ 를 갖는 군, $\vert g\vert$ 를 $S$ 에 대한 낱말 길이, $\mu$ 를 받침이 유한하고 그 받침이 생성하는 반군이 $G$ 인 확률측도라 하자. $\mu$ 에 대한 [무작위 걷기](random-walks.md) $X_n=s_1\cdots s_n$ 의 **탈출 속도** 는 다음 극한이다.

$$
\ell(\mu)=\lim_{n\to\infty}\frac{\vert X_n\vert}{n}
$$

극한은 거의 확실하게, 그리고 $L^1$ 에서 존재하고 상수다. 직관 절의 자유군에서는 $\ell=1/2$ 이고, $\mathbb Z$ 의 걷기에서는 $\ell=\vert 2p-1\vert$ 다.

## 점근 엔트로피와 지수 증가율

$\mu$ 의 $n$ 겹 합성곱 $\mu^{\ast n}$ 은 $X_n$ 의 분포이고, 그 [Shannon 엔트로피](entropy.md)를 $H(\mu^{\ast n})$ 이라 한다. [Poisson 경계](poisson-boundary.md) 문서의 점근 엔트로피는 걸음당 늘어나는 위치의 불확실성이다. 반지름 $n$ 인 공의 원소 수를 $\beta(n)$ 이라 할 때, 반지름이 하나 늘 때 공의 크기가 늘어나는 비율의 로그를 **지수 증가율(exponential growth rate)** $v$ 라 한다.

$$
\begin{aligned}
h(\mu)&=\lim_{n\to\infty}\frac{H(\mu^{\ast n})}{n}\cr
v&=\lim_{n\to\infty}\frac{\log\beta(n)}{n}
\end{aligned}
$$

직관 절의 자유군에서는 $h=\frac12\log 3$, $v=\log 3$ 이다. 공의 원소 수 $\beta(n)=1+\sum_{k=1}^n4\cdot 3^{k-1}=2\cdot 3^n-1$ 이 $3^n$ 처럼 자라기 때문이다.

# 성질

## 극한의 존재

낱말 길이의 삼각부등식으로 다음이 성립한다.

$$
\vert X_{n+m}\vert\le\vert X_n\vert+\vert X_n^{-1}X_{n+m}\vert
$$

$X_n^{-1}X_{n+m}$ 은 $n+1$ 번째부터 $n+m$ 번째까지의 걸음만 곱한 것이어서 $X_m$ 과 분포가 같다. 따라서 $\vert X_n\vert$ 는 걸음열의 이동에 대해 부분가법이고, [Kingman 부분가법 에르고딕 정리](kingman-subadditive-ergodic.md)로 $\vert X_n\vert/n$ 이 거의 확실하게 수렴한다. 극한은 꼬리 사건으로 정해지므로 상수다.

## Guivarc'h 기본 부등식

정리(Guivarc'h 기본 부등식, Guivarc'h's fundamental inequality). 다음이 성립한다[^1].

$$
h(\mu)\le\ell(\mu)\thinspace v
$$

증명의 요지. $\varepsilon\gt 0$ 을 잡으면 $n$ 이 클 때 $X_n$ 은 확률 $1-\delta_n$ 으로 반지름 $(\ell+\varepsilon)n$ 인 공에 있고 $\delta_n\to 0$ 이다. 이 공의 원소 수는 $e^{(v+\varepsilon)(\ell+\varepsilon)n}$ 이하다. 받침이 반지름 $r$ 안에 있으면 $X_n$ 은 언제나 반지름 $rn$ 인 공 안에 있다. 엔트로피를 "작은 공 안"과 "그 밖" 두 경우로 나누어 어림한다. 각 경우 안의 엔트로피는 원소 수의 로그 이하이고, 어느 경우인지의 엔트로피는 $\log 2$ 이하다.

$$
\begin{aligned}
H(\mu^{\ast n})
&\le(v+\varepsilon)(\ell+\varepsilon)n\cr
&\quad+\delta_n\log\beta(rn)\cr
&\quad+\log 2
\end{aligned}
$$

$\log\beta(rn)$ 은 $n$ 에 대해 많아야 일차로 자라고 $\delta_n\to 0$ 이다. 그래서 $n$ 으로 나누고 $n\to\infty$, $\varepsilon\to 0$ 으로 보내면 부등식이 나온다.

직관 절의 자유군에서는 $h=\frac12\log 3=\ell v$ 로 등호가 성립한다. $\mathbb Z$ 의 치우친 걷기에서는 $v=0$ 이므로 $\ell\gt 0$ 이어도 $h=0$ 이다.

## Liouville 성질의 판정

$\ell(\mu)=0$ 이거나 $v=0$ 이면 기본 부등식으로 $h(\mu)=0$ 이고, Poisson 경계 문서의 엔트로피 판정으로 $(G,\mu)$ 는 Liouville 성질을 갖는다. 곧 유계 $\mu$ 조화함수가 상수뿐이다.

$\mu$ 가 대칭이면 역도 성립한다. 정리(Karlsson–Ledrappier). $\mu(g)=\mu(g^{-1})$ 이고 $\mu$ 의 1차 적률이 유한하면 $\ell(\mu)=0$ 과 $h(\mu)=0$ 은 동치다[^2]. $\mathbb Z$ 의 치우친 걷기는 대칭이 아니어서 이 정리에 들지 않는다.

# 활용

- [Poisson 경계](poisson-boundary.md). 걷기가 출발점에서 걸음 수에 비례해 멀어지지 않으면 경계가 한 점이다. 대칭 걷기에서는 거리 하나로 경계가 한 점인지 판정된다.
- [순종군](amenable-groups.md). 순종군이 아닌 군에서는 Poisson 경계 문서의 순종성 성질로 모든 걷기의 경계가 한 점이 아니므로 $h\gt 0$ 이고, 기본 부등식으로 $\ell\gt 0$ 이다.
- [등불지기 군](lamplighter-groups.md). $\mathbb Z^d$ 위의 등불지기 군은 $v\gt 0$ 이지만, 단순 걷기의 탈출 속도는 $d\le 2$ 에서 $0$ 이고 $d\ge 3$ 에서 양수다. 이것이 $d\le 2$ 에서 경계가 한 점이고 $d\ge 3$ 에서 아닌 것과 맞는다.
- [쌍곡군](hyperbolic-groups.md). 받침이 유한한 대칭 걷기에서 기본 부등식의 등호는 걷기가 Gromov 경계에 도달하는 분포가 경계 위의 Hausdorff 측도와 동치일 때 성립한다[^3]. 직관 절의 자유군이 그 예다.

[^1]: Y. Guivarc'h, *Sur la loi des grands nombres et le rayon spectral d'une marche aléatoire*, Astérisque **74** (1980), 47–98.

[^2]: A. Karlsson, F. Ledrappier, *Linear drift and Poisson boundary for random walks*, Pure Appl. Math. Q. **3** (2007), 1027–1036.

[^3]: S. Blachère, P. Haïssinsky, P. Mathieu, *Harmonic measures versus quasiconformal measures for hyperbolic groups*, Ann. Sci. Éc. Norm. Supér. **44** (2011), 683–721.

# 연관 문서

## 선수지식

- [Poisson 경계](poisson-boundary.md)
- [Kingman 부분가법 에르고딕 정리](kingman-subadditive-ergodic.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #group_theory #analysis
