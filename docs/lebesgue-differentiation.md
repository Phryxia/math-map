# Lebesgue 미분정리

# 개요

**Lebesgue 미분정리(Lebesgue differentiation theorem)** 는 국소 가적분 함수의 작은 공 위 평균이 거의 모든 점에서 그 점의 함숫값으로 수렴한다는 정리다. $f$ 가 연속이면 $\int_a^x f$ 를 미분해 $f(x)$ 를 다시 얻지만, $f$ 가 연속이 아니면 [미적분학의 기본 정리](fundamental-calculus.md)를 쓸 수 없어 평균이 함숫값으로 가는지 알 수 없다. 이 정리는 측도 $0$ 인 예외를 허용하면 연속성 없이도 평균이 함숫값으로 수렴함을 보인다.

# 직관

$f$ 가 연속이면 $F(x)=\int_a^x f$ 의 도함수가 $f(x)$ 다. $f$ 가 연속이 아니면 어떻게 되는지 두 예로 본다.

$f$ 를 $x\ge 0$ 에서 $1$, $x\lt 0$ 에서 $0$ 인 함수라 하자. $F(x)=\int_0^x f$ 는 $x\gt 0$ 에서 $x$, $x\le 0$ 에서 $0$ 이고, $x\ne 0$ 에서는 $F'(x)=f(x)$ 가 성립한다. $x=0$ 에서만 좌우 차분이 $0$ 과 $1$ 로 갈려 미분이 되지 않는다. 예외가 한 점이다.

$f$ 를 유리수에서 $1$, [무리수](irrational-numbers.md)에서 $0$ 인 함수라 하자. [Lebesgue 적분](lebesgue-integral.md)으로 $\int_0^x f=0$ 이므로 $F\equiv 0$ 이고 $F'\equiv 0$ 이다. $f$ 와 $F'$ 는 유리수에서 값이 다르지만 유리수 집합의 측도는 $0$ 이다. 두 예에서 결론이 깨지는 점들의 측도가 모두 $0$ 이다.

차분을 평균으로 바꿔 쓰면 이 현상을 다룰 꼴이 나온다. 차분은 다음 평균과 같다.

$$
\frac{F(x+h)-F(x)}{h}=\frac{1}{h}\int_x^{x+h}f
$$

그래서 $F'(x)=f(x)$ 는 $x$ 주변 짧은 구간에서 $f$ 의 평균이 $f(x)$ 로 가는 것과 같다. 구간을 공으로 바꾸면 차원에 상관없이 쓸 수 있고, 이 꼴로 쓴 결론이 거의 모든 점에서 성립한다.

# 정의

$f\in L^1_{\mathrm{loc}}(\mathbb R^n)$, 곧 $f$ 가 모든 유계 가측집합 위에서 적분가능한 국소 가적분(locally integrable) 함수라 하자. $B_r(x)$ 를 중심 $x$, 반지름 $r$ 인 공, $\vert B_r(x)\vert$ 를 그 Lebesgue 측도라 한다.

점 $x$ 가 $f$ 의 **Lebesgue 점(Lebesgue point)** 이라는 것은 다음 등식이 성립하는 것이다.

$$
\lim_{r\to 0}\frac{1}{\vert B_r(x)\vert}\int_{B_r(x)}\vert f(y)-f(x)\vert\thinspace dy=0
$$

직관 절의 계단함수에서 $x=0$ 은 Lebesgue 점이 아니다. 구간 $(-r,r)$ 위에서 $\vert f(y)-f(0)\vert$ 는 왼쪽 절반에서 $1$, 오른쪽 절반에서 $0$ 이므로 평균이 $r$ 에 상관없이 $1/2$ 이다. $x\ne 0$ 은 $r\lt\vert x\vert$ 이면 평균이 $0$ 이므로 Lebesgue 점이다. 유리수에서 $1$ 인 함수에서는 유리수 $q$ 마다 평균이 $1$ 이고 무리수마다 평균이 $0$ 이므로, Lebesgue 점의 집합이 무리수 전체다.

$f$ 의 [Hardy–Littlewood 극대함수](hardy-littlewood-maximal-function.md)는 다음 함수다.

$$
Mf(x)=\sup_{r\gt 0}\frac{1}{\vert B_r(x)\vert}\int_{B_r(x)}\vert f\vert\thinspace dy
$$

계단함수에서는 $x\ge 0$ 이면 작은 공의 평균이 $1$ 이므로 $Mf(x)=1$ 이다. $x\lt 0$ 이면 공이 $0$ 의 오른쪽으로 $r-\vert x\vert$ 만큼 들어가 평균이 $(r-\vert x\vert)/(2r)$ 이고, 그 상한은 $r\to\infty$ 에서 얻는 $1/2$ 이다.

# 성질

## Vitali 덮개 보조정리

Vitali 덮개 보조정리(Vitali covering lemma)에 따르면 유한 개의 공 $B_1,\dots,B_N$ 에 대해 서로 겹치지 않는 부분족 $B_{i_1},\dots,B_{i_k}$ 가 있어 다음 부등식이 성립한다[^1].

