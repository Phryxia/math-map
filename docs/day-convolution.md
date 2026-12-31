# Day 합성곱

# 개요

**Day 합성곱(Day convolution)** 은 [모노이드 범주](monoidal-categories.md) $C$ 에서 집합의 범주로 가는 함자들의 범주 $\lbrack C,\mathbf{Set}\rbrack$ 에, $C$ 의 텐서곱을 따라 만든 텐서곱이다[^1]. 길이 $n$ 인 무언가를 세는 수열 둘을 곱하면 생성함수의 곱, 곧 $\sum_{a+b=n}$ 꼴의 합성곱이 나온다. 이 계산을 수 대신 집합으로 하면 차수가 매겨진 집합들의 텐서곱이 되고, 차수 $n$ 의 자리에 모노이드 범주 $C$ 의 대상을 놓으면 Day 합성곱이 된다. 이 텐서곱 아래에서 모노이드는 $C$ 에서 $\mathbf{Set}$ 로 가는 lax 모노이드 함자(lax monoidal functor)와 같아서, 함자를 다루는 문제를 모노이드를 다루는 문제로 바꿀 수 있다.

# 직관

자연수 $n$ 마다 집합 $F(n)$ 을 하나씩 준 것을 차수가 매겨진 집합이라 하자. 예를 들어 $F(n)$ 을 길이 $n$ 인 이진 문자열의 집합으로 두면 $\vert F(n)\vert=2^n$ 이다. 두 차수 매김 집합 $F$, $G$ 에서 "차수의 합이 $n$ 인 짝" 을 모은다.

$$
(F\star G)(n)=\coprod_{a+b=n}F(a)\times G(b)
$$

원소의 개수를 세면 다음이 나온다.

$$
\vert(F\star G)(n)\vert=\sum_{a+b=n}\vert F(a)\vert\thinspace\vert G(b)\vert
$$

이것은 수열의 합성곱이자 생성함수의 곱이다. $F(n)$ 이 모든 $n$ 에서 한 점이면 $(F\star F)(n)$ 은 $a+b=n$ 인 짝 $(a,b)$ 의 집합이라 원소가 $n+1$ 개다. 생성함수로는 $1/(1-t)$ 의 제곱의 계수다.

이 정의에서 자연수에 대해 쓴 것은 덧셈 $a+b$ 와 단위 $0$ 뿐이다. 그래서 덧셈을 모노이드 범주의 텐서곱 $\otimes$ 로 바꾸면 같은 정의가 된다. 다만 범주에는 사상이 있으므로 $a\otimes b$ 가 $c$ 와 같은 경우를 모으는 대신 $a\otimes b$ 에서 $c$ 로 가는 사상을 모으고, 사상을 따라 같은 것들을 붙여야 한다. 이 붙이기를 해 주는 구성이 [End 와 coend](ends-coends.md)의 coend 다.

# 정의

## 함자의 바깥 곱

$C$ 를 작은 모노이드 범주, $\otimes$ 를 텐서곱, $I$ 를 단위 대상이라 하자. 두 함자 $X,Y\colon C\to\mathbf{Set}$ 의 바깥 곱 $X\boxtimes Y\colon C\times C\to\mathbf{Set}$ 를 $(c_1,c_2)\mapsto X(c_1)\times Y(c_2)$ 로 둔다.

예: $C$ 가 덧셈을 텐서곱으로 둔 이산 범주 $\mathbb N$ 이면 $X\boxtimes Y$ 는 두 차수의 짝 $(a,b)$ 마다 $X(a)\times Y(b)$ 를 준다.

## Day 합성곱

$X$ 와 $Y$ 의 **Day 합성곱** $X\star Y\colon C\to\mathbf{Set}$ 은 다음 coend 다[^1].

$$
(X\star Y)(c)=\int^{(c_1,c_2)\in C\times C}C(c_1\otimes c_2,c)\times X(c_1)\times Y(c_2)
$$

단위는 표현 가능 함자 $C(I,-)$ 다. 같은 것을 [Kan 확장](kan-extensions.md)으로 말하면, $X\star Y$ 는 $X\boxtimes Y$ 를 $\otimes\colon C\times C\to C$ 를 따라 왼쪽 Kan 확장한 것이다[^1].

예: $C$ 가 이산 범주 $\mathbb N$ 이면 $C(c_1+c_2,c)$ 는 $c_1+c_2=c$ 일 때 한 점이고 아니면 공집합이다. 이산 범주의 coend 는 쌍대곱이므로 식이 직관 절의 $\coprod_{a+b=n}F(a)\times G(b)$ 가 된다. 단위 $C(0,-)$ 는 차수 $0$ 에만 한 점이 있는 차수 매김 집합이다. 이산 모노이드에서 원소의 개수를 세면 $\mathbb N$ 값 함수의 보통 합성곱이 나온다[^1].

