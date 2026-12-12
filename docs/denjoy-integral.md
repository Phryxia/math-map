# Denjoy 적분

# 개요

**Denjoy 적분(Denjoy integral)** 은 원시함수가 될 수 있는 함수의 꼴을 정해 두고, 그런 원시함수의 양 끝 차로 적분값을 정하는 적분이다. $F(x)=x^2\sin(1/x^2)$ 는 모든 점에서 미분 가능하지만 $0$ 근처에서 너무 크게 오르내려서, $F'$ 은 [Lebesgue 적분](lebesgue-integral.md)으로 적분되지 않는다.

Denjoy 적분은 $\lbrack 0,1\rbrack$ 을 셀 수 있는 개수의 조각으로 나누어, 조각마다 $F$ 가 잘 움직이면 $F$ 를 원시함수로 받아들인다.

# 직관

[유계변동 함수](bounded-variation.md) 문서의 정리에 따르면 $F$ 가 어떤 함수의 Lebesgue 부정적분인 것은 $F$ 가 절대연속인 것과 같다. 절대연속은 짧은 구간들을 아무렇게나 모아도 그 위에서 $F$ 의 변화량의 합이 작다는 조건이다.

$F(x)=x^2\sin(1/x^2)$, $F(0)=0$ 은 $\lbrack 0,1\rbrack$ 에서 절대연속이 아니다. $0$ 근처에서 $F$ 는 $x^2$ 정도의 높이로 끝없이 오르내리고, 오르내림의 횟수가 빨리 늘어 변화량의 합이 무한대다. $1/x\_k^2=\pi/2+k\pi$ 인 점 $x\_k$ 에서 $\sin(1/x\_k^2)=\pm 1$ 이 번갈아 나오므로 $\vert F(x\_k)\vert=x\_k^2$ 이고, 이웃한 두 점의 값 차는 다음 값 이상이다.

$$
x_k^2=\frac{1}{\pi(k+1/2)}
$$

이 값을 $k$ 에 대해 더하면 조화급수처럼 발산한다.

그러나 $\lbrack 1/n,1\rbrack$ 에서는 $F$ 가 절대연속이다. $F'(x)=2x\sin(1/x^2)-(2/x)\cos(1/x^2)$ 이므로 그 구간에서 $\vert F'\vert\le 2+2n$ 이고, 도함수가 유계이면 평균값 정리로 변화량이 구간 길이의 $2+2n$ 배 이하이기 때문이다. 남는 점 $0$ 하나에서는 따질 변화량이 없다. 그래서 $\lbrack 0,1\rbrack=\lbrace 0\rbrace\cup\bigcup_n\lbrack 1/n,1\rbrack$ 의 각 조각에서는 $F$ 가 절대연속처럼 움직인다. 이런 함수를 원시함수로 받아들이면 $\int_0^1 F'=F(1)-F(0)=\sin 1$ 이다.

# 정의

## 진동과 AC∗ 조건

구간 $I$ 에서 $F$ 의 **진동(oscillation)** 은 $\omega(F,I)=\sup\lbrace\vert F(x)-F(y)\vert : x,y\in I\rbrace$ 다.

$E\subset\lbrack a,b\rbrack$ 로 둔다. 모든 $\varepsilon\gt 0$ 에 대해 $\eta\gt 0$ 이 있어, 양 끝점이 $E$ 에 있고 서로 겹치지 않는 구간 $\lbrack c_k,d_k\rbrack$ 들이 $\sum_k(d_k-c_k)\lt\eta$ 이면 $\sum_k\omega(F,\lbrack c_k,d_k\rbrack)\lt\varepsilon$ 일 때, $F$ 가 $E$ 에서 **AC∗(absolutely continuous in the restricted sense)** 라 한다[^1].

각 구간의 진동은 그 구간 위의 전변동 이하이고, 절대연속 함수는 구간 길이의 합이 작으면 전변동의 합도 작다. 그래서 $E=\lbrack a,b\rbrack$ 이면 AC∗ 는 절대연속과 같다. 직관 절의 $F$ 는 $\lbrack 1/n,1\rbrack$ 에서 AC∗ 이고, 한 점 집합 $\lbrace 0\rbrace$ 에서는 양 끝점이 $\lbrace 0\rbrace$ 에 있는 구간의 길이가 $0$ 이라 AC∗ 다.

## ACG∗ 함수

$F$ 가 $\lbrack a,b\rbrack$ 에서 연속이고, $\lbrack a,b\rbrack$ 가 셀 수 있는 개수의 집합 $E_n$ 의 합집합이며 $F$ 가 각 $E_n$ 에서 AC∗ 이면 $F$ 를 **ACG∗(generalized absolutely continuous in the restricted sense)** 함수라 한다[^1]. 직관 절의 $F$ 는 $E_0=\lbrace 0\rbrace$, $E_n=\lbrack 1/n,1\rbrack$ 으로 ACG∗ 다.

## Denjoy 적분

$f:\lbrack a,b\rbrack\to\mathbb R$ 에 대해 ACG∗ 함수 $F$ 가 있어 거의 모든 점에서 $F^\prime=f$ 이면 $f$ 가 **Denjoy 적분 가능** 하다고 하고, $F(b)-F(a)$ 를 $f$ 의 Denjoy 적분으로 둔다[^1][^2].

