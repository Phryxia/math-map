# 데카르트 닫힌 범주

# 개요

**데카르트 닫힌 범주(cartesian closed category)** 는 유한 곱과 지수 대상을 모두 가진 [범주](category.md)다. 두 변수 함수 $f(x,y)$ 는 $x$ 를 받아 함수 $y\mapsto f(x,y)$ 를 내놓는 한 변수 함수로 바꿀 수 있고, 이 바꿈을 커링(currying)이라 한다. 집합과 함수에서는 커링이 늘 되지만, 함수들의 모임 자체가 같은 범주의 대상이 되어야 하므로 아무 범주에서나 되지는 않는다. 데카르트 닫힌 범주는 커링이 되는 범주를 보편 성질로 골라내고, 그런 범주는 단순 타입 lambda calculus 를 해석하는 자리가 된다[^1].

# 직관

$X=\lbrace 1,2\rbrace$, $Y=\lbrace a,b\rbrace$, $Z=\lbrace 0,1\rbrace$ 라 하고 함수 $f:X\times Y\to Z$ 를 다음 표로 정한다.

| | $a$ | $b$ |
|---|---|---|
| $1$ | $0$ | $1$ |
| $2$ | $1$ | $1$ |

표의 각 행은 $Y$ 에서 $Z$ 로 가는 함수다. 행 $1$ 은 $a\mapsto 0$, $b\mapsto 1$ 이고 행 $2$ 는 $a\mapsto 1$, $b\mapsto 1$ 이다. $Y$ 에서 $Z$ 로 가는 함수 전체의 집합을 $Z^Y$ 라 하면, $x$ 에 행 $x$ 를 대응시키는 함수 $g:X\to Z^Y$ 가 생기고 $g(x)(y)=f(x,y)$ 다. 거꾸로 $g$ 가 주어지면 $f(x,y)=g(x)(y)$ 로 $f$ 를 되찾는다.

그래서 $X\times Y\to Z$ 인 함수와 $X\to Z^Y$ 인 함수가 하나씩 짝지어진다. 개수로도 맞다. 앞쪽은 $2^{2\cdot 2}=16$ 개이고, $Z^Y$ 의 원소가 $2^2=4$ 개이므로 뒤쪽은 $4^2=16$ 개다.

$g$ 에서 $f$ 를 되찾을 때 쓴 것은 "함수 $h\in Z^Y$ 와 점 $y$ 를 받아 $h(y)$ 를 내놓는" 함수 $\mathrm{ev}:Z^Y\times Y\to Z$ 하나다. $f(x,y)=\mathrm{ev}(g(x),y)$ 이기 때문이다. 데카르트 닫힌 범주의 정의는 이 $Z^Y$ 와 $\mathrm{ev}$ 를 원소 없이, 사상만으로 적은 것이다.

# 정의

## 지수 대상

범주 $\mathcal C$ 가 두 대상마다 곱 $X\times Y$ 를 가진다고 하자([극한과 쌍대극한](limits-colimits.md)). 사상 $u:X\to X'$ 와 $Y$ 의 항등사상에서 곱의 보편 성질로 얻는 사상을 $u\times\mathrm{id}\_Y:X\times Y\to X'\times Y$ 로 쓴다.

대상 $Y$, $Z$ 의 **지수 대상(exponential object)** 은 대상 $Z^Y$ 와 사상 $\mathrm{ev}:Z^Y\times Y\to Z$ 의 쌍으로, 다음을 만족하는 것이다. 모든 대상 $X$ 와 사상 $f:X\times Y\to Z$ 에 대해 다음 등식을 만족하는 사상 $\lambda f:X\to Z^Y$ 가 하나뿐이다.

$$
\mathrm{ev}\circ(\lambda f\times\mathrm{id}\_Y)=f
$$

$\mathrm{ev}$ 를 평가 사상(evaluation map), $\lambda f$ 를 $f$ 의 커링이라 한다.

## 데카르트 닫힌 범주

범주 $\mathcal C$ 가 다음 세 조건을 만족하면 **데카르트 닫힌 범주** 라 한다[^1].

