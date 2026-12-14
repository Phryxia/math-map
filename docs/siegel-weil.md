# Siegel–Weil 공식

# 개요

**Siegel–Weil 공식(Siegel–Weil formula)** 은 같은 류에 속하는 정부호 이차형식들의 표현 개수를 가중 평균한 값에 닫힌 식을 주는 공식이다. $x_1^2+x_2^2+x_3^2+x_4^2=n$ 의 정수해는 $n=1$ 에서 한 자리만 $\pm1$ 인 $8$ 개이고, $n=2$ 에서 두 자리가 $\pm1$ 인 $24$ 개다. 이 개수가 $n$ 에 따라 어떤 규칙을 따르는지가 문제다. 공식은 각 소수와 [실수](real-numbers.md)에서 해의 밀도를 구해 곱한 값으로 이 개수의 평균을 준다. 네 제곱의 합처럼 같은 류의 형식이 하나뿐이면 정확한 식이 나온다. 네 제곱의 합에서는 $n$ 의 약수 가운데 $4$ 의 배수가 아닌 것들의 합을 $8$ 배 한 값이 해의 개수다.

# 직관

정수계수 [이차형식](quadratic-forms.md) $Q$ 가 $m$ 변수일 때, $Q(x)=n$ 인 $x\in\mathbb Z^m$ 의 개수를 $r_Q(n)$ 이라 한다. 이 개수를 묻는 문제는 [Lagrange 네 제곱수 정리](four-squares-theorem.md)와 Gauss 의 세 제곱수 정리의 형태다. $Q$ 가 네 제곱의 합이면 $r_Q(1)=8$, $r_Q(2)=24$, $r_Q(3)=32$, $r_Q(4)=24$ 이고, 개요의 약수 합 식이 이 값을 준다.

각 $\mathbb Z_p$ 와 $\mathbb R$ 에서 해의 존재는 유한한 계산이지만, 국소 해가 전부 있어도 정수해가 없을 수 있다. 각 $\mathbb Z_p$ 와 $\mathbb R$ 에서 해가 얼마나 많은지는 계산되고, 그 값들의 곱이 정수해의 개수와 얼마나 맞는지를 Siegel–Weil 공식이 답한다.

무게 $m/2$ 의 [모듈러 형식](modular-forms.md) 공간은 [Eisenstein 급수](eisenstein-series.md)의 부분과 첨점형식의 부분의 직합이다. $r_Q(n)$ 을 계수로 하는 [theta 급수](theta-series.md) $\Theta_Q$ 도 Eisenstein 부분 $E_Q$ 와 첨점 부분 $f_Q$ 의 합으로 갈린다. $E_Q$ 는 같은 류의 모든 형식에서 같고 그 계수가 국소 밀도의 곱이다. $f_Q$ 가 형식마다 다른 몫을 담는다.

