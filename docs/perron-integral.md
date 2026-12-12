# Perron 적분

# 개요

**Perron 적분(Perron integral)** 은 원시함수를 위아래에서 조여 정의하는 적분이다. $F$ 가 모든 점에서 미분 가능하면 $\int_a^b F'=F(b)-F(a)$ 로 적분값을 정하고 싶지만, 유리수에서 $1$, 무리수에서 $0$ 인 함수처럼 어떤 함수의 도함수도 아닌 함수에는 이 방법을 쓸 수 없다.

Perron 적분은 도함수가 그 함수 이상인 함수와 이하인 함수를 찾고, 두 쪽의 양 끝 차가 한 값으로 모이면 그 값을 적분값으로 삼는다.

# 직관

$\lbrack 0,1\rbrack$ 에서 유리수에 $1$, 무리수에 $0$ 을 주는 함수 $f$ 를 적분하려고 한다. $f$ 는 두 값 $0$ 과 $1$ 만 갖고 그 사이 값을 건너뛰는데, 도함수는 사이 값을 건너뛰지 못하므로 $F'=f$ 인 $F$ 가 없다.

등식 $F'=f$ 대신 부등식을 쓴다. 기울기가 어디서나 $f$ 이상인 함수 $U$ 를 찾으면 $f$ 의 적분값은 $U(1)-U(0)$ 이하여야 한다. 기울기가 어디서나 $f$ 이하인 함수 $V$ 를 찾으면 적분값은 $V(1)-V(0)$ 이상이어야 한다.

$V=0$ 은 기울기가 $0$ 이므로 아래쪽 함수다. 위쪽 함수는 유리수를 $q_1,q_2,q_3,\dots$ 으로 줄 세워 만든다. $q_k$ 를 가운데 둔 폭 $\varepsilon/2^k$ 의 구간에서 기울기 $1$ 로 오르고 그 밖에서는 평평한 함수를 $U_k$ 로 두고, 이것들을 모두 더한 것을 $U$ 로 둔다. 각 $U_k$ 는 줄지 않으므로 $q_k$ 에서 $U$ 의 할선 기울기는 $U_k$ 의 할선 기울기 $1$ 이상이고, 무리수에서는 $0$ 이상이다.

$U\_k$ 가 오르는 양은 구간 폭 $\varepsilon/2^k$ 이하이므로, $U$ 가 오르는 양은 다음 값 이하다.

$$
\sum_{k\ge 1}\frac{\varepsilon}{2^k}=\varepsilon
$$

그러므로 적분값은 $0$ 과 $\varepsilon$ 사이에 있다. $\varepsilon$ 은 얼마든지 작게 잡을 수 있으므로 적분값은 $0$ 이다. $U$ 는 $q_k$ 의 구간 끝점들에서 미분 가능하지 않으므로, 기울기는 할선 기울기의 하극한으로 잰다.

# 정의

$f:\lbrack a,b\rbrack\to\mathbb R$ 로 둔다. 함수 $U$ 의 점 $x$ 에서의 **아래 도함수(lower derivative)** 와 **위 도함수(upper derivative)** 는 다음과 같다.

$$
\underline{D}U(x)=\liminf_{y\to x}\frac{U(y)-U(x)}{y-x},\qquad \overline{D}U(x)=\limsup_{y\to x}\frac{U(y)-U(x)}{y-x}
$$

[Dini 도함수](dini-derivatives.md)로 쓰면 $\underline{D}U=\min(D_{+}U,D_{-}U)$ 이고 $\overline{D}U=\max(D^{+}U,D^{-}U)$ 다. 끝점에서는 한쪽 극한만 쓴다.

$U(a)=0$ 이고 모든 $x\in\lbrack a,b\rbrack$ 에서 $\underline{D}U(x)\ge f(x)$ 인 함수 $U$ 를 $f$ 의 **위 함수(major function)** 라 한다. $V(a)=0$ 이고 모든 $x$ 에서 $\overline{D}V(x)\le f(x)$ 인 함수 $V$ 를 $f$ 의 **아래 함수(minor function)** 라 한다[^1].

직관 절의 $U$ 에서 $U(0)$ 을 빼면 위 함수가 되고, $V=0$ 은 아래 함수다.

$f$ 가 위 함수와 아래 함수를 하나 이상씩 갖고 다음 두 값이 같은 유한한 수이면 $f$ 가 $\lbrack a,b\rbrack$ 에서 **Perron 적분 가능** 하다고 하고, 그 값을 $f$ 의 Perron 적분으로 둔다[^1][^2].

$$
\inf_U U(b)=\sup_V V(b)
$$

