# 공식의 수축 지수

# 개요

**수축 지수(shrinkage exponent)** 는 De Morgan 공식의 변수 일부를 무작위 상수로 고정할 때 공식의 잎 수가 얼마나 빨리 줄어드는지를 지수로 적은 값이다. 변수 $n$ 개의 공식에서 변수를 하나씩 $0$ 이나 $1$ 로 고정하면 고정한 변수의 잎이 사라지고, 그 잎과 붙어 있던 부분공식도 함께 사라질 수 있다.

남은 공식이 작아지는 비율이 크면, 고정한 뒤에도 어려운 함수는 처음부터 큰 공식이 필요하다. 이 논법으로 [Khrapchenko 하한](khrapchenko-bound.md)의 $n^2$ 보다 큰 공식 크기 하한이 나온다.

# 직관

공식 $(x_1\wedge\neg x_2)\vee(\neg x_1\wedge x_2)$ 는 두 비트의 패리티이고 잎이 넷이다. $x_1=1$ 로 고정하면 $(1\wedge\neg x_2)\vee(0\wedge x_2)$ 가 되고, 둘째 괄호는 상수 $0$ 이라 통째로 사라진다. 남은 공식 $\neg x_2$ 는 잎이 하나다.

$x_1$ 의 잎 두 개가 사라졌고, $0$ 이 된 잎과 AND 로 묶인 $x_2$ 의 잎 하나도 사라졌다. 변수 하나를 고정하면 그 변수의 잎만큼보다 더 많은 잎이 사라진다. 여러 변수를 무작위로 고정하면 이 효과가 쌓여, 남은 변수의 비율 $p$ 에 대해 잎 수가 $p$ 보다 빠르게 준다.

# 정의

## 무작위 제한

변수 $x_1,\dots,x_n$ 마다 독립적으로, 확률 $p$ 로 변수로 남기고 확률 $(1-p)/2$ 씩 $0$ 이나 $1$ 로 고정하는 사상 $\rho$ 를 **무작위 제한(random restriction)** 이라 하고, 그 분포를 $\mathcal R_p$ 로 쓴다. 공식 $F$ 에 $\rho$ 를 적용해 상수를 정리한 공식을 $F\vert\_\rho$ 로 쓴다. 직관 절의 고정은 $x_1=1$, $x_2$ 를 남긴 제한이다.

## 수축 지수

$L(F)$ 를 공식 $F$ 의 잎 수라 한다. 상수 $c$ 가 있어 모든 공식 $F$ 와 모든 $p$ 에 대해 다음을 만족하는 $\gamma$ 들의 상한을 De Morgan 공식의 수축 지수 $\Gamma$ 라 한다.

$$
\mathbb E\_{\rho\sim\mathcal R\_p}\big\lbrack L(F\vert\_\rho)\big\rbrack\le c\big(p^\gamma L(F)+1\big)
$$

잎마다 그 변수가 남을 확률이 $p$ 이므로 $\gamma=1$ 은 항상 만족한다.

# 성질

## Subbotovskaya 의 지수

$\Gamma\ge 3/2$ 다[^1]. 변수 하나를 고르게 골라 무작위 상수로 고정하면 기대 잎 수가 $(1-1/n)^{3/2}$ 배 이하가 된다. 고른 변수의 잎은 기댓값으로 $L/n$ 개이고, 각 잎은 확률 $1/2$ 로 그 잎과 게이트를 공유하는 형제 부분공식까지 지운다. 그래서 기댓값으로 $\tfrac32 L/n$ 개 이상의 잎이 사라지고, 이것을 되풀이하면 지수 $3/2$ 가 나온다.

## Håstad 의 지수

$\Gamma=2$ 다. J. Håstad 는 로그 인수를 무시하면 기대 잎 수가 $p^2L(F)$ 이하임을 증명했다[^2]. 패리티의 공식이 $L=n^2$ 이고 제한 뒤에도 남은 변수 $pn$ 개의 패리티이므로 잎이 $(pn)^2=p^2n^2$ 개 이상이라, 지수는 $2$ 보다 클 수 없다.

## 패리티의 하한

$n$ 비트 패리티의 공식 $F$ 에 $p=C/n$ 인 무작위 제한을 적용한다. 남은 함수는 $pn$ 개 정도의 변수의 패리티이고 Khrapchenko 하한으로 잎이 그 제곱 이상이다. 기댓값을 비교하면 $p^\gamma L(F)\gtrsim(pn)^2$ 이고, $L(F)\gtrsim n^{\gamma}$ 가 나온다. 지수 $3/2$ 로는 $n^{3/2}$ 이 나오고, 지수 $2$ 에서 Khrapchenko 하한 $n^2$ 과 같아진다.

## Andreev 함수

$n=2^k+km$ 비트를 받는 **Andreev 함수(Andreev's function)** 는 앞 $2^k$ 비트를 $k$ 변수 함수 $g$ 의 진리표로 읽고, 뒤 $km$ 비트를 길이 $m$ 인 $k$ 묶음으로 나눠 묶음마다 패리티를 낸 뒤 $g$ 에 넣는다.

$$
A(g,y\_1,\dots,y\_k)=g\big(\oplus y\_1,\dots,\oplus y\_k\big)
$$

$g$ 를 공식 크기가 $2^k/\log k$ 정도인 함수로 고정하고, 묶음마다 변수가 하나 이상 남도록 $p\approx(2\ln k)/m$ 인 제한을 적용한다. 남은 함수가 $g$ 를 포함하므로 $p^\Gamma L(A)\gtrsim 2^k/\log k$ 이고, $2^k\approx km\approx n/2$ 로 두면 $L(A)\ge n^{1+\Gamma-o(1)}$ 이다. $\Gamma=2$ 에서 $n^{3-o(1)}$ 이 나온다[^2].

# 활용

- 명시적인 함수의 De Morgan 공식 크기 하한. Andreev 함수의 $n^{3-o(1)}$ 이 이 방법으로 나온다.
- 상수 깊이 회로의 [Håstad 스위칭 보조정리](switching-lemma.md)와 같은 무작위 제한을 쓴다. 스위칭 보조정리는 깊이를 줄이고, 수축 지수는 공식의 잎 수를 줄인다.

[^1]: B. A. Subbotovskaya, "Realizations of linear functions by formulas using +, ·, −", Soviet Mathematics Doklady 2 (1961), 110–112.
[^2]: J. Håstad, "The shrinkage exponent of de Morgan formulas is 2", SIAM Journal on Computing 27 (1998), 48–64.

# 연관 문서

## 선수지식

- [Khrapchenko 하한](khrapchenko-bound.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #probability