1. 종대상(terminal object) $1$ 이 있다. 곧 모든 대상 $X$ 에서 $1$ 로 가는 사상이 하나뿐이다.
2. 모든 두 대상 $X$, $Y$ 가 곱 $X\times Y$ 를 가진다.
3. 모든 두 대상 $Y$, $Z$ 가 지수 대상 $Z^Y$ 를 가진다.

처음 두 조건은 합쳐서 유한 곱이 모두 있다는 조건이다. 종대상은 대상이 없는 곱이기 때문이다.

집합과 함수의 범주 $\mathbf{Set}$ 은 데카르트 닫힌 범주다. 조건마다 확인한다.

- 원소가 하나인 집합 $\lbrace\ast\rbrace$ 이 종대상이다. 어느 집합에서나 그리로 가는 함수는 모두를 $\ast$ 로 보내는 것 하나뿐이다.
- 데카르트 곱 $X\times Y$ 와 두 사영이 곱이다.
- $Z^Y$ 를 $Y$ 에서 $Z$ 로 가는 함수 전체, $\mathrm{ev}(h,y)=h(y)$ 로 두고 $\lambda f(x)$ 를 함수 $y\mapsto f(x,y)$ 로 두면 $\mathrm{ev}(\lambda f(x),y)=f(x,y)$ 다. 다른 $k:X\to Z^Y$ 가 같은 등식을 만족하면 모든 $x$, $y$ 에서 $k(x)(y)=f(x,y)$ 이므로 $k=\lambda f$ 다.

## 수반으로 다시 쓰기

$\lambda$ 는 사상 $X\times Y\to Z$ 들과 사상 $X\to Z^Y$ 들 사이의 일대일 대응이다. 이 대응은 $X$ 와 $Z$ 에 대해 자연스러우므로, 조건 3 은 함자 $(-)\times Y$ 가 오른쪽 [수반](adjunctions.md) $(-)^Y$ 를 가진다는 조건과 같다[^1].

$$
\mathrm{Hom}(X\times Y,\thinspace Z)\cong\mathrm{Hom}(X,\thinspace Z^Y)
$$

평가 사상 $\mathrm{ev}$ 는 이 수반의 쌍대단위다.

## 부분순서의 경우

부분순서집합은 $x\le y$ 일 때만 $x$ 에서 $y$ 로 사상이 하나 있는 범주다. 이 범주에서 종대상은 최대원 $1$, 곱 $x\times y$ 는 만남 $x\wedge y$ 다. 지수 대상 $z^y$ 의 조건은 "모든 $x$ 에서 $x\wedge y\le z$ 와 $x\le z^y$ 가 동치" 이고, 이것은 $z^y$ 가 상대 의사보수 $y\to z$ 라는 조건과 같다. 그래서 데카르트 닫힌 부분순서집합은 최대원과 상대 의사보수를 가진 만남 반격자이고, 이음과 최소원까지 있으면 [Heyting 대수](heyting-algebras.md)다. 위상공간의 열린집합 격자가 그 예다[^1].

# 성질

## 예와 반례

데카르트 닫힌 범주의 예는 다음과 같다[^1].

- 유한 집합의 범주, 군 $G$ 가 작용하는 집합의 범주.
- 작은 범주와 함자의 범주 $\mathbf{Cat}$. 지수 대상은 함자 범주다.
- 작은 범주 $\mathcal C$ 위의 전층 범주 $\mathbf{Set}^{\mathcal C^{\mathrm{op}}}$, 단순 집합(simplicial set)과 유향 그래프의 범주.
- 모든 [토포스](topos-theory.md).
- 콤팩트 생성 Hausdorff 공간의 범주.
- 완비 부분순서와 Scott 연속 사상의 범주([영역 이론](domain-theory.md)).

위상공간과 연속사상의 범주 $\mathbf{Top}$ 과 매끄러운 다양체의 범주는 데카르트 닫힌 범주가 아니다. 위상수학에서 함수 공간이 필요할 때 콤팩트 생성 Hausdorff 공간의 범주로 옮겨 가는 것은 이 때문이다[^1].