하한은 모든 위 함수에 대해, 상한은 모든 아래 함수에 대해 취한다. 직관 절의 함수는 $\inf_U U(1)\le\varepsilon$ 이 모든 $\varepsilon\gt 0$ 에서 성립하고 $\sup_V V(1)\ge 0$ 이므로, 아래 성질 절의 부등식과 함께 적분값이 $0$ 이다.

# 성질

## 위 함수와 아래 함수의 순서

$U$ 가 위 함수이고 $V$ 가 아래 함수이면 $U(b)\ge V(b)$ 다. 그래서 $\inf_U U(b)\ge\sup_V V(b)$ 가 늘 성립하고, 정의의 등식은 두 값이 만나는 경우다[^1].

증명의 요지. $f$ 가 실숫값이므로 $\underline{D}U\gt -\infty$ 이고 $\overline{D}V\lt +\infty$ 이다. $G=U-V$ 의 할선 기울기는 $U$ 의 할선 기울기에서 $V$ 의 할선 기울기를 뺀 것이고, 차의 하극한은 하극한에서 상극한을 뺀 값 이상이다. 그래서 $G$ 는 모든 점에서 $\underline{D}G\ge\underline{D}U-\overline{D}V\ge f-f=0$ 이다. $\varepsilon\gt 0$ 에 대해 $g(x)=G(x)+\varepsilon x$ 는 $\underline{D}g\ge\varepsilon\gt 0$ 이므로, 각 점 $t$ 에 $\delta(t)\gt 0$ 이 있어 $0\lt\vert y-t\vert\lt\delta(t)$ 이면 $g(y)-g(t)$ 와 $y-t$ 의 부호가 같다.

