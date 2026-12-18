# Artin 환

# 개요

**Artin 환(Artinian ring)** 은 아이디얼을 줄여 가는 과정이 반드시 유한 번에 멈추는 환이다. 정수에서는 $(2)\supsetneq(4)\supsetneq(8)\supsetneq\cdots$ 처럼 아이디얼을 끝없이 줄일 수 있어서 $0$ 이 아닌 가장 작은 아이디얼이 없다. $12$ 로 나눈 나머지의 환 $\mathbb Z/12$ 에서는 같은 사슬이 $(4)$ 에서 멈추고, 가장 작은 아이디얼 $(4)$ 와 $(6)$ 이 있다.

Artin 환에서는 가장 작은 아이디얼이 언제나 있어서, 환을 더 쪼갤 수 없는 몫들의 유한한 사슬로 적고 그 몫의 개수로 환의 크기를 잰다.

# 직관

$\mathbb Z$ 의 아이디얼 $(2)$ 에서 시작해 더 작은 아이디얼로 옮겨 간다. $(2)\supsetneq(4)\supsetneq(8)\supsetneq\cdots$ 은 멈추지 않는다. 어느 $(n)$ 을 골라도 $(2n)$ 이 그보다 작으므로 $\mathbb Z$ 에는 $0$ 이 아닌 가장 작은 아이디얼이 없다.

$\mathbb Z/12$ 에서 같은 일을 한다. $4$ 가 생성하는 아이디얼은 $\lbrace 0,4,8\rbrace$ 이고, $8$ 이 생성하는 아이디얼도 $\lbrace 0,4,8\rbrace$ 이다. 그래서 사슬 $(2)\supsetneq(4)=(8)$ 은 $(4)$ 에서 멈춘다. $\mathbb Z/12$ 의 아이디얼은 $12$ 의 약수 $1,2,3,4,6,12$ 가 생성하는 여섯 개뿐이라 어떤 사슬도 유한 번에 멈춘다.

사슬이 멈추는 곳에 가장 작은 아이디얼 $(4)=\lbrace 0,4,8\rbrace$ 와 $(6)=\lbrace 0,6\rbrace$ 이 있다. 둘 다 자신보다 작은 아이디얼로는 $0$ 만 포함한다. 이 조각들의 원소 개수는 $3$ 과 $2$ 이고, $\mathbb Z/12$ 는 $(1)\supsetneq(2)\supsetneq(6)\supsetneq(0)$ 처럼 개수가 $2,3,2$ 배씩 줄어드는 사슬로 내려간다. 곱 $2\cdot 3\cdot 2=12$ 는 $12$ 의 소인수분해다.

줄여 가는 사슬이 언제나 멈추는 환이 Artin 환이다. 원소가 무한히 많아도 된다. 체 $k$ 위의 $k\lbrack x\rbrack/(x^3)$ 는 $k$ 위 벡터 공간으로 $3$ 차원이고, 아이디얼은 부분공간이므로 사슬이 진부분으로 줄 때마다 차원이 $1$ 이상 준다.

# 정의

## Artin 환

환 $R$ 이 **왼쪽 Artin 환(left Artinian ring)** 이라는 것은 왼쪽 아이디얼에 대해 다음 **내림사슬 조건(descending chain condition)** 이 성립한다는 뜻이다. 왼쪽 아이디얼의 감소열 $I_1\supseteq I_2\supseteq\cdots$ 은 어떤 $n$ 부터 $I_n=I_{n+1}=\cdots$ 이다. 오른쪽 아이디얼로 같은 정의를 하면 오른쪽 Artin 환이고, 가환환에서는 둘이 같아 Artin 환이라 부른다.

직관 절의 $\mathbb Z/12$ 와 $k\lbrack x\rbrack/(x^3)$ 는 Artin 환이고, $\mathbb Z$ 는 Artin 환이 아니다. 체 위의 유한차원 대수는 왼쪽 아이디얼이 부분공간이므로 Artin 환이다. [Jacobson 근기](jacobson-radical.md) 문서의 위삼각 행렬환 $T$ 가 이 경우다.

## Artin 가군