## 영 대상이 있는 범주

서로 동형이 아닌 두 대상이 있는 범주가 영 대상을 가지면 데카르트 닫힌 범주가 아니다[^1]. 영 대상은 시대상(initial object)이면서 종대상인 대상이다. 아벨 범주, 가군의 범주, 벡터 공간의 범주가 모두 여기에 든다.

이유는 다음과 같다. $(-)\times Y$ 는 왼쪽 수반이므로 쌍대극한을 보존하고, 시대상 $0$ 은 빈 쌍대극한이므로 $0\times Y\cong 0$ 이다. 영 대상이 있으면 $0\cong 1$ 이므로 모든 $Y$ 에 대해 다음이 성립한다.

$$
Y\cong 1\times Y\cong 0\times Y\cong 0
$$

곧 모든 대상이 서로 동형이다. 벡터 공간에서는 곱 대신 텐서곱이 커링을 맡고, 이것은 [모노이드 범주](monoidal-categories.md)의 닫힘이다.

## 지수 법칙

데카르트 닫힌 범주에서는 다음 동형이 성립한다[^1].

$$
(X^Y)^Z\cong(X^Z)^Y,\qquad X^1\cong X
$$

첫째 동형은 [Yoneda lemma](yoneda-lemma.md)로 보인다. 모든 대상 $W$ 에서 수반을 두 번 쓰고 곱의 순서를 바꾸면 다음이 나온다.

$$
\mathrm{Hom}(W,(X^Y)^Z)\cong\mathrm{Hom}(W\times Z\times Y,\thinspace X)\cong\mathrm{Hom}(W,(X^Z)^Y)
$$

이 대응이 $W$ 에 대해 자연스러우므로 두 대상은 동형이다. 둘째는 $W\times 1\cong W$ 에서 같은 방법으로 나온다. $\mathbf{Set}$ 에서 둘째는 원소 하나짜리 집합에서 $X$ 로 가는 함수가 $X$ 의 원소와 같다는 말이다.

## 곱의 분배

데카르트 닫힌 범주에 쌍대곱 $A+B$ 가 있으면, $(-)\times Y$ 가 왼쪽 수반이므로 쌍대곱을 보존한다.

$$
(A+B)\times Y\cong A\times Y+B\times Y
$$

$\mathbf{Set}$ 에서 이것은 서로소 합집합과 데카르트 곱의 분배법칙이다. 영 대상 절의 $0\times Y\cong 0$ 은 이 분배의 빈 쌍대곱 경우다.

# 활용

## 단순 타입 lambda calculus 의 해석

단순 타입 [Lambda calculus](lambda-calculus.md)는 모든 데카르트 닫힌 범주에서 해석된다[^1]. 타입은 대상이 되고, 곱 타입은 곱, 함수 타입 $A\to B$ 는 지수 대상 $B^A$ 가 된다. 자유변수 $x:A$ 를 가진 타입 $B$ 의 항은 사상 $A\to B$ 가 되고, 함수 적용은 $\mathrm{ev}$, lambda 추상은 커링 $\lambda$ 가 된다. 직관주의 논리, 단순 타입 lambda calculus, 데카르트 닫힌 범주를 잇는 이 대응을 Curry–Howard–Lambek 대응이라 하고, [Curry–Howard 대응](curry-howard.md)을 범주 쪽으로 늘린 것이다[^1].

## 대각선 논법

Cantor 정리, Russell 역설, 정지 문제의 대각선 논법은 데카르트 닫힌 범주의 한 정리로 묶인다. 그것이 [Lawvere 고정점 정리](lawvere-fixed-point-theorem.md)다.

[^1]: Cartesian closed category, Wikipedia. https://en.wikipedia.org/wiki/Cartesian_closed_category

# 연관 문서

## 선수지식

- [극한과 쌍대극한](limits-colimits.md)
- [수반](adjunctions.md)

## 더 알아보기

- [Lawvere 고정점 정리](lawvere-fixed-point-theorem.md)

#category_theory #logic #computation
