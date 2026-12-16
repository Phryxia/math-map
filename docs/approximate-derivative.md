# 근사 도함수

# 개요

**근사 도함수(approximate derivative)** 는 한 점 근처에서 비율이 $0$ 으로 줄어드는 작은 집합을 무시하고 잰 할선 기울기의 극한이다. $0$ 근처의 아주 짧은 구간들 위에서만 값이 $1$ 이고 나머지에서 $0$ 인 함수는 $0$ 에서 연속도 아니고 미분 가능하지도 않다. 그런데 $0$ 에 가까워질수록 그 짧은 구간들이 차지하는 비율이 $0$ 으로 가므로, 거의 모든 점에서 이 함수는 상수 $0$ 처럼 보인다.

근사 도함수는 이런 함수에 미분계수 $0$ 을 주어, 측도로 보아 무시할 수 있는 곳을 빼고 미분을 다룬다.

# 직관

$n=1,2,3,\dots$ 마다 구간 $I_n=\lbrack 2^{-n},2^{-n}+4^{-n}\rbrack$ 을 잡고, $I_n$ 들 위에서 $1$, 나머지에서 $0$ 인 함수를 $f$ 로 둔다. $0$ 의 오른쪽 어디에나 $f=1$ 인 점이 있으므로 $f$ 는 $0$ 에서 연속이 아니다. 할선 기울기 $(f(y)-f(0))/y$ 는 $y\in I_n$ 이면 $1/y$ 이고 나머지에서 $0$ 이라 극한이 없다.

$I_n$ 들이 구간 $\lbrack 0,h\rbrack$ 에서 차지하는 길이를 본다. $2^{-m}\le h$ 인 가장 작은 $m$ 을 잡으면 그 길이는 $n\ge m$ 인 $4^{-n}$ 을 모두 더한 값 정도이고, $4^{-m}$ 은 $h^2$ 정도의 크기다. 그래서 $\lbrack 0,h\rbrack$ 에서 $f=1$ 인 부분의 비율은 $h$ 정도이고, $h\to 0$ 이면 $0$ 으로 간다.

비율이 $0$ 으로 가는 이 부분을 무시하면 남는 점에서는 $f=0$ 이고 할선 기울기도 $0$ 이다. 이렇게 잰 극한이 근사 도함수이고, $f$ 가 $0$ 에서 갖는 근사 도함수는 $0$ 이다.

# 정의

## 밀도

가측집합 $E\subset\mathbb R$ 와 점 $x$ 에 대해 다음 극한이 있으면 그 값을 $x$ 에서 $E$ 의 **밀도(density)** 라 한다.

$$
\lim_{h\to 0^{+}}\frac{\vert E\cap(x-h,x+h)\vert}{2h}
$$

$\vert\cdot\vert$ 는 Lebesgue 측도다. 밀도가 $1$ 인 점을 $E$ 의 **밀도점(point of density)** 이라 한다. 직관 절의 $I_n$ 들을 모두 합친 집합 $E$ 는 $0$ 에서 밀도가 $0$ 이다.

## 근사 극한과 근사 연속

모든 $\varepsilon\gt 0$ 에 대해 $\lbrace y:\vert g(y)-L\vert\ge\varepsilon\rbrace$ 가 $x$ 에서 밀도 $0$ 이면 $L$ 을 $x$ 에서 $g$ 의 **근사 극한(approximate limit)** 이라 하고 $\mathrm{ap}\lim_{y\to x}g(y)=L$ 로 쓴다[^1]. $\mathrm{ap}\lim_{y\to x}f(y)=f(x)$ 이면 $f$ 가 $x$ 에서 **근사 연속(approximately continuous)** 이라 한다.

직관 절의 $f$ 는 $\lbrace y:\vert f(y)\vert\ge\varepsilon\rbrace\subset\lbrace 0\rbrace\cup E$ 가 $0$ 에서 밀도 $0$ 이므로 $0$ 에서 근사 연속이다.

## 근사 도함수

다음 근사 극한이 유한하게 있으면 $f$ 가 $x$ 에서 **근사 미분 가능(approximately differentiable)** 하다고 하고, 그 값을 $f$ 의 근사 도함수 $f_{\mathrm{ap}}^\prime(x)$ 로 쓴다[^1].

$$
f_{\mathrm{ap}}^\prime(x)=\mathrm{ap}\lim_{y\to x}\frac{f(y)-f(x)}{y-x}
$$

