# Thue 방정식

# 개요

**Thue 방정식(Thue equation)** 은 $x^3-2y^3=1$ 처럼 $x,y$ 에 대한 동차다항식이 상수가 되는 정수해를 찾는 방정식이다. $x^2-2y^2=1$ 은 해가 무한히 많지만, 차수를 $3$ 으로 올린 $x^3-2y^3=1$ 은 사정이 다르다. 해가 크면 $x/y$ 가 $\sqrt[3]{2}$ 에 아주 가까워져야 하는데, 대수적 수는 유리수로 그만큼 가깝게 근사되지 않는다. Thue 는 이 근사의 한계로 차수 $3$ 이상이면 정수해가 유한 개임을 보였다.

# 직관

$x^3-2y^3=1$ 의 정수해를 찾는다. 실수 $\alpha=2^{1/3}$ 과 $1$ 의 원시 세제곱근 $\omega$ 로 좌변을 인수분해한다.

$$
x^3-2y^3=(x-\alpha y)(x-\omega\alpha y)(x-\omega^2\alpha y)
$$

세 인수의 곱이 $1$ 이다. $y$ 가 크면 뒤의 두 인수는 허수부가 $y$ 에 비례해 $\vert y\vert$ 규모로 커지므로, 첫 인수 $x-\alpha y$ 가 $y^{-2}$ 규모로 작아야 한다.

$x-\alpha y$ 가 작다는 것은 유리수 $x/y$ 가 [무리수](irrational-numbers.md) $\alpha$ 에 가깝다는 뜻이고, 나누어 쓰면 근사의 정밀도가 $\vert y\vert^{-3}$ 규모다. 대수적 무리수를 이만큼 잘 근사하는 유리수는 유한 개뿐이라는 것이 근사 정리이고, 해의 유한성이 거기서 나온다.

$$
\left\vert\frac{x}{y}-\alpha\right\vert\approx\frac{1}{\vert y\vert^3}
$$

# 정의

다음 꼴의 $F$ 가 정수 계수 **이진형식(binary form)** 이라 하자.

$$
F(x,y)=a_0x^d+a_1x^{d-1}y+\dots+a_dy^d
$$

또 $F$ 가 $\mathbb Q$ 위에서 기약이며 $d=\deg F\ge3$ 이라 하자. $0$ 이 아닌 정수 $m$ 에 대해 정수 $x,y$ 를 미지수로 하는 다음 방정식을 Thue 방정식이라 한다.

$$
F(x,y)=m
$$

$F(x,y)=x^3-2y^3$, $m=1$ 이 직관 절의 방정식이고, 그 정수해는 $(1,0)$ 과 $(-1,-1)$ 두 개다.

$d\le2$ 에서는 진술이 무너진다. $d=1$ 은 일차 방정식이고, $d=2$ 의 $x^2-2y^2=1$ 은 [Pell 방정식](pell-equation.md)이라 해가 무한히 많다.

# 성질

## 유한성

