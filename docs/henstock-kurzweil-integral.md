# Henstock–Kurzweil 적분

# 개요

**Henstock–Kurzweil 적분(Henstock–Kurzweil integral)** 은 Riemann 합에서 조각의 폭을 점마다 다르게 허용해 얻는 적분이고, 게이지 적분(gauge integral)이라고도 부른다. [Volterra 함수](volterra-function.md) $V$ 는 모든 점에서 미분 가능하지만 도함수 $V'$ 의 [Riemann 적분](riemann-integral.md)이 정의되지 않아, $\int_0^1 V'=V(1)-V(0)$ 이라는 식을 Riemann 적분으로는 쓸 수 없다.

함숫값이 심하게 흔들리는 점 근처에서는 조각을 아주 가늘게, 나머지에서는 넓게 자르도록 허용하면 이 문제가 사라진다. 그렇게 정의한 적분에서는 미분 가능한 함수의 도함수가 언제나 적분되고 그 값이 양 끝의 차다.

# 직관

$\lbrack 0,1\rbrack$ 에서 유리수에 $1$, 무리수에 $0$ 을 주는 Dirichlet 함수를 본다. Riemann 합은 구간을 같은 폭 이하로 자르고 조각마다 한 점을 골라 그 점의 값에 폭을 곱해 더한다. 폭을 아무리 줄여도 조각마다 유리수를 고를 수 있어 합이 $1$ 이 되고, 무리수를 고르면 $0$ 이 되므로 합이 한 값으로 모이지 않는다.

합을 $1$ 로 끌어올린 것은 유리수를 고른 조각들이다. 유리수는 $q_1,q_2,q_3,\dots$ 으로 줄 세울 수 있으므로, $q_k$ 를 고른 조각은 폭이 $\varepsilon/2^{k+1}$ 보다 작아야 한다고 정한다. 무리수를 고른 조각에는 제한을 두지 않는다.

이 규칙을 지키면 Riemann 합에 남는 것은 유리수를 고른 조각의 폭뿐이다. 한 유리수 $q_k$ 는 많아야 두 조각(그 점을 끝점으로 공유하는 두 조각)에서 골라지므로 합은 다음 값 이하다.

$$
\sum_{k\ge 1}2\cdot\frac{\varepsilon}{2^{k+1}}=\varepsilon
$$

$\varepsilon$ 은 얼마든지 작게 잡을 수 있으므로 합이 $0$ 으로 모인다. 폭의 상한을 상수 하나가 아니라 고른 점의 함수로 주자 Riemann 합으로 Dirichlet 함수의 적분값 $0$ 이 나왔다.

# 정의

$\lbrack a,b\rbrack$ 위에서 양의 값을 갖는 함수 $\delta$ 를 **게이지(gauge)** 라 한다. 분할 $a=x_0\lt x_1\lt\cdots\lt x_n=b$ 와 점 $t_i\in\lbrack x_{i-1},x_i\rbrack$ 의 쌍 $P=\lbrace (t_i,\lbrack x_{i-1},x_i\rbrack)\rbrace$ 를 **표지 분할(tagged partition)** 이라 하고, 모든 $i$ 에 대해 다음이 성립하면 $P$ 가 **$\delta$-세밀(δ-fine)** 하다고 한다.

$$
\lbrack x_{i-1},x_i\rbrack\subset (t_i-\delta(t_i),\thinspace t_i+\delta(t_i))
$$

함수 $f$ 가 $\lbrack a,b\rbrack$ 에서 **Henstock–Kurzweil 적분 가능** 하고 적분값이 $A$ 라는 것은, 모든 $\varepsilon\gt 0$ 에 대해 게이지 $\delta$ 가 있어 모든 $\delta$-세밀한 표지 분할 $P$ 가 다음을 만족한다는 것이다[^1][^2].

$$
\left\vert\sum_{i=1}^n f(t_i)(x_i-x_{i-1})-A\right\vert\lt\varepsilon
$$

