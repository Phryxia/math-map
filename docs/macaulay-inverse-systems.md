# Macaulay 역계

# 개요

**Macaulay 역계(Macaulay inverse system)** 는 다항식 하나를 미분 연산자로 소멸시키는 다항식들의 아이디얼로 Artin [Gorenstein 환](gorenstein-rings.md)을 만들고 분류하는 방법이다. 다항식 $XYZ$ 를 $x^2$, $y^2$, $z^2$ 에 해당하는 이계 편미분으로 미분하면 $0$ 이 되고, 이 세 이차식으로 나눈 환은 소클이 $1$ 차원인 Gorenstein 환이다. 역계는 차수 붙은 Artin Gorenstein 몫환을 모두 이런 다항식 하나로 적어, 환의 분류를 다항식의 분류로 바꾼다.

# 직관

$S=k\lbrack x,y,z\rbrack$ 의 원소를 $D=k\lbrack X,Y,Z\rbrack$ 위의 미분 연산자로 쓴다. $x$ 는 $\partial/\partial X$ 로, $y$ 와 $z$ 도 같이 작용한다. 표수는 $0$ 이라 하자.

$F=XYZ$ 를 미분해 $0$ 이 되는 연산자를 찾는다. 이차에서는 $x^2$, $y^2$, $z^2$ 가 $F$ 를 $0$ 으로 보내고, $xy$ 는 $Z$ 를 남긴다. 삼차에서는 $xyz$ 만 $1$ 을 남기고 나머지 단항식은 $0$ 을 남긴다. 그래서 $F$ 를 소멸시키는 연산자의 아이디얼은 $(x^2,y^2,z^2)$ 다.

몫환 $S/(x^2,y^2,z^2)$ 의 차수별 차원은 $1,3,3,1$ 이고, 이것은 $F$ 를 $0,1,2,3$ 번 미분해 얻는 다항식들이 펼치는 공간의 차원과 같다. 차원이 좌우 대칭인 것은 $i$ 번 미분한 것과 $3-i$ 번 미분한 것이 곱해 $F$ 의 계수 하나로 짝을 이루기 때문이다.

# 정의

$S=k\lbrack x_1,\dots,x_n\rbrack$ 이 $D=k\lbrack X_1,\dots,X_n\rbrack$ 에 $x_i\mapsto\partial/\partial X_i$ 로 작용한다고 하자. $s$ 차 동차 다항식 $F\in D$ 에 대해 다음 아이디얼을 $F$ 의 **소멸 아이디얼(annihilator ideal)** 이라 한다.

$$
\mathrm{Ann}(F)=\lbrace g\in S:g\cdot F=0\rbrace
$$

그리고 $A_F=S/\mathrm{Ann}(F)$ 를 $F$ 의 몫환이라 한다. $F$ 를 $A_F$ 의 **역계** 라 한다. 표수가 양수이면 미분 대신 축약(contraction)으로 작용시키고 $D$ 를 나눗셈 거듭제곱 환으로 둔다.

직관 절에서 $F=XYZ$ 이고 $A_F=S/(x^2,y^2,z^2)$ 이다.

# 성질

## Macaulay 정리

Macaulay 정리에 따르면, $A_F$ 는 소클 차수가 $s$ 인 차수 붙은 Artin Gorenstein 환이다. 거꾸로 $S$ 의 차수 붙은 Artin Gorenstein 몫환은 모두 어떤 동차 다항식 $F$ 의 $A_F$ 이고, $F$ 는 상수배를 빼고 하나로 정해진다[^1].

증명은 짝짓기에서 시작한다. $g\in S_i$ 와 $h\in S_{s-i}$ 에 $gh\cdot F\in k$ 를 대응시키는 짝짓기는 $A_F$ 에서 비퇴화다. 그래서 $A_F$ 의 $s$ 차 부분이 $1$ 차원이고, $0$ 이 아닌 동차원마다 곱해서 $s$ 차 부분의 $0$ 이 아닌 원소를 만드는 짝이 있으므로 소클은 $s$ 차 부분뿐이라 $1$ 차원이다. 거꾸로 Gorenstein 몫환의 소클 생성원에 대응하는 $D$ 의 원소가 $F$ 다.

## Hilbert 함수의 대칭

$A_F$ 의 $i$ 차 부분을 $A_{F,i}$ 로 쓰면, 같은 짝짓기로 $\dim A_{F,i}=\dim A_{F,s-i}$ 다. 직관 절의 $1,3,3,1$ 이 그 예다.

## 생성원이 다섯인 예

$F=X^2+Y^2+Z^2$ 이면 $s=2$ 이고, 이차 연산자 가운데 $F$ 를 $0$ 으로 보내는 것은 $xy$, $xz$, $yz$, $x^2-y^2$, $x^2-z^2$ 다. $A_F$ 의 [Hilbert 함수](hilbert-functions.md)는 $1,3,1$ 이고 $\mathrm{Ann}(F)$ 는 생성원이 $5$ 개다. 높이 $3$ 의 Gorenstein 아이디얼의 생성원이 홀수라는 [Buchsbaum–Eisenbud 구조 정리](buchsbaum-eisenbud-structure-theorem.md)와 맞고, 완전교차가 아닌 Gorenstein 환의 예다.

# 활용

- [Waring 계수](waring-rank.md). $F$ 를 일차식의 $s$ 제곱의 합으로 쓰는 최소 개수를 정할 때, $\mathrm{Ann}(F)$ 에 들어 있는 점 집합의 아이디얼을 찾는 문제로 바꾼다. 이 환원의 근거를 Apolarity 보조정리(apolarity lemma)라 한다.
- Gorenstein 환의 분류. 작은 차원의 Artin Gorenstein 환을 $F$ 의 사영변환 류로 분류하고, Hilbert 함수가 될 수 있는 수열을 조사한다.
- 강한 Lefschetz 성질. $A_F$ 에서 일차식 곱의 사상이 최대 계수인지를 $F$ 의 Hessian 행렬식으로 판정한다.

[^1]: F. S. Macaulay, *The Algebraic Theory of Modular Systems*, Cambridge University Press, 1916. 현대적 서술은 A. Iarrobino, V. Kanev, *Power Sums, Gorenstein Algebras, and Determinantal Loci*, Lecture Notes in Mathematics 1721, Springer, 1999, 1 장과 2 장.

# 연관 문서

## 선수지식

- [Gorenstein 환](gorenstein-rings.md)

## 더 알아보기

- [Waring 계수](waring-rank.md)

#ring_theory #algebra #combinatorics
