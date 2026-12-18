# 환

# 개요

**환(ring)** 은 덧셈과 곱셈이 함께 있고 두 연산이 분배법칙으로 묶인 수 체계다. 정수에서는 $6=2\cdot 3$ 처럼 곱으로 쪼갤 수 있지만 $1$ 을 $2$ 로 나눈 값은 정수가 아니다. 다항식도 더하고 곱할 수 있지만 나눌 수는 없다. 환은 나눗셈 없이 덧셈과 곱셈만으로 이런 수 체계의 약수, 소인수분해, 나머지를 다룬다.

# 직관

[군](groups.md)은 연산이 하나인 구조다. 정수, 다항식, [행렬](matrices.md), [합동류](modular-arithmetic.md)는 덧셈과 곱셈 두 연산을 갖고 두 연산이 분배법칙으로 묶인다.

## 나눗셈의 부재

[체](fields.md)는 사칙연산이 전부 되지만 예가 적고, 환은 조건을 낮춰 정수와 다항식을 포함하는 대신 나눗셈을 잃는다. 나눗셈이 없으면 곱이 $0$ 인데 두 인수가 모두 $0$ 이 아닌 영인자가 생기고, 나머지가 남는 나눗셈만 가능하다. 영인자가 없는 가환환이 정역, 소인수분해가 유일한 정역이 UFD(unique factorization domain), 모든 아이디얼이 주 아이디얼인 정역이 PID(principal ideal domain), 나머지 있는 나눗셈이 되는 정역이 [유클리드 정역](euclidean-domains.md)이고, 포함 관계는 체 $\subset$ 유클리드 정역 $\subset$ PID $\subset$ UFD $\subset$ 정역 $\subset$ 가환환이다. 정수는 체를 뺀 넷 모두이고, 행렬환은 가환환도 아니고 영인자도 가진다.

## 아이디얼과 몫환

$6$ 을 법으로 계산하는 것은 $6$ 의 배수 전체를 $0$ 으로 보는 것이다. $0$ 으로 볼 원소들의 집합이 만족해야 하는 조건이 아이디얼이고, 그것으로 나눈 결과가 [몫환](ideals-quotient-rings.md)이다. 군의 정규부분군에 해당하는 것이 환의 아이디얼이다. 원소 대신 아이디얼을 분해하면 정수에서 소수와 소 아이디얼이 일대일 대응하고, 소인수분해가 깨지는 환에서도 아이디얼 수준의 유일 분해가 성립하기도 한다.

# 정의

## 환

**환(ring)** 은 덧셈과 곱셈 두 연산을 갖고 두 연산이 분배법칙으로 묶인 집합이다. 아래에서 환은 단위원을 가진 결합환을 뜻한다. 집합 $R$ 과 두 연산 $+$ , $\cdot$ 가 다음 세 조건을 만족한다.

- $(R,+)$ 는 교환군이다. 항등원은 $0$ , $a$ 의 역원은 $-a$ 다.
- $(R, \cdot)$ 는 결합법칙을 만족하고 단위원 $1$ 을 가진다.
- 아래의 분배법칙이 성립한다.

분배법칙은 다음 두 등식이다.

$$
\begin{gathered}
a(b+c)=ab+ac\cr
(a+b)c=ac+bc
\end{gathered}
$$

곱셈의 교환법칙과 $0$ 아닌 원소의 곱셈 역원은 요구하지 않는다. 곱셈이 교환적이면 **가환환(commutative ring)** 이다. 문헌에 따라 단위원을 요구하지 않는 관례도 있다.

$\mathbb Z$ 는 가환환이다. 실수 성분 $2\times2$ 행렬 전체는 행렬의 덧셈과 곱셈으로 환이지만 가환환이 아니다. 다음 두 곱이 서로 다르기 때문이다.

$$
\begin{gathered}
\begin{pmatrix}0&1\cr 0&0\end{pmatrix}\begin{pmatrix}0&0\cr 1&0\end{pmatrix}=\begin{pmatrix}1&0\cr 0&0\end{pmatrix}\cr
\begin{pmatrix}0&0\cr 1&0\end{pmatrix}\begin{pmatrix}0&1\cr 0&0\end{pmatrix}=\begin{pmatrix}0&0\cr 0&1\end{pmatrix}
\end{gathered}
$$