$E_Q$ 의 $q^n$ 계수는 $n^{m/2-1}$ 정도의 크기이고, $f_Q$ 의 계수는 $n^{m/4}$ 의 상수배 이하다. 뒤쪽은 첨점형식 계수에 대한 Hecke 의 상한(Hecke bound)이다. $m\ge5$ 이면 주항의 지수가 오차항보다 크므로, $n$ 이 충분히 크고 국소 조건을 만족하면 $r_Q(n)\gt 0$ 이다. 이것이 Tartakowsky 정리(Tartakowsky's theorem)다. $m=4$ 에서는 두 지수가 $1$ 로 같아 Deligne 의 상한 $n^{1/2+\varepsilon}$ 이 있어야 하고, $m=3$ 에서는 두 지수가 $1/2$ 와 $3/4$ 로 뒤집혀 오차항이 주항보다 크다.

이 등식을 류 전체로 평균하면 첨점형식 부분이 사라지고 Eisenstein 부분만 남는다는 것이 Siegel 의 공식이고, Weil 은 이것을 theta 급수의 적분이 Eisenstein 급수라는 등식으로 다시 썼다.

# 정의

## 류 평균

$Q$ 와 $Q'$ 가 같은 류라는 것은 모든 $\mathbb Z_p$ 와 $\mathbb R$ 위에서 동치라는 뜻이다. 국소적으로 구별되지 않지만 $\mathbb Z$ 위에서는 동치가 아닐 수 있고, 판별식 $-4\cdot 41$ 짜리 형식처럼 한 류 안에 $\mathbb Z$ 동치가 아닌 형식이 여럿 들어 있는 일이 흔하다.

그러므로 국소 데이터로 만든 밀도의 곱이 개별 $r_{Q_i}(n)$ 과 같을 수 없고, 국소 정보로 도달할 수 있는 최선은 류 전체의 평균이다. 가중치 $1/\vert\mathrm{Aut}(L_i)\vert$ 는 아델 군의 [Haar 측도](haar-measure.md)를 각 류 대표에 나눠줄 때 나오는 무게이며, [사원수 대수](quaternion-algebras.md)의 Eichler [질량 공식](mass-formula.md)(Eichler mass formula)이 쓰는 가중치와 같다.

## 류와 질량

$L$ 을 이차형식 $Q$ 가 주어진 [격자](lattices.md)라 하자. $L$ 의 **류(genus)** 는 모든 자리에서 국소적으로 동치인 격자들의 $\mathbb Z$ 동치류 모임이고 유한개다. 류 안의 대표를 $L_1,\dots,L_h$ 라 할 때 **질량(mass)** 은

$$
\mathrm{Mass}(L)=\sum_{i=1}^h\frac{1}{\vert\mathrm{Aut}(L_i)\vert}
$$

이고, Minkowski–Siegel 질량 공식(Minkowski–Siegel mass formula)이 이를 국소 밀도의 곱으로 준다. 네 제곱의 합의 류에는 형식이 하나뿐이다. $h=1$ 이면 평균이 그 형식 자신이므로 Siegel 공식이 정확한 표현수 공식이 된다.

## 국소 밀도

각 소수 $p$ 와 $k\ge1$ 에 대해 $Q(x)\equiv n\pmod{p^k}$ 인 $x\in(\mathbb Z/p^k)^m$ 의 개수를 $N_{p^k}(n)$ 이라 하고 다음으로 둔다.

$$
\delta_p(n)=\lim_{k\to\infty}\frac{N_{p^k}(n)}{p^{k(m-1)}}
$$

무한 자리에서는 $Q(x)=n$ 인 실 초곡면 위의 측도로 $\delta_\infty(n)$ 을 정의한다. 모든 소수에 걸친 $\delta_p(n)$ 의 곱을 **특이급수(singular series)** 라 한다. $p\nmid 2n\thinspace\mathrm{disc}(Q)$ 이면 $\delta_p(n)=1+O(p^{1-m/2})$ 이므로 $m\ge 5$ 에서 곱이 절대수렴한다. $Q=x_1^2+x_2^2$, $p=5$, $n=1$ 이면 $\mathbb Z/5$ 에서 해가 $4$ 개이므로 $k=1$ 의 비는 $4/5$ 다.

## Siegel 정리

$m\ge4$ 이고 $Q$ 가 양정치이면

$$
\frac{1}{\mathrm{Mass}(L)}\sum_{i=1}^h\frac{r_{Q_i}(n)}{\vert\mathrm{Aut}(L_i)\vert}=\prod_v\delta_v(n)
$$

가 모든 $n\ge1$ 에 대해 성립한다.

## Weil 의 형태

$\varphi\in\mathcal S(V(\mathbb A)^k)$ 에 대해 theta 적분과 Eisenstein 급수를 다음으로 둔다.

$$
I(g,\varphi)=\int_{[O(V)]}\Theta_\varphi(g,h)\thinspace dh
$$

$$
E(g,\varphi)=\sum_{\gamma\in P(F)\backslash \mathrm{Sp}(F)}\Phi_\varphi(\gamma g)
$$

그러면 Weil 조건(Weil's condition), 곧 $\dim V$ 가 $\dim W$ 에 비해 충분히 크다는 국소 조건 아래에서 $I(g,\varphi)=E(g,\varphi)$ 다. Weil 은 수렴 영역에서만 다뤘고, Kudla–Rallis 가 해석적 접속을 통해 정칙화된 판본으로 확장했다.

Siegel 의 증명은 해석적이다. Weil 은 같은 등식을 [Weil 표현](weil-representation.md)의 쌍대쌍(dual pair) 구조로 읽었다. 쌍대쌍 $(O(V),\mathrm{Sp}(W))$ 에 대해 theta 급수 $\Theta_\varphi$ 는 두 군 모두의 함수이고, $O(V)$ 방향의 적분은 $O(V)$ 불변 벡터를 뽑는 연산이며, $\mathrm{Sp}$ 쪽에 남는 것은 퇴화 주계열에서 만든 Eisenstein 급수다.

공식의 좌변과 우변은 같은 Weil 표현을 두 방향에서 본 것이다. [Rankin–Selberg 적분](rankin-selberg.md)이 Eisenstein 급수를 넣어 $L$ 함수를 뽑는 반면, Siegel–Weil 은 적분에서 Eisenstein 급수를 얻는다.

# 성질

## 류가 하나인 경우

여덟 제곱의 합은 류에 형식이 하나뿐이므로 평균이 답이고, 특이급수가 닫힌 공식으로 계산되어 Jacobi 의 여덟 제곱수 정리가 나온다.

$$
r_8(n)=16\sum_{d\mid n}(-1)^{n+d}d^3
$$

처음 몇 값은 다음과 같다.

| n | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| r₈(n) | 16 | 112 | 448 | 1136 | 2016 | 3136 |

닫힌 공식이 존재하는 원인은 무게 4 레벨 4 의 첨점형식 공간이 0 차원이라 theta 급수가 Eisenstein 부분만 갖는 데 있고, 그 Eisenstein 계수가 특이급수다.

## 류가 여럿인 경우

24 차원 짝수 유니모듈러 격자는 [Niemeier 격자](niemeier-lattices.md) 24 개로 분류되고 전부 같은 류에 있다. 이들의 theta 급수는 무게 12 의 모듈러 형식이고 그 공간은 2 차원이다.

$$
\Theta_L=E_{12}+c_L\thinspace\Delta
$$

$E_{12}$ 는 모든 $L$ 에서 같고 $c_L$ 만 격자마다 다르며, Siegel 공식으로 $c_L$ 의 가중 평균은 0 이다. $q$ 의 계수는 노름 $2$ 인 벡터(근벡터)의 개수이므로 $c_L=N_2(L)-65520/691$ 이다. [Leech 격자](leech-lattice.md)는 근벡터가 없어 $c_L=-65520/691$ 이다. 류 평균은 국소 정보가 주고 개별 격자의 개성은 첨점 형식의 계수가 담는다.

## 세 변수의 어려움

$m=3$ 에서는 주항과 오차의 지수가 뒤집힌다. 그래서 $n$ 이 세 제곱수의 합인 것과 $n\ne4^a(8b+7)$ 인 것이 동치라는 Legendre–Gauss 의 정리는 이 논법으로 증명되지 않는다. 대신 $r_3(n)$ 이 허수이차체의 류수 $h(-4n)$ 으로 적힌다는 Gauss 의 사실을 거친다. 일반 삼항 형식에서 충분히 큰 $n$ 의 표현은 Duke–Schulze-Pillot 이 증명했지만, 류수의 하한에 비유효인 Siegel 정리를 써서 "충분히 큰" 의 문턱이 계산되지 않는다.

$r_3(n)$ 을 중심 $L$ 값과 잇는 것이 [Waldspurger 정리](waldspurger-formula.md)이고, 삼항 이차형식의 표현수 문제와 중심 $L$ 값 문제가 같은 문제가 된다.

## 정칙화와 확장

Kudla–Rallis 는 Eisenstein 급수를 $s$ 의 함수로 놓고 유수를 취해 Weil 조건을 크게 완화했다. 정칙화된 Siegel–Weil 공식은 theta 올림의 비소멸 판정과 [GGP](gan-gross-prasad.md)(Gan–Gross–Prasad) 계열 주기 문제에 쓰인다. Kudla 는 좌변의 theta 적분을 [Shimura 다양체](shimura-varieties.md) 위 사이클의 [생성함수](generating-functions.md)로 바꾼 산술 Siegel–Weil 공식(arithmetic Siegel–Weil formula)을 제안했다.

# 활용

- 표현 가능성의 판정. $m\ge5$ 인 양정치 형식에서 $Q$ 가 $n$ 을 표현하는지는 유한 개의 예외를 빼고 국소 조건으로 결정된다. 알고리즘은 특이급수로 주항을 얻고 첨점 부분의 계수 경계를 명시적으로 잡아 비교한다. Bhargava–Hanke 의 290 정리(290 theorem)의 증명이 이 방법을 쓴다.
- 격자 이론과 부호 이론. 질량 공식은 주어진 판별식과 차원에서 격자의 규모를 미리 알려주므로 분류에 쓰인다. Niemeier 의 24 개 분류와 자기쌍대 부호의 분류가 이 계산을 썼다.
- theta 올림의 비소멸. 올림의 Petersson 내적을 Siegel–Weil 로 계산해 $L$ 함수의 특수값과 잇는 것이 Rallis 내적 공식이다. 올림이 살아 있는지가 $L$ 값의 비소멸로 바뀐다.

# 연관 문서

## 선수지식

- [Weil 표현](weil-representation.md)
- [Eisenstein 급수](eisenstein-series.md)

## 더 알아보기

- [질량 공식](mass-formula.md)

#number_theory #analysis #combinatorics
