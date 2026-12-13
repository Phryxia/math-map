# Poisson 경계

# 개요

**Poisson 경계(Poisson boundary)** 는 군 위의 무작위 걷기가 무한히 오래 걸은 뒤 어디로 빠져나갔는지를 기록하는 공간이다. 갈림길마다 길이 넷인 나무에서 매번 네 길 가운데 하나를 고르며 걸으면 걷기는 출발점에서 점점 멀어지고, 출발점에서 처음 고른 가지가 언젠가 더는 바뀌지 않는다. 정수 격자에서 같은 방식으로 걸으면 그런 정보가 남지 않는다. Poisson 경계는 걷기가 끝까지 남기는 정보를 모아, 평균을 취해도 변하지 않는 유계 함수를 전부 그 공간 위의 함수로 적는다.

# 직관

두 문자 $a$, $b$ 로 생성한 자유군에서 매 걸음 $a$, $a^{-1}$, $b$, $b^{-1}$ 가운데 하나를 확률 $1/4$ 로 골라 오른쪽에 곱한다. 자유군의 원소는 $aa^{-1}$ 같은 쌍을 지운 축약된 낱말로 적고, 낱말의 길이를 항등원 $e$ 에서의 거리로 본다. 거리 $k\ge1$ 인 점에서는 세 방향이 낱말을 늘리고 한 방향이 마지막 글자를 지우므로, 거리는 확률 $3/4$ 로 늘고 $1/4$ 로 준다. 이런 걷기가 한 칸 아래에 언젠가 닿을 확률은 $(1/4)/(3/4)=1/3$ 이므로, 거리 $1$ 인 점에서 항등원에 언젠가 닿을 확률은 $1/3$ 이다.

걷기가 멀어지면 축약된 낱말의 첫 글자가 언젠가 고정된다. $h(g)$ 를 $g$ 에서 출발했을 때 마지막에 고정되는 첫 글자가 $a$ 일 확률로 둔다. 네 글자가 대칭이므로 $h(e)=1/4$ 다. $a$ 에서 출발하면 항등원에 닿지 않는 확률 $2/3$ 동안 첫 글자가 $a$ 로 남고, 항등원에 닿으면 다시 $1/4$ 이다. $a^{-1}$ 에서 출발하면 항등원에 닿지 않는 한 첫 글자가 $a^{-1}$ 로 남는다. 그래서 다음이 나온다.

$$
\begin{aligned}
h(a)&=\frac23+\frac13\cdot\frac14=\frac34\cr
h(a^{-1})=h(b)=h(b^{-1})&=\frac13\cdot\frac14=\frac1{12}
\end{aligned}
$$

$e$ 의 네 이웃의 값을 평균하면 $h(e)$ 가 된다.

$$
\frac14\left(\frac34+3\cdot\frac1{12}\right)=\frac14=h(e)
$$

$h$ 는 이웃의 평균과 같은 유계 함수이고 상수가 아니다. 정수 격자 $\mathbb Z^2$ 에서는 이런 함수가 상수뿐이다.

# 정의

## 조화함수

$G$ 를 셀 수 있는 군, $\mu$ 를 $G$ 위의 확률측도로 두고, $\mu$ 의 받침이 생성하는 반군이 $G$ 전체라 하자. $X_n=s_1s_2\cdots s_n$ 이고 $s_i$ 가 독립이며 분포가 $\mu$ 인 과정이 $\mu$ 에 대한 [무작위 걷기](random-walks.md)다. 함수 $h:G\to\mathbb R$ 가 모든 $g$ 에서 다음을 만족하면 **$\mu$ 조화(μ-harmonic)** 라 한다.

$$
h(g)=\sum_{s\in G}\mu(s)\thinspace h(gs)
$$

직관 절의 $h$ 는 $\mu$ 가 $a^{\pm1}$, $b^{\pm1}$ 에 $1/4$ 씩인 경우의 조화함수다.

## Poisson 경계

$\mu$ 조화인 유계 함수 전체와 $L^\infty(B,\nu)$ 사이에 다음 사상이 등거리 동형사상이 되는 측도 공간 $(B,\nu)$ 와 $G$ 의 작용을 **Poisson 경계** 라 한다.

$$
\varphi\mapsto h(g)=\int_B\varphi(g\xi)\thinspace d\nu(\xi)
$$

$B$ 는 걷기의 경로를 꼬리 사건으로만 구별해 얻는 공간이고, $\nu$ 는 걷기가 빠져나가는 점 $X_\infty$ 의 분포다. [Martin 경계](martin-boundary.md)에 $X_\infty$ 의 분포를 준 공간이 그 한 모형이다. 직관 절에서 $B$ 는 무한 축약 낱말의 공간이고 $\nu$ 는 첫 글자가 넷 가운데 하나로 균등한 측도다.

## Liouville 성질

유계 $\mu$ 조화함수가 상수뿐이면, 곧 Poisson 경계가 한 점이면 $(G,\mu)$ 가 **Liouville 성질(Liouville property)** 을 갖는다고 한다.

# 성질

## Choquet–Deny 정리