[Henstock–Kurzweil 적분](henstock-kurzweil-integral.md) 문서의 Cousin 보조정리(Cousin's lemma)로 이 $\delta$ 에 대한 $\delta$-세밀한 표지 분할 $\lbrace (t_i,\lbrack x_{i-1},x_i\rbrack)\rbrace$ 를 잡는다. 조각의 끝점은 $t_i$ 에서 $\delta(t_i)$ 보다 가까우므로 부호 조건에서 $g(x_{i-1})\le g(t_i)\le g(x_i)$ 이다. 그래서 조각마다 $g(x_i)-g(x_{i-1})\ge 0$ 이고, 이것을 모두 더하면 $g(b)-g(a)\ge 0$ 이다. $\varepsilon\to 0$ 으로 보내면 $G(b)\ge G(a)=0$ 이다.

## 모든 도함수의 적분

$F$ 가 $\lbrack a,b\rbrack$ 의 모든 점에서 미분 가능하면 $F'$ 은 Perron 적분 가능하고 적분값은 $F(b)-F(a)$ 다. $F-F(a)$ 는 아래 도함수와 위 도함수가 모두 $F'$ 이므로 위 함수이면서 아래 함수이고, 그래서 $\inf_U U(b)\le F(b)-F(a)\le\sup_V V(b)$ 이다. 앞 절의 부등식과 합치면 세 값이 같다.

[미적분학의 기본 정리](fundamental-calculus.md)의 제2 형태에서 적분 가능성 가정이 빠진다. [Volterra 함수](volterra-function.md)의 도함수처럼 [Riemann 적분](riemann-integral.md) 가능하지 않은 도함수도 이 정리로 적분된다.

## Henstock–Kurzweil 적분과의 동치

$f$ 가 Perron 적분 가능한 것과 Henstock–Kurzweil 적분 가능한 것은 동치이고, 두 적분값은 같다[^2][^3].

Perron 쪽에서 Henstock–Kurzweil 쪽으로 가는 방향의 요지. 적분값을 $A$ 로 두고 $U(b)-A\lt\varepsilon$, $A-V(b)\lt\varepsilon$ 인 위 함수 $U$ 와 아래 함수 $V$ 를 잡는다. 각 점 $t$ 에서 $\underline{D}U(t)\ge f(t)$ 이므로 $\delta(t)$ 를 작게 잡으면 $t\in\lbrack u,v\rbrack\subset(t-\delta(t),t+\delta(t))$ 일 때 다음이 성립한다.

$$
U(v)-U(u)\ge (f(t)-\varepsilon)(v-u),\qquad V(v)-V(u)\le (f(t)+\varepsilon)(v-u)
$$

왼쪽 식은 $\underline{D}U(t)\gt f(t)-\varepsilon$ 이어서 $t$ 근처의 $y$ 에서 $U(y)-U(t)$ 가 $(f(t)-\varepsilon)(y-t)$ 이상이고 부호가 맞기 때문에 나온다. $U(v)-U(u)$ 를 $U(v)-U(t)$ 와 $U(t)-U(u)$ 로 나누어 각각에 쓰면 된다. 오른쪽 식도 같다.

$\delta$-세밀한 표지 분할에서 왼쪽 식을 조각마다 더하면, $U(a)=0$ 이므로 좌변의 합이 $U(b)$ 가 된다.

$$
\begin{aligned}
U(b)&\ge\sum_{i=1}^n(f(t_i)-\varepsilon)(x_i-x_{i-1})\cr
&=S-\varepsilon(b-a)
\end{aligned}
$$

여기서 $S$ 는 Riemann 합이다. 오른쪽 식에서 같은 방법으로 $V(b)\le S+\varepsilon(b-a)$ 가 나온다. 둘을 합치면 $V(b)-\varepsilon(b-a)\le S\le U(b)+\varepsilon(b-a)$ 이고, $U(b)$ 와 $V(b)$ 가 $A$ 에서 $\varepsilon$ 보다 가까우므로 $\vert S-A\vert\lt\varepsilon(1+b-a)$ 이다.

반대 방향은 위 함수를 Riemann 합으로 만든다. Henstock–Kurzweil 적분의 정의에서 $\varepsilon$ 에 대한 게이지 $\delta$ 를 잡고, $U(x)$ 를 $\lbrack a,x\rbrack$ 의 $\delta$-세밀한 표지 분할에 대한 Riemann 합의 상한으로 둔다. $\vert y-x\vert\lt\delta(x)$ 이면 $\lbrack a,\min(x,y)\rbrack$ 의 분할에 조각 $(x,\lbrack\min(x,y),\max(x,y)\rbrack)$ 를 붙일 수 있으므로 $\underline{D}U(x)\ge f(x)$ 이고, $U(b)\le A+\varepsilon$ 이다. 아래 함수는 하한으로 같게 만든다[^3].

## Lebesgue 적분과의 관계

앞 절의 동치와 Henstock–Kurzweil 적분의 성질에서, [Lebesgue 적분](lebesgue-integral.md) 가능한 함수는 Perron 적분 가능하고 두 값이 같다. $f$ 와 $\vert f\vert$ 가 모두 Perron 적분 가능하면 $f$ 는 Lebesgue 적분 가능하다[^3].

[Denjoy 적분](denjoy-integral.md)도 같은 함수를 같은 값으로 적분한다. Denjoy 적분은 Lebesgue 적분에서 시작해 초한 귀납으로 적분 가능한 함수를 넓혀 가는 정의이고, Perron 적분과 같다는 것은 Hake, Alexandroff, Looman 이 증명했다[^1].

# 활용

- 원시함수의 복원. 모든 점에서 미분 가능한 함수는 도함수의 Perron 적분으로 복원된다. 모든 도함수 정리의 증명은 위 함수와 아래 함수의 정의만 쓴다.
- Henstock–Kurzweil 적분의 성질. 두 적분이 같으므로 한쪽에서 보인 성질이 다른 쪽으로 옮겨진다. Kurzweil 은 일반화된 [상미분방정식](ordinary-differential-equations.md)을 다루려고 Perron 적분을 Riemann 합의 꼴로 다시 정의했다[^4].
- 위아래에서 조이는 수. 위 함수 전체의 하한과 아래 함수 전체의 상한을 맞추는 방법은 [Dirichlet 문제](dirichlet-problem.md)의 Perron 해와 같은 꼴이다. 거기서는 기울기 부등식 대신 평균값 부등식을 만족하는 함수들을 모은다.

[^1]: S. Saks, *Theory of the Integral*, 2nd ed., Monografie Matematyczne 7, Warszawa–Lwów, 1937. 원래 정의는 O. Perron, "Über den Integralbegriff", Sitzungsberichte der Heidelberger Akademie der Wissenschaften, Math.-naturwiss. Klasse, Abt. A, 16 (1914).
[^2]: R. A. Gordon, *The Integrals of Lebesgue, Denjoy, Perron, and Henstock*, Graduate Studies in Mathematics 4, American Mathematical Society, 1994.
[^3]: R. G. Bartle, *A Modern Theory of Integration*, Graduate Studies in Mathematics 32, American Mathematical Society, 2001.
[^4]: J. Kurzweil, "Generalized ordinary differential equations and continuous dependence on a parameter", Czechoslovak Mathematical Journal 7 (1957), 418–449.

# 연관 문서

## 선수지식

- [Dini 도함수](dini-derivatives.md)
- [Henstock–Kurzweil 적분](henstock-kurzweil-integral.md)

## 더 알아보기

- [Denjoy 적분](denjoy-integral.md)

#analysis #measure_theory