$\mathbf{Set}$ 대신 극한과 쌍대극한을 모두 갖고 텐서곱이 각 변수에서 쌍대극한을 보존하는 닫힌 대칭 모노이드 범주 $V$ 를 써도 같은 정의가 된다. 이때 $C$ 는 $V$ 위의 [Enriched 범주](enriched-categories.md)로 둔다[^1].

# 성질

## 모노이드 범주가 된다

$(\lbrack C,\mathbf{Set}\rbrack,\star,C(I,-))$ 는 모노이드 범주다[^1]. 결합 동형은 coend 의 Fubini 정리로 두 겹 coend 를 세 겹 coend 로 바꿔 얻고, 그 안에서 $C$ 의 결합 동형을 쓴다. 단위 동형은 co-Yoneda 보조정리로 얻는다. 그 보조정리는 다음과 같다.

$$
\int^{c_1}C(c_1,c')\times X(c_1)\cong X(c')
$$

## 닫힌 구조

이 모노이드 범주는 닫혀 있다. 내부 hom 은 end 로 다음과 같다[^1].

$$
\lbrack X,Y\rbrack(c)=\int_{c_1\in C}\mathbf{Set}\bigl(X(c_1),Y(c\otimes c_1)\bigr)
$$

예: 이산 범주 $\mathbb N$ 에서 end 는 곱이므로 다음과 같다.

$$
\lbrack F,G\rbrack(n)=\prod_m\mathbf{Set}(F(m),G(n+m))
$$

차수 $n$ 의 원소는 차수를 $n$ 만큼 올리는 함수들의 모음이다.

## 모노이드와 lax 모노이드 함자

Day 합성곱에 대한 모노이드 대상은 $C$ 에서 $\mathbf{Set}$ 로 가는 lax 모노이드 함자와 같고, 가환 모노이드는 대칭 lax 모노이드 함자와 같다[^1]. lax 모노이드 함자 $X$ 는 자연변환 $X(c_1)\times X(c_2)\to X(c_1\otimes c_2)$ 와 한 점에서 $X(I)$ 로 가는 함수를 결합과 단위 조건에 맞게 갖춘 함자다. coend 의 보편성으로 $X\star X\to X$ 는 이 자연변환들과 같다.

예: 알파벳 $A$ 위에서 $W(n)$ 을 길이 $n$ 인 낱말의 집합으로 두면, 이어 붙이기 $W(a)\times W(b)\to W(a+b)$ 와 빈 낱말이 $W$ 를 차수 매김 모노이드로 만든다. 이것은 Day 합성곱에 대한 모노이드이자 $(\mathbb N,+)$ 에서 $(\mathbf{Set},\times)$ 로 가는 lax 모노이드 함자다.

## Yoneda 매장

$C^{\mathrm{op}}$ 도 모노이드 범주이므로 준층의 범주 $\lbrack C^{\mathrm{op}},\mathbf{Set}\rbrack$ 에도 Day 합성곱이 있다. 이때 [Yoneda lemma](yoneda-lemma.md)의 Yoneda 매장 $C\to\lbrack C^{\mathrm{op}},\mathbf{Set}\rbrack$ 은 강한 모노이드 함자다[^1]. 표현 가능 함자 둘의 합성곱에 co-Yoneda 보조정리를 두 번 쓰면 $C(-,a)\star C(-,b)\cong C(-,a\otimes b)$ 가 나온다.

# 활용

- 스펙트럼의 smash 곱. 대칭 스펙트럼(symmetric spectra)과 직교 스펙트럼(orthogonal spectra)의 대칭 모노이드 구조인 smash 곱이 Day 합성곱으로 정의된다[^1].
- 기원. Day 합성곱은 B. Day 의 1970 년 논문 "On closed categories of functors" 에서 나왔다. 모노이드가 lax 모노이드 함자와 같다는 것도 이 논문에 어떤 꼴로 적혀 있다[^1].
- 생성함수. 직관 절처럼 이산 모노이드 위의 함자에서 원소의 개수를 세면 합성곱이 나오므로, 수열의 합성곱으로 하던 세기를 집합 사이의 전단사로 바꿔 증명할 수 있다.

[^1]: "Day convolution", nLab, https://ncatlab.org/nlab/show/Day+convolution. 원 논문은 B. Day, "On closed categories of functors", Reports of the Midwest Category Seminar IV, Lecture Notes in Mathematics 137, Springer (1970), 1–38.

# 연관 문서

## 선수지식

- [모노이드 범주](monoidal-categories.md)
- [End 와 coend](ends-coends.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #algebra #algebraic_topology