직관 절의 $f$ 는 할선 기울기가 $E$ 밖에서 $0$ 이므로 $f_{\mathrm{ap}}^\prime(0)=0$ 이다.

# 성질

## 유일성과 미분

근사 극한은 있으면 하나뿐이다. 서로 다른 두 값 $L_1,L_2$ 가 근사 극한이면 $\varepsilon=\vert L_1-L_2\vert/2$ 에 대한 두 예외 집합이 $x$ 근처를 덮는데, 밀도 $0$ 인 두 집합의 합집합은 밀도가 $0$ 이라 덮을 수 없다.

$f$ 가 $x$ 에서 미분 가능하면 예외 집합이 $x$ 근처에서 비어 있으므로, $f$ 는 근사 미분 가능하고 두 값이 같다. 직관 절의 $f$ 는 그 역이 성립하지 않는 예다.

## Denjoy 정리

가측함수 $f:\mathbb R\to\mathbb R$ 는 거의 모든 점에서 근사 연속이다[^1].

증명은 $\varepsilon\gt 0$ 에 대해 [Lusin 정리](lusin-theorem.md)로 닫힌집합 $K$ 를 잡는 데서 시작한다. $K$ 는 여집합의 측도가 $\varepsilon$ 보다 작고, 그 위에서 $f$ 가 연속이다. [Lebesgue 미분정리](lebesgue-differentiation.md)에 따르면 $K$ 의 거의 모든 점이 $K$ 의 밀도점이다. 그런 점 $x$ 에서 $\vert f(y)-f(x)\vert\ge\eta$ 인 $y$ 는 $x$ 근처에서 $K$ 밖에만 있으므로 밀도 $0$ 인 집합에 든다.

## 유계인 근사 연속 함수의 원시함수

$f$ 가 $\lbrack a,b\rbrack$ 에서 유계이고 모든 점에서 근사 연속이면 $F(x)=\int_a^xf$ 는 모든 점에서 미분 가능하고 $F^\prime=f$ 다[^1]. 근사 연속인 점 $x$ 에서 $f(y)$ 가 $f(x)$ 와 $\varepsilon$ 이상 다른 $y$ 의 비율이 $0$ 으로 간다. 그 $y$ 들에서 생기는 차는 $f$ 가 유계라 일정한 값을 넘지 못하므로 $(F(x+h)-F(x))/h\to f(x)$ 이다.

직관 절의 $f$ 는 $I_n$ 의 끝점에서 근사 연속이 아니다. $I_n$ 위의 값 $1$ 을 끝점에서 $0$ 으로 매끄럽게 줄어드는 높이 $1$ 의 봉우리로 바꾸면, 모든 점에서 근사 연속이고 $0$ 에서 연속이 아닌 유계 함수가 된다. 이 함수는 $0$ 에서 불연속인 도함수다.

## Whitney 정리

가측함수 $f$ 가 거의 모든 점에서 근사 미분 가능한 것은, 모든 $\varepsilon\gt 0$ 에 대해 연속 미분 가능한 함수 $g$ 가 있어 측도가 $\varepsilon$ 보다 작은 집합 밖에서 $f=g$ 인 것과 동치다[^2]. 이 동치를 Whitney 정리(Whitney's theorem)라 한다.

# 활용

- 넓은 뜻의 [Denjoy 적분](denjoy-integral.md). Denjoy 적분의 원시함수 조건을 넓히고 도함수 대신 근사 도함수를 쓰면 Khintchine 적분이 된다.
- Sobolev 함수. [Sobolev 공간](sobolev-spaces.md) $W^{1,1}$ 의 함수는 거의 모든 점에서 근사 미분 가능하고 근사 도함수가 약도함수와 같다[^3]. 고전적인 도함수가 없는 함수에서 기울기를 점마다 다룰 때 쓴다.

[^1]: A. M. Bruckner, *Differentiation of Real Functions*, 2nd ed., CRM Monograph Series 5, American Mathematical Society, 1994.
[^2]: H. Whitney, "On totally differentiable and smooth functions", Pacific Journal of Mathematics 1 (1951), 143–159.
[^3]: L. C. Evans, R. F. Gariepy, *Measure Theory and Fine Properties of Functions*, revised ed., CRC Press, 2015.

# 연관 문서

## 선수지식

- [Lebesgue 미분정리](lebesgue-differentiation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #analysis