$R$ 위의 [가군](modules.md) $M$ 에 대해 부분가군의 내림사슬 조건으로 같은 정의를 하고, 그런 $M$ 을 **Artin 가군(Artinian module)** 이라 한다. $\mathbb Z$ 가군 $\mathbb Z/12$ 는 Artin 가군이고, $\mathbb Z$ 가군 $\mathbb Z$ 는 아니다.

## 가군의 길이

가군 $M$ 의 사슬 $M=M_0\supsetneq M_1\supsetneq\cdots\supsetneq M_\ell=0$ 에서 몫 $M_{i-1}/M_i$ 가 모두 단순가군이면 이 사슬을 **합성열(composition series)** 이라 하고, $\ell$ 을 $M$ 의 **길이(length)** 라 한다. 길이는 합성열의 선택과 무관하다(Jordan–Hölder 정리, Jordan–Hölder theorem).

직관 절의 사슬 $\mathbb Z/12\supsetneq(2)\supsetneq(6)\supsetneq 0$ 은 몫의 원소 개수가 소수 $2,3,2$ 이므로 합성열이고, $\mathbb Z/12$ 의 길이는 $3$ 이다. $k\lbrack x\rbrack/(x^3)$ 의 길이도 $3$ 이다.

# 성질

## 가환 Artin 환의 소 아이디얼

$R$ 이 가환 Artin 환이면 모든 [소 아이디얼](prime-ideals.md)이 극대 아이디얼이다.

$\mathfrak p$ 가 소 아이디얼이면 $D=R/\mathfrak p$ 는 Artin 정역이다. $0$ 이 아닌 $x\in D$ 에 대해 $(x)\supseteq(x^2)\supseteq\cdots$ 가 멈추므로 $x^n=x^{n+1}y$ 인 $y$ 가 있다. 정역에서 $x^n$ 을 소거하면 $xy=1$ 이므로 $D$ 는 체이고, $\mathfrak p$ 는 극대다. $\mathbb Z/12$ 의 소 아이디얼은 $(2)$ 와 $(3)$ 이고 둘 다 극대다.

## 극대 아이디얼의 개수

가환 Artin 환의 극대 아이디얼은 유한 개다.

극대 아이디얼 유한 개의 교집합들 가운데 가장 작은 것 $\mathfrak m_1\cap\cdots\cap\mathfrak m_n$ 이 내림사슬 조건으로 존재한다. 다른 극대 아이디얼 $\mathfrak m$ 에 대해 $\mathfrak m\cap\mathfrak m_1\cap\cdots\cap\mathfrak m_n$ 도 같아야 하므로 $\mathfrak m\supseteq\mathfrak m_1\cdots\mathfrak m_n$ 이다. $\mathfrak m$ 이 소 아이디얼이라 어떤 $\mathfrak m_i$ 를 포함하고, 둘 다 극대이므로 $\mathfrak m=\mathfrak m_i$ 다.

## 멱영인 근기

$R$ 이 왼쪽 Artin 환이면 Jacobson 근기 $J(R)$ 은 멱영이다. 곧 $J(R)^n=0$ 인 $n$ 이 있다. 증명은 Jacobson 근기 문서의 멱영 아이디얼 절에 있다.

$\mathbb Z/12$ 에서 $J=(2)\cap(3)=(6)$ 이고 $6^2=36\equiv 0$ 이므로 $J^2=0$ 이다. $R/J=\mathbb Z/6$ 은 [중국인의 나머지 정리](chinese-remainder-theorem.md)로 $\mathbb Z/2\times\mathbb Z/3$ 이 되어 [반단순환](semisimple-rings.md)이다.

## Hopkins–Levitzki 정리

Hopkins–Levitzki 정리(Hopkins–Levitzki theorem)에 따라 왼쪽 Artin 환은 왼쪽 [Noether 환](noetherian-rings.md)이다[^1].

증명은 근기의 거듭제곱 사슬로 한다. $J=J(R)$ 이 $J^n=0$ 을 만족하므로 $R\supseteq J\supseteq J^2\supseteq\cdots\supseteq J^n=0$ 이다. 각 몫 $J^i/J^{i+1}$ 은 $J$ 가 $0$ 으로 작용하므로 $R/J$ 가군이고, $R/J$ 가 반단순환이라 반단순가군이다. 반단순가군이 Artin 이면 단순가군 유한 개의 직합이고, 그런 가군은 길이가 유한하다. 길이가 유한한 몫들을 쌓은 $R$ 도 길이가 유한하므로 오름사슬 조건을 만족한다.