$$
\Bigl\vert\bigcup B_j\Bigr\vert\le 3^n\sum\vert B_{i_l}\vert
$$

합집합은 $j=1$ 부터 $N$ 까지, 합은 $l=1$ 부터 $k$ 까지 걸친다. 반지름이 큰 공부터 고르고 이미 고른 것과 만나는 공을 버리면 된다. 버려진 공은 고른 공의 반지름 이하이므로 그 공을 세 배로 늘린 것에 들어간다.

## 극대함수의 약한 추정

극대함수의 약한 추정(weak-type estimate)은 $f\in L^1(\mathbb R^n)$ 과 $\lambda\gt 0$ 에 대해 성립하는 다음 부등식이다[^1].

$$
\vert\lbrace x:Mf(x)\gt\lambda\rbrace\vert\le\frac{3^n}{\lambda}\Vert f\Vert_1
$$

증명은 $Mf(x)\gt\lambda$ 인 점마다 평균이 $\lambda$ 를 넘는 공 $B$ 를 하나 고르는 데서 시작한다. 그 공의 측도는 $\lambda^{-1}\int_B\vert f\vert$ 이하다. 덮개 보조정리로 겹치지 않는 부분족을 뽑아 더하면 적분들이 겹치지 않으므로 합이 $\Vert f\Vert_1$ 이하다.

## Lebesgue 미분정리

Lebesgue 미분정리에 따르면 $f\in L^1_{\mathrm{loc}}(\mathbb R^n)$ 이면 거의 모든 점이 $f$ 의 Lebesgue 점이다[^1].

증명은 $\Vert f-g\Vert_1$ 이 작은 연속함수 $g$ 를 잡는 데서 시작한다. 콤팩트 지지 [연속함수](continuity.md)가 $L^1$ 에서 조밀하므로 이런 $g$ 가 있다. $g$ 에서는 결론이 모든 점에서 성립한다. 차 $f-g$ 의 평균은 $M(f-g)$ 를 넘지 못하고, $M(f-g)$ 가 $\lambda$ 를 넘는 점의 측도는 약한 추정으로 $\Vert f-g\Vert_1/\lambda$ 의 상수배 이하다. 두 항을 함께 작게 만들면 결론이 깨지는 점들의 측도가 $0$ 으로 간다.

## 따름정리

| 진술 | 내용 |
| --- | --- |
| 미적분학의 기본정리 | $F(x)=\int_a^x f$ 이면 거의 모든 $x$ 에서 $F'(x)=f(x)$ |
| 단조함수의 미분가능성 | 증가함수는 거의 모든 점에서 미분가능하고 도함수가 가적분이다 |
| 밀도점(point of density) | 가측집합 $E$ 의 거의 모든 점에서 $\vert E\cap B_r\vert/\vert B_r\vert\to 1$ |

밀도점 진술은 $f=\mathbf 1_E$ 를 넣은 경우다. 단조함수판은 [유계변동 함수](bounded-variation.md)의 Jordan 분해(Jordan decomposition)와 함께 쓰면 유계변동 함수가 거의 어디서나 미분가능하다는 결론을 준다.

## 복원에 필요한 절대연속성

$F'=f$ 가 거의 어디서나 성립해도 $F(x)-F(a)=\int_a^x F'$ 는 따라오지 않는다. Cantor 함수(Cantor function)는 연속이고 증가하며 거의 모든 점에서 도함수가 $0$ 이지만 $F(1)-F(0)=1$ 이다. 적분으로 복원하려면 절대연속성(absolute continuity)이 필요하고, 그 조건이 [Radon–Nikodym 정리](radon-nikodym.md)가 다루는 측도의 절대연속성과 같은 조건이다.

# 활용

- 유계변동 함수의 도함수. Jordan 분해로 증가함수 둘의 차로 쓴 뒤 각 항에 이 정리를 적용해 거의 어디서나 미분가능성을 얻는다.
- [Rademacher 정리](rademacher-theorem.md). Lipschitz 함수가 거의 어디서나 미분가능하다는 정리다. 그 증명은 방향별 도함수의 존재를 이 정리로 얻은 뒤 선형성을 확인한다.
- Radon–Nikodym 정리의 밀도 해석. 측도의 밀도는 작은 공 위 질량비의 극한이고, 이 정리가 그 극한이 거의 모든 점에서 존재함을 보장한다.
- 근사 항등원(approximate identity)의 수렴. 핵을 좁혀 가며 [합성곱](convolution.md)한 $f\ast\varphi_\varepsilon$ 이 거의 모든 점에서 $f$ 로 수렴한다는 진술이 평균의 수렴을 가중평균으로 넓힌 것이다.

[^1]: E. M. Stein and R. Shakarchi, *Real Analysis*, Princeton University Press, 2005, 3 장. 덮개 보조정리, 극대함수의 약한 추정, 미분정리와 밀도점을 차례로 다룬다.

# 연관 문서

## 선수지식

- [유계변동 함수](bounded-variation.md)

## 더 알아보기

- [근사 도함수](approximate-derivative.md)

#measure_theory #analysis