$G$ 가 가환군이면 모든 $\mu$ 에 대해 $(G,\mu)$ 는 Liouville 성질을 갖는다. 이것이 **Choquet–Deny 정리(Choquet–Deny theorem)** 다[^1].

증명의 요지. 가환군에서 극소 양의 조화함수는 모든 $g$, $s$ 에서 $h(gs)=\chi(s)h(g)$ 를 만족하는 지수함수다. 유계이면 $\chi$ 가 $1$ 이어서 상수다. 유계 조화함수에 큰 상수를 더하면 양의 조화함수가 되고, Martin 표현 정리로 극소 조화함수의 적분이다. 그 적분에서 유계가 아닌 지수함수는 무게를 받을 수 없으므로 상수만 남는다.

## 엔트로피 판정

$\mu$ 의 [Shannon 엔트로피](entropy.md) $H(\mu)$ 가 유한하면 $n$ 걸음 분포 $\mu^{\ast n}$ 의 엔트로피를 $n$ 으로 나눈 값의 극한이 존재한다. 이 극한을 **점근 엔트로피(asymptotic entropy)** 라 한다.

$$
h(\mu)=\lim_{n\to\infty}\frac{H(\mu^{\ast n})}{n}
$$

$h(\mu)$ 는 걷기가 한 걸음마다 새로 퍼뜨리는 정보의 양이다. Poisson 경계가 한 점인 것은 $h(\mu)=0$ 과 동치다. 이것이 Kaimanovich–Vershik 과 Derriennic 의 **엔트로피 판정(entropy criterion)** 이다[^2].

## 증가와 Liouville 성질

$\mu$ 의 받침이 유한하고 $G$ 가 지수 증가를 하지 않으면 $(G,\mu)$ 는 Liouville 성질을 갖는다. 받침이 생성원 길이 $r$ 이하에 들면 $\mu^{\ast n}$ 은 길이 $rn$ 이하의 원소에만 놓이므로 엔트로피가 $\log\beta(rn)$ 이하다. [군의 증가](growth-of-groups.md) 문서의 증가 함수 $\beta$ 가 지수보다 느리면 $\log\beta(rn)/n\to0$ 이고, 엔트로피 판정으로 경계가 한 점이다.

## 순종성

$G$ 가 [순종군](amenable-groups.md)이 아니면 모든 $\mu$ 에 대해 Poisson 경계가 한 점이 아니다. $G$ 가 순종군이면 Poisson 경계가 한 점인 대칭 $\mu$ 가 존재한다[^2]. 순종군에서도 $\mu$ 를 바꾸면 경계가 한 점이 아닐 수 있다.

## 등불지기 군

$\mathbb Z^d$ 의 각 격자점에 켜짐과 꺼짐 두 상태의 등불을 두고, 걷는 사람이 격자를 따라 움직이며 선 자리의 등불을 바꿀 수 있는 군을 [등불지기 군](lamplighter-groups.md)이라 한다. 이 군은 가해군이라 순종군이지만 지수 증가를 한다. 걷는 사람이 이웃으로 옮기거나 선 자리의 등불을 바꾸는 단순 걷기는 $d\ge3$ 에서 같은 등불을 유한 번만 바꾸므로 등불의 마지막 배치가 정해지고, 이 배치가 Poisson 경계가 된다[^2]. $d\le2$ 에서는 경계가 한 점이다.

# 활용

- 격자의 구별. Furstenberg 는 반단순 [Lie 군](lie-groups.md)의 격자 위에 Poisson 경계가 그 Lie 군의 경계가 되는 걷기를 만들고, 이것으로 $n\ge3$ 인 $\mathrm{SL}(n,\mathbb R)$ 의 격자가 $\mathrm{SL}(2,\mathbb R)$ 의 격자와 동형이 아님을 증명했다[^3].
- 순종성 판정. 위의 순종성 성질로, 대칭 걷기의 유계 조화함수가 상수뿐인 $\mu$ 를 하나 찾으면 군이 순종군임이 증명된다.
- 쌍곡군의 경계. [쌍곡군](hyperbolic-groups.md)에서 받침이 유한한 걷기의 Poisson 경계는 군의 Gromov 경계에 걷기의 도달 분포를 준 공간이다. 직관 절의 무한 축약 낱말 공간이 그 예다.

[^1]: G. Choquet, J. Deny, *Sur l'équation de convolution μ = μ ⋆ σ*, Comptes Rendus de l'Académie des Sciences 250 (1960), 799–801.
[^2]: V. A. Kaimanovich, A. M. Vershik, *Random walks on discrete groups: boundary and entropy*, Annals of Probability 11 (1983), 457–490.
[^3]: H. Furstenberg, *Poisson boundaries and envelopes of discrete groups*, Bulletin of the American Mathematical Society 73 (1967), 350–356.

# 연관 문서

## 선수지식

- [Martin 경계](martin-boundary.md)
- [군의 증가](growth-of-groups.md)

## 더 알아보기

- [무작위 걷기의 탈출 속도](rate-of-escape.md)

#probability #group_theory #analysis