Thue 정리(Thue's theorem). $d\ge3$ 이면 $F(x,y)=m$ 의 정수해는 유한 개다.[^1]

*증명의 요지.* $F(x,1)$ 의 근 $\alpha_1,\dots,\alpha_d$ 를 잡아 $F$ 를 일차식의 곱으로 쓴다.

$$
F(x,y)=a_0\prod_{i=1}^d(x-\alpha_iy)
$$

해 $(x,y)$ 에서 $\vert y\vert$ 가 크면 $x/y$ 에 가장 가까운 근 하나를 $\alpha$ 라 할 때 나머지 인수들이 $\vert y\vert$ 규모이므로

$$
\left\vert\frac{x}{y}-\alpha\right\vert\ll\frac{1}{\vert y\vert^{d}}
$$

이다. Thue 의 근사 정리는 차수 $d$ 인 대수적 무리수 $\alpha$ 와 $\varepsilon\gt 0$ 에 대해 다음을 만족하는 기약분수 $p/q$ 가 유한 개임을 준다.[^1]

$$
\left\vert\alpha-\frac{p}{q}\right\vert\lt\frac{1}{q^{d/2+1+\varepsilon}}
$$

$d\ge3$ 이면 $d$ 가 $d/2+1$ 보다 크므로, 그 사이에 오도록 $\varepsilon$ 을 잡으면 위 부등식을 만족하는 $x/y$ 는 유한 개뿐이다. ∎

## 유효 상한

근사 정리의 증명은 두 개의 좋은 근사가 동시에 존재할 수 없다는 논증이라, 예외가 되는 유리수가 어디 있는지 말하지 않는다. 따라서 해의 크기에 상한이 나오지 않는다. 근사 지수를 $2$ 로 내린 [Roth 정리](roth-theorem.md)도 같은 이유로 유효하지 않다.

해의 크기 상한은 [Baker 정리](baker-theorem.md)의 로그 일차형식 하한에서 나온다. 해 $(x,y)$ 에서 $x-\alpha y$ 는 $\mathbb Q(\alpha)$ 의 대수적 정수이고 노름이 $m$ 을 나누는 값으로 정해지므로, 유한 개의 수 가운데 하나에 기본 단원(unit)들의 거듭제곱을 곱한 꼴이다. 인수 둘의 비를 취하고 로그를 쓰면 단원들의 로그를 지수로 묶은 일차형식 $\Lambda$ 가 나온다. 위 부등식이 $\Lambda$ 의 위쪽 추정을 주고 Baker 하한이 아래쪽 추정을 준다. 둘이 충돌하는 지점에서 $\vert y\vert$ 의 계산 가능한 상한이 나온다.[^2]

상한은 실제 해보다 훨씬 크다. 상한을 격자 축소로 낮추고 남은 범위를 훑는 것이 표준 절차이고, [격자](lattices.md) 축소 알고리즘이 그 일을 한다.

## 해의 개수

해의 개수의 상한은 $F$ 의 계수와 무관하다. 절대상수 $C$ 가 있어 $F(x,y)=m$ 의 해 가운데 $x,y$ 가 서로소인 것은 $C\cdot d^{1+\omega(m)}$ 개 이하이고, $\omega(m)$ 은 $m$ 의 서로 다른 소인수의 개수다. $m=1$ 이면 $Cd$ 개 이하다.[^3]

# 활용

- [S-단위 방정식](s-unit-equation.md). $F(x,y)=m$ 에서 $m$ 을 정해진 소수들로만 나누어지는 수로 넓히면 Thue–Mahler 방정식이 된다. 이것을 S-단위 방정식으로 옮기면 같은 논증으로 해가 유한하다.
- 타원곡선의 정수점. $y^2=x^3+k$ 의 정수해를 찾는 문제가 유한 개의 삼차 Thue 방정식으로 환원된다. [타원곡선](elliptic-curves.md)의 정수점이 유한하다는 [Siegel 의 정수점 정리](siegel-integral-points.md)의 유효 판본이 Baker 하한에서 나온다.
- Diophantine 방정식의 계산. 상한과 격자 축소를 묶은 절차가 구현되어 있어, 주어진 $F$ 와 $m$ 에서 해를 전부 나열한다.

[^1]: A. Thue, *Über Annäherungswerte algebraischer Zahlen*, J. reine angew. Math. **135** (1909), 284–305. 근사 지수의 개선은 C. L. Siegel, F. Dyson, K. F. Roth 로 이어진다.

[^2]: A. Baker, *Contributions to the theory of Diophantine equations I*, Philos. Trans. Roy. Soc. London **263** (1968), 173–191.

[^3]: E. Bombieri, W. M. Schmidt, *On Thue's equation*, Invent. Math. **88** (1987), 69–81.

# 연관 문서

## 선수지식

- [Baker 정리](baker-theorem.md)

## 더 알아보기

- [Thue–Mahler 방정식](thue-mahler-equation.md)
- [Siegel 의 정수점 정리](siegel-integral-points.md)

#number_theory #algebra
