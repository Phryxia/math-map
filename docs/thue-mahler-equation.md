# Thue–Mahler 방정식

# 개요

**Thue–Mahler 방정식(Thue–Mahler equation)** 은 차수가 3 이상인 이진형식의 값이 정해진 소수들의 곱으로만 이루어지는 정수 쌍을 찾는 방정식이다. $x^3-2y^3$ 에 서로소인 정수를 넣어 보면 $(2,1)$ 에서 $6$, $(5,4)$ 에서 $-3$ 이 나오는데, 값이 $2$ 와 $3$ 만으로 나누어지는 쌍이 끝없이 있는지는 대입으로 정해지지 않는다. 이 방정식은 [S-단위 방정식](s-unit-equation.md)으로 바뀌고, [Baker 정리](baker-theorem.md)와 그 p 진 판이 해의 크기에 상계를 주어 해를 모두 찾을 수 있다.

# 직관

[Thue 방정식](thue-equation.md) $x^3-2y^3=1$ 은 우변이 고정된 수다. 우변을 $\pm 2^a3^b$ 로 넓히고, $x$ 와 $y$ 는 서로소이며 $a,b\ge 0$ 이라 한다. 작은 수에서 다음 해가 나온다.

$$
\begin{aligned}
1^3-2\cdot 0^3&=1, & 1^3-2\cdot 1^3&=-1, & 0^3-2\cdot 1^3&=-2,\cr
2^3-2\cdot 1^3&=6, & 1^3-2\cdot(-1)^3&=3, & 5^3-2\cdot 4^3&=-3
\end{aligned}
$$

지수 $a,b$ 가 자유롭게 움직이므로 우변의 후보가 무한히 많고, Thue 방정식처럼 우변 하나마다 유한성을 보여서는 끝나지 않는다.

Thue 방정식 문서에서처럼 $\alpha=2^{1/3}$, $\omega$ 를 $1$ 의 원시 세제곱근으로 두면 좌변은 세 인자 $x-\alpha y$, $x-\omega\alpha y$, $x-\omega^2\alpha y$ 의 곱이다. 곱이 $\pm 2^a3^b$ 이므로 각 인자는 $2$ 와 $3$ 위에 놓인 소 아이디얼로만 나누어지는 대수적 정수다. 우변이 $1$ 일 때 세 인자가 단수였던 자리에 이제 S-단위가 온다. 세 인자 사이의 선형관계로 고정된 상수 $\lambda,\mu$ 에 대한 $\lambda u+\mu v=1$ 꼴의 S-단위 방정식이 나오고, 그 해는 유한 개이며 크기에 계산 가능한 상계가 있다.

# 정의

$F(x,y)$ 를 정수 계수 이진형식으로, $\mathbb Q$ 위에서 기약이고 차수가 $3$ 이상이라 하자. $0$ 이 아닌 정수 $c$ 와 서로 다른 소수 $p_1,\dots,p_s$ 를 고정한다. 서로소인 정수 $x,y$ 와 음이 아닌 정수 $z_1,\dots,z_s$ 로 다음 등식을 만족시키는 문제가 Thue–Mahler 방정식이다.

$$
F(x,y)=c\thinspace p_1^{z_1}\cdots p_s^{z_s}
$$

직관 절은 $F(x,y)=x^3-2y^3$, $c=\pm 1$, $p_1=2$, $p_2=3$ 인 경우다. $s=0$ 이면 Thue 방정식 $F(x,y)=c$ 다.

$x,y$ 가 서로소라는 조건이 없으면 해 $(x,y)$ 에 $p_1$ 을 곱한 $(p_1x,p_1y)$ 도 우변의 지수만 $\deg F$ 만큼 올린 해가 되어 해가 늘 무한하다.

# 성질

## 유한성

Thue–Mahler 방정식의 해는 유한 개다. Mahler 가 Thue–Siegel 근사 정리의 p 진 판을 세워 증명했다.[^1] $d=\deg F$, $a_0$ 을 $x^d$ 의 계수라 하고, $F(x,1)$ 의 근 $\alpha_1,\dots,\alpha_d$ 로 $F$ 를 일차식의 곱으로 쓴다.