$\delta$ 를 상수로만 고르도록 제한하면 Riemann 적분의 정의가 된다. 직관 절의 규칙은 $\delta(q_k)=\varepsilon/2^{k+2}$, 무리수 $t$ 에서 $\delta(t)=1$ 인 게이지다.

# 성질

## Cousin 보조정리

모든 게이지 $\delta$ 에 대해 $\delta$-세밀한 표지 분할이 존재한다. 이것이 Cousin 보조정리(Cousin's lemma)이고, 이 보조정리가 있어야 정의의 조건이 공허하지 않다[^3].

증명의 요지. $\lbrack a,b\rbrack$ 에 $\delta$-세밀한 분할이 없다고 하면 이등분한 두 반 가운데 하나에도 없다. 이등분을 되풀이하면 길이가 $0$ 으로 가는 닫힌 구간의 열이 한 점 $c$ 로 줄어든다. 구간의 길이가 $\delta(c)$ 보다 작아지면 그 구간 전체를 조각 하나로, $c$ 를 표지로 삼은 분할이 $\delta$-세밀하므로 모순이다.

## 모든 도함수의 적분

$F$ 가 $\lbrack a,b\rbrack$ 의 모든 점에서 미분 가능하면 $F'$ 은 Henstock–Kurzweil 적분 가능하고 다음이 성립한다[^3].

$$
\int_a^b F'(t)\thinspace dt=F(b)-F(a)
$$

[미적분학의 기본 정리](fundamental-calculus.md)의 제2 형태에 있던 적분 가능성 가정이 사라진다.

증명의 요지. $\varepsilon\gt 0$ 을 잡는다. 각 점 $t$ 에서 $F$ 가 미분 가능하므로 $\delta(t)$ 를 작게 잡아 $t\in\lbrack u,v\rbrack\subset(t-\delta(t),t+\delta(t))$ 이면 다음이 성립하게 할 수 있다.

$$
\vert F(v)-F(u)-F'(t)(v-u)\vert\le\varepsilon(v-u)
$$

미분 가능성에서 $\delta(t)$ 를 작게 잡으면 $\vert y-t\vert\lt\delta(t)$ 일 때 $\vert F(y)-F(t)-F'(t)(y-t)\vert\le\varepsilon\vert y-t\vert$ 이다. 왼쪽 식을 $t$ 에서 둘로 나누면 다음과 같다.

$$
\begin{aligned}
&F(v)-F(u)-F'(t)(v-u)\cr
&\quad=\bigl(F(v)-F(t)-F'(t)(v-t)\bigr)\cr
&\qquad+\bigl(F(t)-F(u)-F'(t)(t-u)\bigr)
\end{aligned}
$$

두 괄호는 각각 절댓값이 $\varepsilon(v-t)$, $\varepsilon(t-u)$ 이하이므로 합이 $\varepsilon(v-u)$ 이하다.

$\delta$-세밀한 분할에서 이 부등식을 조각마다 더하면 $F(x_i)-F(x_{i-1})$ 의 합이 $F(b)-F(a)$ 로 줄어든다.

$$
\begin{aligned}
&\left\vert F(b)-F(a)-\sum_{i=1}^nF'(t_i)(x_i-x_{i-1})\right\vert\cr
&\quad\le\sum_{i=1}^n\varepsilon(x_i-x_{i-1})=\varepsilon(b-a)
\end{aligned}
$$

그래서 Riemann 합과 $F(b)-F(a)$ 의 차가 $\varepsilon(b-a)$ 이하다.

## Lebesgue 적분과의 관계

$f$ 가 [Lebesgue 적분](lebesgue-integral.md) 가능하면 Henstock–Kurzweil 적분 가능하고 두 적분값이 같다. 거꾸로 $f$ 와 $\vert f\vert$ 가 모두 Henstock–Kurzweil 적분 가능하면 $f$ 는 Lebesgue 적분 가능하다[^3].

두 적분이 다른 예는 다음 함수의 도함수다.

$$
F(x)=x^2\sin\frac{1}{x^2},\qquad F(0)=0
$$

$F$ 는 모든 점에서 미분 가능하다. $x=0$ 에서는 $\vert F(x)/x\vert\le\vert x\vert$ 이므로 $F'(0)=0$ 이고, $x\ne 0$ 에서는 다음과 같다.

$$
F'(x)=2x\sin\frac{1}{x^2}-\frac{2}{x}\cos\frac{1}{x^2}
$$

그래서 $\int_0^1 F'=F(1)-F(0)=\sin 1$ 이다. 첫 항은 유계이므로 $\int_0^1\vert F'\vert$ 이 유한한지는 둘째 항이 정한다. $s=1/x^2$ 로 바꾸면 $dx=-\frac12 s^{-3/2}ds$ 이고 $2/x=2s^{1/2}$ 이므로 다음이 된다.

$$
\int_0^1\frac{2}{x}\left\vert\cos\frac{1}{x^2}\right\vert dx=\int_1^\infty\frac{\vert\cos s\vert}{s}\thinspace ds=\infty
$$

$\vert\cos s\vert$ 의 길이 $\pi$ 인 구간마다의 적분이 $2$ 이므로 마지막 적분은 조화급수처럼 발산한다. 그래서 $\int_0^1\vert F'\vert$ 이 무한대이고 $F'$ 은 Lebesgue 적분 가능하지 않다.

## 이상적분이 필요 없음

Hake 정리(Hake's theorem)에 따르면 모든 $c\lt b$ 에서 $\lbrack a,c\rbrack$ 위의 적분이 있고 $c\to b$ 일 때 그 극한이 있으면 $f$ 는 $\lbrack a,b\rbrack$ 에서 Henstock–Kurzweil 적분 가능하고 적분값이 그 극한이다[^3]. [이상적분](improper-integral.md)으로 따로 정의하던 값이 이 적분 안에 들어간다.

## 수렴 정리

[단조 수렴 정리](monotone-convergence.md)와 [지배 수렴 정리](dominated-convergence.md)가 Henstock–Kurzweil 적분에서도 성립한다. 단, 지배 수렴 정리에서 지배 조건은 $g\le f\_n\le h$ 인 두 적분 가능 함수 $g,h$ 로 준다[^3].

# 활용

- 미분방정식. Kurzweil 은 일반화된 [상미분방정식](ordinary-differential-equations.md)의 해를 다루려고 이 적분을 도입했다[^2]. 우변이 시간에 대해 심하게 흔들리는 방정식의 해의 연속 의존성을 다룬다.
- 교육. 정의가 Riemann 합의 꼴을 유지하면서 Lebesgue 적분보다 넓은 함수를 적분하므로, 측도론 없이 미적분학의 기본 정리를 가정 없이 진술하는 데 쓴다.
- 동치인 적분. [Denjoy 적분](denjoy-integral.md)과 [Perron 적분](perron-integral.md)은 정의가 다르지만 같은 함수를 같은 값으로 적분한다[^3].

[^1]: R. Henstock, "Definitions of Riemann type of the variational integrals", Proceedings of the London Mathematical Society (3) 11 (1961), 402–418.
[^2]: J. Kurzweil, "Generalized ordinary differential equations and continuous dependence on a parameter", Czechoslovak Mathematical Journal 7 (1957), 418–449.
[^3]: R. G. Bartle, *A Modern Theory of Integration*, Graduate Studies in Mathematics 32, American Mathematical Society, 2001.

# 연관 문서

## 선수지식

- [Volterra 함수](volterra-function.md)
- [Lebesgue 적분](lebesgue-integral.md)

## 더 알아보기

- [Perron 적분](perron-integral.md)

#analysis #measure_theory
