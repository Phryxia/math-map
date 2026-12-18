# Kesten 판정

# 개요

**Kesten 판정(Kesten's criterion)** 은 군 위의 무작위 걷기가 출발점으로 돌아올 확률이 지수적으로 줄어드는지로 그 군이 순종군인지를 가르는 정리다. 정수 위에서 동전을 던져 한 칸씩 오가면 $2n$ 걸음 뒤 제자리에 있을 확률이 대략 $1/\sqrt{\pi n}$ 으로 천천히 준다. 꼭짓점마다 이웃이 넷인 나무에서 같은 방식으로 걸으면 그 확률이 대략 $(3/4)^n$ 으로 빨리 준다. Kesten 판정에 따르면 이 차이는 군에 불변 평균이 있는지와 정확히 일치하므로, 걷기 하나를 계산해서 순종성을 판정할 수 있다.

# 직관

$\mathbb Z$ 위에서 매 걸음 $+1$ 이나 $-1$ 을 확률 $1/2$ 로 더하면, $2n$ 걸음 뒤 $0$ 에 있는 것은 $+1$ 과 $-1$ 이 $n$ 번씩 나온 경우다. 그 확률에 [Stirling 공식](stirling-formula.md)을 쓰면 다음 근사식이 나온다.

$$
\binom{2n}{n}4^{-n}\sim\frac{1}{\sqrt{\pi n}}
$$

두 문자의 자유군에서 $a^{\pm1}$, $b^{\pm1}$ 을 $1/4$ 씩 골라 곱하면, 항등원까지의 거리는 항등원 밖에서 확률 $3/4$ 로 늘고 $1/4$ 로 준다. $2n$ 걸음 뒤 항등원에 있으려면 늘어난 걸음과 줄어든 걸음이 같아야 하고, 항등원 밖에서 걷는 동안 늘고 주는 순서 하나의 확률은 $(3/4)^n(1/4)^n$ 정도다. 그런 순서의 가짓수가 $4^n$ 을 넘지 않으므로 확률이 $(3/4)^n$ 정도로 지수적으로 준다.

$\mathbb Z$ 에서는 걷기가 $\sqrt n$ 정도의 구간에 퍼질 뿐이고 그 구간의 점 수가 다항식으로만 늘어 제자리 확률이 다항식으로 준다. 나무에서는 걷기가 지수적으로 많은 점으로 퍼진다.

# 정의

## 스펙트럼 반지름

$G$ 를 셀 수 있는 군, $\mu$ 를 대칭인 확률측도로 둔다. 대칭은 모든 $g$ 에서 $\mu(g)=\mu(g^{-1})$ 라는 뜻이다. $\mu$ 의 받침이 $G$ 를 생성한다고 하고, $\mu$ 에 대한 [무작위 걷기](random-walks.md)가 $n$ 걸음 뒤 항등원 $e$ 에 있을 확률을 $p_n=\mu^{\ast n}(e)$ 로 적는다. **스펙트럼 반지름(spectral radius)** 은 다음 값이다.

$$
\rho(\mu)=\limsup_{n\to\infty}p_n^{1/n}
$$

직관 절에서 $\mathbb Z$ 의 걷기는 $\rho=1$ 이고, 자유군의 걷기는 성질 절의 정칙 나무 공식으로 $\rho=\sqrt3/2$ 다.

## 전이 작용소

$\ell^2(G)$ 위의 다음 작용소 $P$ 를 **전이 작용소(transition operator)** 라 한다.

$$
Pf(g)=\sum\mu(s)f(gs)
$$

합은 $G$ 의 모든 원소 $s$ 에 걸친다. $\mu$ 가 대칭이므로 $P$ 는 자기수반이고, $p_{2n}=\langle P^{2n}\delta_e,\delta_e\rangle$ 다.

# 성질

## 작용소 노름과 같은 값

$\rho(\mu)=\Vert P\Vert$ 다. $\Vert P\Vert$ 는 자기수반 작용소 $P$ 의 스펙트럼의 절댓값의 최댓값이고, $\delta_e$ 의 스펙트럼 측도가 그 끝점 근처에 양의 무게를 두므로 $\langle P^{2n}\delta_e,\delta_e\rangle^{1/2n}$ 이 $\Vert P\Vert$ 로 간다. 군이 추이적으로 작용하므로 어느 $\delta_g$ 로 보아도 같다.

## Kesten 정리

Kesten 정리에 따르면, $G$ 가 [순종군](amenable-groups.md)일 필요충분조건은 $\rho(\mu)=1$ 이라는 것이다[^1].

순종군이면 $\rho=1$ 이다. 받침이 유한하다고 하자. Følner 집합 $F$ 의 지시함수 $f=\mathbf 1_F$ 는 받침의 원소 $s$ 마다 $\vert F\cap Fs^{-1}\vert\ge(1-\varepsilon)\vert F\vert$ 이므로 $\langle Pf,f\rangle\ge(1-\varepsilon)\Vert f\Vert^2$ 를 만족한다. $\varepsilon$ 이 임의이므로 $\Vert P\Vert=1$ 이다.

$\rho=1$ 이면 순종군이다. $\Vert P\Vert=1$ 이면 $\langle Pf,f\rangle$ 가 $\Vert f\Vert^2$ 에 가까운 음 아닌 단위벡터 $f$ 가 있고, 이런 $f$ 는 받침의 원소만큼 옮겨도 거의 변하지 않는다. $f^2$ 의 값으로 자른 수준 집합 가운데 하나가 Følner 조건을 만족한다.

## 군의 증가와 맺는 관계

$\mu^{\ast n}$ 의 받침이 원소 $N_n$ 개로 되어 있으면 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음 부등식이 나온다.

$$
p_{2n}=\sum\mu^{\ast n}(g)^2\ge\frac{1}{N_n}
$$

합은 $G$ 의 모든 원소 $g$ 에 걸친다. 받침이 유한하고 그 원소의 단어 길이가 모두 $r$ 이하이면, $N_n$ 은 [군의 증가](growth-of-groups.md) 문서의 증가 함수를 $rn$ 에서 계산한 값 이하다. 그래서 지수 증가를 하지 않는 군에서는 $\rho=1$ 이고, Kesten 정리 없이도 $p_{2n}$ 이 지수적으로 줄지 않는다.

## 정칙 나무

$k$ 문자의 자유군에서 $2k$ 개의 생성원과 그 역원을 같은 확률로 고르는 걷기는 차수 $d=2k$ 인 정칙 나무 위의 단순 걷기이고, 스펙트럼 반지름은 다음 값이다.

$$
\rho=\frac{2\sqrt{d-1}}{d}
$$

항등원까지의 거리는 확률 $p=(d-1)/d$ 로 늘고 $q=1/d$ 로 주는 편향된 걷기이고, 편향된 걷기의 제자리 확률이 $(2\sqrt{pq})^{2n}$ 의 다항식배로 줄어든다. $d=4$ 이면 $\rho=\sqrt3/2$ 다.

# 활용

- [Poisson 경계](poisson-boundary.md). 순종이 아닌 군에서는 $\rho\lt1$ 이고 Poisson 경계도 모든 $\mu$ 에서 한 점이 아니다.
- Ramanujan 그래프. 차수 $d$ 인 정칙 그래프의 둘째로 큰 고윳값은 정칙 나무의 스펙트럼 반지름에 $d$ 를 곱한 $2\sqrt{d-1}$ 아래로 일정하게 내려갈 수 없고, 자명하지 않은 고윳값의 절댓값이 모두 이 값 이하인 그래프가 [Ramanujan 그래프](ramanujan-graphs.md)다.
- [Expander 그래프](expander-graphs.md). 순종이 아닌 군의 [Cayley 그래프](cayley-graphs.md)는 무한 그래프로서 경계의 크기가 부피에 비례하는 확장 성질을 갖고, 그 유한 몫들이 Expander 그래프의 후보가 된다.

[^1]: H. Kesten, *Full Banach mean values on countable groups*, Mathematica Scandinavica 7 (1959), 146–156.

# 연관 문서

## 선수지식

- [순종군](amenable-groups.md)
- [무작위 걷기](random-walks.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #probability #functional_analysis