## 부분 구조와 사상

$R$ 의 부분집합이 두 연산에 닫혀 있고 $1$ 을 포함하며 덧셈 역원을 가지면 **부분환(subring)** 이다. **환 준동형(ring homomorphism)** $f : R \to S$ 는 $f(a+b)=f(a)+f(b)$ , $f(ab)=f(a)f(b)$ , $f(1)=1$ 을 만족하는 함수다. $\mathbb Z$ 는 $\mathbb Q$ 의 부분환이고, $a$ 를 $6$ 으로 나눈 나머지류로 보내는 $\mathbb Z\to\mathbb Z/6\mathbb Z$ 는 환 준동형이다.

## 영인자, 정역, 가역원

| 이름 | 조건 |
|---|---|
| 영인자(zero divisor) | $a \ne 0$ 이고 $ab = 0$ 인 $b \ne 0$ 이 존재 |
| 정역(integral domain) | 가환환이고 $1 \ne 0$ 이며 영인자가 없음 |
| 가역원(unit) | $ab=ba=1$ 인 $b$ 가 존재 |
| 체 | 가환환이고 $0$ 아닌 모든 원소가 가역 |

$\mathbb Z/6\mathbb Z$ 에서 $2\cdot3=0$ 이므로 $2$ 와 $3$ 은 영인자이고, $\mathbb Z$ 는 정역이며 $\mathbb Q$ 는 체다. 가역원 전체를 $R^\times$ 로 쓴다. $\mathbb{Z}^\times = \lbrace 1, -1\rbrace$ 이고 $(\mathbb{Z}/m\mathbb{Z})^\times$ 는 $m$ 과 서로소인 잉여류들의 군이다.

## 아이디얼

$I \subseteq R$ 이 덧셈 부분군이고 임의의 $r \in R$ , $a \in I$ 에 대해 $ra \in I$ , $ar \in I$ 이면 **양쪽 아이디얼(two-sided ideal)** 이다. $\mathbb Z$ 에서 $6$ 의 배수 전체 $6\mathbb Z$ 는 아이디얼이다.

# 성질

## 공리의 직접적 따름정리

모든 환에서 $0a=a0=0$ 이다. 분배법칙에서 다음 등식이 나오므로 덧셈군에서 $a0$ 를 소거하면 된다.

$$
a0=a(0+0)=a0+a0
$$

곱셈에 역원이 없어도 덧셈군의 소거는 가능하다. 같은 방식으로 $(-a)b=-(ab)$ 와 $(-a)(-b)=ab$ 가 나온다. 음수끼리의 곱이 양수인 것은 분배법칙의 따름정리다.

가역원 전체 $R^\times$ 는 곱셈에 대해 군을 이룬다. $1$ 을 포함하는 아이디얼은 $r=r\cdot1$ 로 $R$ 전체이므로, $R$ 이 아닌 아이디얼은 부분환이 아니다.

## 소거의 실패

$\mathbb Z/6\mathbb Z$ 에서 대괄호로 합동류를 적으면 다음 세 식이 성립한다.

$$
\begin{gathered}
[2][3]=[0]\cr
[2][1]=[2][4]\cr
[1]\ne[4]
\end{gathered}
$$

곱이 $0$ 이어도 한 인수가 $0$ 이 아니고, $0$ 아닌 인수를 양변에서 지울 수도 없다. 소거가 가능한 조건은 곱하는 원소가 가역이거나 환이 정역인 것이다. 정역에서 $ab = ac$ 이고 $a \ne 0$ 이면 $a(b-c) = 0$ 에서 $b = c$ 가 나온다.

$m$ 이 소수 $p$ 이면 영인자가 없고 $0$ 을 뺀 전부가 가역이므로 $\mathbb{Z}/p\mathbb{Z}$ 는 체다. 유한 정역이 항상 체라는 정리의 특수한 경우이고, 증명에는 유한성에서 $x \mapsto ax$ 가 단사이면 전사라는 것을 쓴다.

