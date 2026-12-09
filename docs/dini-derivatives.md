# Dini 도함수

# 개요

**Dini 도함수(Dini derivatives)** 는 한 점에서 할선 기울기의 극한이 없을 때, 오른쪽과 왼쪽에서 할선 기울기가 다가가는 가장 큰 값과 가장 작은 값을 따로 적은 네 수다. $x\sin(1/x)$ 의 그래프는 $0$ 에서 두 직선 $y=x$ 와 $y=-x$ 사이를 끝없이 오가므로 [미분](derivative.md)계수가 없다. 그래도 할선 기울기가 $-1$ 과 $1$ 사이를 오간다는 정보는 남아 있다.

Dini 도함수는 이런 정보를 네 수로 남겨, 미분 가능하지 않은 함수에서도 증가 여부와 미분 가능한 점의 분포를 따질 수 있게 한다.

# 직관

$f(x)=x\sin(1/x)$, $f(0)=0$ 으로 둔다. $0$ 에서 오른쪽 점 $h$ 까지의 할선 기울기는 다음과 같다.

$$
\frac{f(h)-f(0)}{h}=\sin\frac1h
$$

$h\to 0$ 일 때 이 값은 $-1$ 과 $1$ 사이를 끝없이 오가므로 극한이 없다. 그러나 $h$ 를 줄여 가며 기울기가 다가가는 값 가운데 가장 큰 것은 $1$, 가장 작은 것은 $-1$ 이다. 왼쪽 점 $-h$ 로 할선을 그어도 기울기는 $-\sin(1/h)$ 이고 가장 큰 값과 가장 작은 값이 같은 $1$ 과 $-1$ 이다.

미분계수가 있으면 이 네 값이 모두 같다. 거꾸로 네 값이 모두 같은 유한한 수이면 할선 기울기가 그 수로 다가가므로 미분계수가 있다.

# 정의

함수 $f$ 와 점 $x$ 에서 네 **Dini 도함수** 는 다음과 같이 [상극한과 하극한](limits.md)으로 정의된다[^1].

$$
\begin{aligned}
D^{+}f(x)&=\limsup_{h\to 0^{+}}\frac{f(x+h)-f(x)}{h},\qquad D_{+}f(x)=\liminf_{h\to 0^{+}}\frac{f(x+h)-f(x)}{h}\cr
D^{-}f(x)&=\limsup_{h\to 0^{+}}\frac{f(x)-f(x-h)}{h},\qquad D_{-}f(x)=\liminf_{h\to 0^{+}}\frac{f(x)-f(x-h)}{h}
\end{aligned}
$$

값은 $\pm\infty$ 일 수 있다. 정의에서 $D_{+}f\le D^{+}f$ 와 $D_{-}f\le D^{-}f$ 가 성립한다.

직관 절의 $f(x)=x\sin(1/x)$ 는 $0$ 에서 $D^{+}f=D^{-}f=1$, $D_{+}f=D_{-}f=-1$ 이다. $f$ 가 $x$ 에서 미분 가능한 것은 네 값이 모두 같은 유한한 수인 것과 동치다.

# 성질

## 증가의 판정

$f$ 가 $\lbrack a,b\rbrack$ 에서 연속이고 모든 점에서 $D^{+}f\ge 0$ 이면 $f$ 는 증가한다(감소하지 않는다)[^1]. 미분 가능하지 않은 점이 있어도 쓸 수 있는 [평균값 정리](mean-value-theorem.md)의 대용이다.

증명의 요지. $\varepsilon\gt 0$ 에 대해 $g(x)=f(x)+\varepsilon x$ 는 모든 점에서 $D^{+}g\ge\varepsilon\gt 0$ 이다. $a\le u\lt v\le b$ 에서 $g(v)\lt g(u)$ 라 하고, $g(x)\ge g(u)$ 인 $x\in\lbrack u,v\rbrack$ 의 상한을 $x_0$ 로 둔다. 연속성에서 $g(x_0)\ge g(u)$ 이므로 $x_0\lt v$ 이고, $x_0$ 의 오른쪽에서는 $g\lt g(u)\le g(x_0)$ 이므로 $D^{+}g(x_0)\le 0$ 이 되어 모순이다. $g$ 가 증가하고 $\varepsilon$ 이 임의이므로 $f$ 도 증가한다.

## Denjoy–Young–Saks 정리

Denjoy–Young–Saks 정리(Denjoy–Young–Saks theorem)는 임의의 함수 $f:\mathbb R\to\mathbb R$ 에 대해, Lebesgue [측도](measure.md)로 거의 모든 $x$ 에서 다음 네 경우 가운데 하나가 성립한다는 정리다[^1].

1. $f$ 가 $x$ 에서 미분 가능하다.
2. $D^{+}f=D_{-}f$ 는 유한하고 $D^{-}f=+\infty$, $D_{+}f=-\infty$ 다.
3. $D^{-}f=D_{+}f$ 는 유한하고 $D^{+}f=+\infty$, $D_{-}f=-\infty$ 다.
4. $D^{+}f=D^{-}f=+\infty$ 이고 $D_{+}f=D_{-}f=-\infty$ 다.

$f$ 에 연속성이나 가측성을 가정하지 않는다. 직관 절의 $x\sin(1/x)$ 가 $0$ 에서 보이는 모습, 곧 네 값이 유한하면서 둘씩 다른 모습은 측도 $0$ 인 집합에서만 일어난다.

## 증가함수의 미분 가능성

$f$ 가 증가함수이면 모든 할선 기울기가 $0$ 이상이므로 네 Dini 도함수가 모두 $0$ 이상이다. 그러면 Denjoy–Young–Saks 정리의 2, 3, 4 번은 $-\infty$ 가 있어 일어날 수 없다. 그래서 증가함수는 거의 모든 점에서 미분 가능하다. 이것이 [유계변동 함수](bounded-variation.md)의 미분 가능성에 쓰이는 Lebesgue 정리다.

# 활용

- 단조성 증명. 미분 가능하지 않은 점이 있는 연속함수의 증가를 증가의 판정 절의 정리로 보인다. 같은 정리에서 $D^{+}f$ 가 모든 점에서 $0$ 이면 $f$ 가 상수라는 결론이 나온다.
- 미분 불가능한 함수의 분석. [Weierstrass 함수](weierstrass-function.md)처럼 어디서도 미분 가능하지 않은 함수에서, Denjoy–Young–Saks 정리는 거의 모든 점에서 2, 3, 4 번 경우 가운데 하나가 성립한다는 것이 나온다.
- 일반화된 적분. 도함수가 아닌 Dini 도함수로 원시함수를 정의하면 [Perron 적분](perron-integral.md)이 나오고, 이것은 [Henstock–Kurzweil 적분](henstock-kurzweil-integral.md)과 같은 함수를 같은 값으로 적분한다.

[^1]: S. Saks, *Theory of the Integral*, 2nd ed., Monografie Matematyczne 7, Warszawa–Lwów, 1937, 4 장과 9 장. 네 도함수의 정의는 U. Dini, *Fondamenti per la teorica delle funzioni di variabili reali*, Pisa, 1878.

# 연관 문서

## 선수지식

- [미분](derivative.md)

## 더 알아보기

- [Perron 적분](perron-integral.md)

#analysis #measure_theory