$\mathbb Z/12$ 에서 사슬은 $\mathbb Z/12\supseteq(6)\supseteq 0$ 이고, 몫은 길이 $2$ 인 $\mathbb Z/6$ 과 길이 $1$ 인 $(6)\cong\mathbb Z/2$ 다. 합이 길이 $3$ 이다. 역은 성립하지 않는다. $\mathbb Z$ 는 Noether 환이지만 Artin 환이 아니다.

## 가환 Artin 환의 판정

가환환 $R$ 에 대해 다음 두 조건은 서로 동치다(Akizuki 정리, Akizuki's theorem)[^2].

- $R$ 은 Artin 환이다.
- $R$ 은 Noether 환이고 모든 소 아이디얼이 극대다. 곧 [Krull 차원](krull-dimension.md)이 $0$ 이다.

$\mathbb Z$ 는 Noether 환이지만 소 아이디얼 사슬 $0\subsetneq(2)$ 가 있어 Krull 차원이 $1$ 이고, Artin 환이 아니다.

## 국소환의 곱으로 분해하기

가환 Artin 환은 극대 아이디얼이 하나뿐인 Artin 환 유한 개의 곱과 동형이다. 극대 아이디얼이 $\mathfrak m_1,\dots,\mathfrak m_n$ 이면 $(\mathfrak m_1\cdots\mathfrak m_n)^k=0$ 인 $k$ 가 있고, 중국인의 나머지 정리로 다음 분해가 나온다.

$$
R\cong R/\mathfrak m_1^k\times\cdots\times R/\mathfrak m_n^k
$$

$\mathbb Z/12$ 에서는 $\mathbb Z/12\cong\mathbb Z/4\times\mathbb Z/3$ 이다. $\mathbb Z/4$ 의 극대 아이디얼은 $(2)$ 하나이고 $\mathbb Z/3$ 은 체다.

# 활용

- 대수기하. 다항식환을 유한 개의 점에서 자른 몫은 Artin 환이고, 그 길이가 교점의 겹침 수다. 곡선 $y=x^2$ 과 직선 $y=0$ 의 교점에서 $k\lbrack x,y\rbrack/(y-x^2,y)\cong k\lbrack x\rbrack/(x^2)$ 이므로 원점에서 두 번 만난다.
- 유한차원 대수의 표현론. 체 위의 유한차원 대수는 Artin 환이고, 유한생성 가군은 길이가 유한하다. 단순가군은 $A/J(A)$ 의 단순가군과 같고 Wedderburn–Artin 정리로 분류된다. [군환](group-rings.md) $k\lbrack G\rbrack$ 가 이 경우다.
- Noether 환의 국소화. Noether 환 $R$ 과 극소 소 아이디얼 $\mathfrak p$ 에 대해 [국소화](localization-rings.md) $R_{\mathfrak p}$ 는 Krull 차원 $0$ 인 Noether 환이므로 Artin 환이다. 그 길이가 영점 집합 $V(\mathfrak p)$ 를 기약 성분으로 볼 때의 중복도다.

[^1]: C. Hopkins, "Rings with minimal condition for left ideals", Annals of Mathematics 40 (1939), 712–730; J. Levitzki, "On rings which satisfy the minimum condition for the right-hand ideals", Compositio Mathematica 7 (1940), 214–222. 현대적 진술과 증명은 T. Y. Lam, *A First Course in Noncommutative Rings*, 2nd ed., Theorem 4.15.

[^2]: M. Atiyah and I. Macdonald, *Introduction to Commutative Algebra*, Theorem 8.5. 국소 Artin 환의 곱으로 분해하는 정리는 같은 책 Theorem 8.7.

# 연관 문서

## 선수지식

- [Noether 환](noetherian-rings.md)
- [Jacobson 근기](jacobson-radical.md)

## 더 알아보기

- [Krull–Schmidt 정리](krull-schmidt-theorem.md)

#ring_theory #algebra