## 특성

$1$ 을 반복해 더해 $0$ 이 되는 최소의 양의 정수가 환의 특성이고, 그런 수가 없으면 특성이 $0$ 이다. $\mathbb{Z}$ 는 특성 $0$ , $\mathbb{Z}/m\mathbb{Z}$ 는 특성 $m$ 이다. 정역의 특성은 $0$ 이거나 소수다. $n = ab$ 로 쪼개지면 $(a \cdot 1)(b \cdot 1) = 0$ 이 되어 영인자가 생기기 때문이다.

특성이 소수 $p$ 인 가환환에서는 다음 등식이 성립한다.

$$
(x+y)^p=x^p+y^p
$$

이항계수 $\binom pk$ 가 $0\lt k\lt p$ 에서 $p$ 로 나누어지기 때문이다. 이 사상이 Frobenius 준동형이고 [유한체](finite-fields.md)와 [Galois 이론](galois-theory.md)에서 쓰인다.

## 준동형과 아이디얼의 대응

환 준동형의 핵 $\ker f=\lbrace a:f(a)=0\rbrace$ 은 아이디얼이고, 역으로 모든 아이디얼은 몫사상의 핵이다. 아이디얼은 군의 정규부분군과 같은 역할을 하고, 제1 동형정리도 다음처럼 같은 형태다.

$$
R/\ker f\thickspace\cong\thickspace\mathrm{im}f
$$

$\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z}$ 의 핵이 $m\mathbb{Z}$ 이고, 다항식환에서 $x$ 에 값을 대입하는 사상의 핵이 $(x - a)$ 다. 뒤의 것에서 $f(a) = 0$ 이면 $f$ 가 $x - a$ 로 나누어진다는 인수정리가 나온다.

# 활용

## 합동방정식의 계산 규칙

$6$ 을 법으로 $2x = 2$ 를 풀 때 양변을 $2$ 로 나누면 해를 잃는다. $2$ 가 가역이 아니기 때문이고, 실제 해는 $x \in \lbrace[1], [4]\rbrace$ 로 둘이다. 나눌 수 있는 조건은 가역성이다.

## 정수와 다항식환의 공통 정리

정수와 [다항식환](polynomial-rings.md) $k[x]$ 는 둘 다 유클리드 정역이므로 나머지 있는 나눗셈, 최대공약수, Bézout 항등식, 유일 분해가 같은 증명으로 성립하고 최대공약수 알고리즘도 같다.

## 가환환의 스펙트럼

가환환 $R$ 의 소 아이디얼 전체에 위상을 주면 스펙트럼이 되고, 다항식환의 아이디얼과 대수적 집합이 대응한다. 이 대응에서 환의 원소는 함수가 되고 몫환은 그 함수를 부분공간으로 제한한 것이 된다. 대수기하가 [소 아이디얼](prime-ideals.md)과 [국소화](localization-rings.md)를 기본 도구로 쓴다.

## 비가환환

행렬환, [군환](group-rings.md), 미분작용소환은 곱셈이 교환적이지 않다. 왼쪽 아이디얼과 오른쪽 아이디얼이 갈라지고 영인자가 흔하다. [가군](modules.md)이 중심 대상이 되고 [군의 표현](group-representations.md)론이 군환 위의 가군론으로 번역된다[^1].

[^1]: Thomas W. Judson, *Abstract Algebra: Theory and Applications*, Rings. 환의 공리와 기본 성질. 본문은 단위원을 추가로 요구하는 관례를 따른다. https://math.libretexts.org/Bookshelves/Abstract_and_Geometric_Algebra/Abstract_Algebra%3A_Theory_and_Applications_%28Judson%29/16%3A_Rings/16.03%3A_Rings

# 연관 문서

## 선수지식

- [군](groups.md)
- [정수의 합동](modular-arithmetic.md)

## 더 알아보기

### 구조

- [아이디얼과 몫환](ideals-quotient-rings.md)
- [체](fields.md)
- [가군](modules.md)

### 구성

- [다항식환](polynomial-rings.md)
- [군환](group-rings.md)

#ring_theory #algebra