이 정의는 Denjoy 가 처음 쓴 정의가 아니라 Luzin 의 서술을 따른 것이다. Denjoy 의 원래 정의는 Lebesgue 적분에서 시작해 이상적분을 붙이는 두 조작을 초한 번 되풀이하는 구성이고, 이것을 totalization 이라 한다. 두 정의는 같은 함수를 같은 값으로 적분한다[^2].

# 성질

## 적분값의 유일성

ACG∗ 함수는 거의 모든 점에서 미분 가능하다. ACG∗ 함수 $G$ 가 거의 모든 점에서 $G^\prime=0$ 이면 $G$ 는 상수다[^1]. 두 원시함수 $F_1,F_2$ 의 차에 이것을 쓰면 $F_1(b)-F_1(a)=F_2(b)-F_2(a)$ 이므로 정의의 적분값이 원시함수의 선택에 따르지 않는다.

$G$ 가 상수라는 결론에는 AC∗ 조건이 필요하다. [Cantor 집합](cantor-set.md)의 Cantor 함수는 연속이고 거의 모든 점에서 도함수가 $0$ 이지만 상수가 아니다. 그래서 Cantor 함수는 ACG∗ 가 아니다.

## 모든 도함수의 적분

$F$ 가 $\lbrack a,b\rbrack$ 의 모든 점에서 미분 가능하면 $F$ 는 ACG∗ 이고, 따라서 $F^\prime$ 은 Denjoy 적분 가능하며 적분값은 $F(b)-F(a)$ 다[^1].

증명의 요지. $E_n$ 을 $0\lt\vert y-x\vert\lt 1/n$ 이면 $\vert F(y)-F(x)\vert\le n\vert y-x\vert$ 인 점 $x$ 의 모임으로 둔다. 점 $x$ 에서 미분 가능하면 $x$ 근처의 $y$ 에서 할선 기울기가 $\vert F'(x)\vert+1$ 이하이므로, $n$ 을 그 값보다 크고 $1/n$ 이 그 근처의 폭보다 작게 잡으면 $x\in E_n$ 이다. 그래서 $\bigcup_n E_n=\lbrack a,b\rbrack$ 이다.

$E_n$ 을 길이 $1/n$ 미만의 구간 $J$ 들과 겹쳐 셀 수 있는 개수의 조각 $E_n\cap J$ 로 더 나눈다. 양 끝점 $c,d$ 가 한 조각에 있으면 $\lbrack c,d\rbrack$ 의 모든 점 $x$ 는 $\vert x-c\vert\lt 1/n$ 이므로 $\vert F(x)-F(c)\vert\le n(d-c)$ 다. 그래서 $\omega(F,\lbrack c,d\rbrack)\le 2n(d-c)$ 이고, 정의의 $\eta$ 를 $\varepsilon/(2n)$ 으로 잡으면 진동의 합이 $\varepsilon$ 보다 작아 AC∗ 가 된다.

## Perron 적분과의 동치

$f$ 가 Denjoy 적분 가능한 것과 [Perron 적분](perron-integral.md) 가능한 것은 동치이고, 두 값은 같다[^2]. 그러므로 [Henstock–Kurzweil 적분](henstock-kurzweil-integral.md)과도 같다. Denjoy 적분이 원시함수의 꼴을 정하는 서술적 정의라면, Perron 적분은 위아래에서 조이는 정의이고 Henstock–Kurzweil 적분은 Riemann 합의 정의다.

## 넓은 뜻의 Denjoy 적분

AC∗ 의 진동을 끝점의 차 $\vert F(d_k)-F(c_k)\vert$ 로 바꾼 조건을 AC, 그것으로 만든 함수족을 ACG 라 하고, 도함수 대신 [근사 도함수](approximate-derivative.md)를 쓰면 더 넓은 적분이 나온다. 이것을 넓은 뜻의 Denjoy 적분(wide Denjoy integral) 또는 Khintchine 적분이라 하고, 이 문서의 적분을 좁은 뜻의 Denjoy 적분(restricted Denjoy integral)이라 부른다[^1].

# 활용

- 원시함수 문제. Denjoy 는 모든 점에서 미분 가능한 함수를 그 도함수로부터 복원하는 문제를 풀려고 이 적분을 만들었다[^3]. 도함수가 주어지면 totalization 의 단계를 밟아 원시함수를 구성한다.
- 적분의 비교. Lebesgue, Denjoy, Perron, Henstock–Kurzweil 적분의 포함 관계를 따질 때 Denjoy 적분의 ACG∗ 조건이 기준이 된다. Lebesgue 적분 가능한 것은 원시함수가 $E_1=\lbrack a,b\rbrack$ 하나에서 AC∗ 인 경우다.

[^1]: R. A. Gordon, *The Integrals of Lebesgue, Denjoy, Perron, and Henstock*, Graduate Studies in Mathematics 4, American Mathematical Society, 1994.
[^2]: S. Saks, *Theory of the Integral*, 2nd ed., Monografie Matematyczne 7, Warszawa–Lwów, 1937.
[^3]: A. Denjoy, "Une extension de l'intégrale de M. Lebesgue", Comptes Rendus de l'Académie des Sciences 154 (1912), 859–862.

# 연관 문서

## 선수지식

- [유계변동 함수](bounded-variation.md)
- [Perron 적분](perron-integral.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #measure_theory