$$
F(x,y)=a_0\prod_{i=1}^d(x-\alpha_iy)
$$

해가 무한히 많으면 실수 자리나 어느 $p_j$ 진 자리에서 $x/y$ 가 어떤 근 $\alpha_i$ 에 아주 가까워지는 해가 무한히 나오고, 실수와 p 진 근사 정리가 이를 막는다. 이 증명은 해의 크기에 상계를 주지 않는다.

## 유효성

Coates 는 Baker 의 로그 일차형식 하한과 그 p 진 판으로 해의 크기에 명시적 상계를 주었다.[^2] 직관 절처럼 S-단위 방정식으로 바꾸면 해마다 $\log$ 의 일차형식이 실수 자리나 어느 $p_j$ 진 자리에서 작아지고, 두 하한이 지수 $z_i$ 와 $\max(\vert x\vert,\vert y\vert)$ 를 묶는다.

## 해의 개수

해의 개수는 $F$ 의 차수와 소수의 개수 $s$ 로만 정해지는 수로 위에서 묶이고, 계수의 크기와 소수의 값에 따르지 않는다.[^3] 이 상계는 S-단위 방정식의 해의 개수 상계에서 나온다.

## 계산

Baker 방법의 상계는 너무 커서 그 아래를 모두 대입할 수 없다. Tzanakis 와 de Weger 는 실수 자리와 각 $p_j$ 진 자리의 로그 일차형식을 격자 기저 축소로 다시 근사해 상계를 대입할 수 있는 크기로 줄이고, 남은 범위를 대입하는 알고리즘을 만들었다.[^4]

# 활용

- 이진형식 값의 가장 큰 소인수. 유한성에서 서로소인 $(x,y)$ 가 커질 때 $F(x,y)$ 의 가장 큰 소인수가 무한대로 간다는 것이 따라 나온다. 소인수가 $P$ 이하인 값만 나오는 해는 $P$ 이하 소수 전체를 $p_1,\dots,p_s$ 로 둔 Thue–Mahler 방정식의 해이므로 유한 개다.
- 도체가 주어진 타원곡선의 목록. 정해진 소수들 밖에서 좋은 환원을 갖는 [타원곡선](elliptic-curves.md)을 $\mathbb Q$ 위에서 모두 찾는 문제가 그 소수들에 대한 삼차 이진형식의 Thue–Mahler 방정식 여럿으로 바뀐다.[^5]
- [S-단위 방정식](s-unit-equation.md)의 해 목록. 역으로 $\mathbb Q$ 위의 $u+v=1$ 을 $S=\lbrace\infty,p_1,\dots,p_s\rbrace$ 에서 푸는 것은 $F(x,y)=xy(x+y)$ 꼴의 형식에 대한 같은 꼴의 방정식이다. 이 형식은 기약이 아니어서 정의에서 빠지지만 같은 방법으로 푼다.

[^1]: Kurt Mahler, "Zur Approximation algebraischer Zahlen. I. Über den größten Primteiler binärer Formen", *Mathematische Annalen* 107 (1933), 691–730.
[^2]: John Coates, "An effective p-adic analogue of a theorem of Thue", *Acta Arithmetica* 15 (1969), 279–305.
[^3]: Jan-Hendrik Evertse, "On equations in S-units and the Thue–Mahler equation", *Inventiones Mathematicae* 75 (1984), 561–584.
[^4]: Nikos Tzanakis and Benne M. M. de Weger, "How to explicitly solve a Thue–Mahler equation", *Compositio Mathematica* 84 (1992), 223–288.
[^5]: Michael A. Bennett, Adela Gherga, and Andrew Rechnitzer, "Computing elliptic curves over Q", *Mathematics of Computation* 88 (2019), 1341–1390.

# 연관 문서

## 선수지식

- [Thue 방정식](thue-equation.md)
- [S-단위 방정식](s-unit-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #algebra #field_theory
