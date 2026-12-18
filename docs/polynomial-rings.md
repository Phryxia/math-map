# 다항식환

# 개요

**다항식환(polynomial ring)** 은 계수를 정해 둔 다항식 전체를 덧셈과 곱셈으로 묶은 환이다. 유리수 계수에서 $x^4-1$ 은 $(x-1)(x+1)(x^2+1)$ 로 쪼개지지만 $x^2-2$ 는 더 쪼개지지 않는다. 다항식환은 정수의 나눗셈과 소인수분해를 다항식으로 옮겨, 이런 인수분해와 근의 문제를 나머지 계산으로 다룬다.

# 직관

정수의 나눗셈 $7=2\cdot3+1$ 에서 나머지 $1$ 은 제수 $3$ 보다 작다. 다항식에서는 차수가 정수의 절댓값에 대응한다. 나머지의 차수가 제수의 차수보다 작아지는 것이 "나머지가 제수보다 작다"에 대응하고, 정수의 나눗셈 정리와 유일분해가 같은 형태로 따라온다.

정수의 소인수분해처럼 다항식도 다음처럼 쪼개진다.

$$
x^3-1=(x-1)(x^2+x+1)
$$

반면 $x^3+x+1$ 은 $\mathbb F_2$ 위에서 기약이다. $0$ 과 $1$ 을 넣으면 둘 다 $1$ 이 나와 근이 없고, 3차식이 쪼개지면 1차 인수가 있어야 하기 때문이다.

기약성은 계수체에 의존한다. $x^2+1$ 은 $\mathbb{R}$ 위에서 기약이지만 $\mathbb{C}$ 위에서는 $(x+i)(x-i)$ 로 쪼개지고, $\mathbb F_2$ 위에서는 $(x+1)^2$ 이 된다. 인수분해는 다항식과 체의 쌍에 대한 성질이다.

# 정의

$R$ 를 항등원 있는 가환환이라 하자. $R$ 위 한 변수 다항식환 $R[x]$ 는 유한개만 $0$ 이 아닌 계수열 $(a_0,a_1,\dots)$ 의 집합에 통상의 덧셈과 [합성곱](convolution.md) 곱셈을 준 환이다. 계수열을 $a_ix^i$ 들의 합으로 적으면, 곱은 다음 식이다.

$$
\Big(\sum a_ix^i\Big)\Big(\sum b_jx^j\Big)=\sum c_kx^k
$$

여기서 $c_k$ 는 $i+j=k$ 인 모든 $a_ib_j$ 의 합이다.

$\mathbb Z\lbrack x\rbrack$ 에서 $(x+1)(x-1)=x^2-1$ 이다. $\mathbb Z/4\mathbb Z$ 계수에서는 $4=0$ 이므로 다음 등식이 성립한다.

$$
(2x+1)(2x+1)=4x^2+4x+1=1
$$

$0$ 이 아닌 다항식 $f$ 의 **차수(degree)** $\deg f$ 는 $0$ 이 아닌 계수 가운데 가장 높은 지수이고, 그 계수를 **최고차 계수(leading coefficient)** 라 한다. 최고차 계수가 $1$ 인 다항식을 **일계수(monic)** 다항식이라 한다. $0$ 다항식의 차수는 정의하지 않거나 음의 무한으로 둔다. $x^2-1$ 은 차수 $2$ 인 일계수 다항식이고, $\mathbb Z/4\mathbb Z$ 계수의 $2x+1$ 은 차수 $1$ 이고 최고차 계수가 $2$ 다.

[체](fields.md) $k$ 위의 $0$ 이 아닌 다항식 $f$ 가 **기약(irreducible)** 이라는 것은 $\deg f \ge 1$ 이고, $f=gh$ 로 쓰면 $g$ 또는 $h$ 가 상수라는 뜻이다. $x^2+1$ 은 $\mathbb R$ 위에서 기약이고, $x^2-1=(x+1)(x-1)$ 은 기약이 아니다.

원소 $a$ 가 $f$ 의 **근(root)** 이라는 것은 $f(a)=0$ 을 뜻한다. 여기서 $f(a)$ 는 계수를 그대로 두고 $x$ 에 $a$ 를 대입한 값이다. $1$ 과 $-1$ 은 $x^2-1$ 의 근이고, $x^2+1$ 은 $\mathbb R$ 에 근이 없다.

# 성질

## 나눗셈 정리

$k$ 가 체이고 $f,g \in k[x]$ 이며 $g \ne 0$ 이면 다음 등식을 만족하고 $r=0$ 이거나 $\deg r\lt\deg g$ 인 $q,r$ 가 유일하게 존재한다[^1].

$$
f=qg+r
$$

증명은 차수에 관한 귀납이다. $\deg f \lt\deg g$ 면 $q=0$ 이고 $r=f$ 다. 그렇지 않으면 $f$ 에서 두 최고차 계수의 비와 $x^{\deg f - \deg g}$ 와 $g$ 의 곱을 빼 차수를 내리고 귀납한다. $g$ 의 최고차 계수로 나누는 단계에서 $k$ 가 체라는 조건이 쓰인다.

계수환이 체가 아니면 정리가 깨진다. $\mathbb{Z}[x]$ 에서 $x$ 를 $2x$ 로 나눌 수 없다.

## 유클리드 정역과 유일분해

차수를 크기 함수로 쓰면 $k[x]$ 는 [유클리드 정역](euclidean-domains.md)이고, 모든 유클리드 정역은 주 아이디얼 정역이며 유일분해 정역(unique factorization domain, UFD)이다[^2]. $k[x]$ 의 $0$ 이 아닌 모든 비단위 다항식은 기약다항식들의 곱으로 쓰이고, 그 분해는 순서와 $0$ 이 아닌 상수배를 무시하면 유일하다. 곧 $f$ 는 $c\in k^{\times}$ 와 일계수 기약다항식 $p_i$ 로 다음 꼴로 쓰인다.

$$
f=c\thinspace p_1^{e_1}\cdots p_m^{e_m}
$$

주 아이디얼 정역이라는 것은 다음처럼 보인다. [아이디얼](ideals-quotient-rings.md) $I$ 가 $0$ 이 아니면 $I$ 에서 차수가 최소인 원소 $g$ 를 잡는다. 임의의 $f\in I$ 를 $g$ 로 나누면 나머지 $r=f-qg$ 가 $I$ 에 속하고 차수가 $g$ 보다 작으므로 $r=0$ 이다. 즉 $I=(g)$ 다.

## 근과 인수 정리

$f$ 를 $x-a$ 로 나누면 나머지는 상수이고, $x=a$ 를 대입하면 그 상수가 $f(a)$ 다. 곧 다음 등식이 성립한다.

$$
f(x)=(x-a)q(x)+f(a)
$$

$a$ 가 $f$ 의 근인 것과 $x-a$ 가 $f$ 를 나누는 것이 동치다. 귀납하면 체 위의 $0$ 이 아닌 차수 $n$ 다항식은 근을 최대 $n$ 개 가진다. 이 개수 제한은 계수환이 정역일 때만 성립한다. $\mathbb{Z}/8\mathbb{Z}$ 위에서 $x^2-1$ 은 근이 $1,3,5,7$ 로 네 개다.

$\deg f$ 가 $2$ 또는 $3$ 인 $k[x]$ 의 다항식은 기약성과 근의 부재가 동치다. 인수분해하면 반드시 1차 인수가 나오기 때문이다. 4차 이상에서는 성립하지 않는다. 예를 들어 다음 다항식은 $\mathbb{Q}$ 위에서 근이 없지만 기약이 아니다.

$$
x^4+2x^2+1=(x^2+1)^2
$$

## 기약다항식과 극대 아이디얼

$k[x]$ 는 주 아이디얼 정역이므로, $0$ 이 아닌 $(f)$ 가 [극대 아이디얼](prime-ideals.md)인 것과 $f$ 가 기약인 것이 동치다. 그래서 $f$ 가 기약인 것과 $k[x]/(f)$ 가 체인 것도 동치다.

몫체에서 $x$ 의 동치류는 $f$ 의 근이 된다. $\mathbb F_2[x]/(x^2+x+1)$ 은 원소 4개인 체이고, $\mathbb{R}[x]/(x^2+1)$ 은 $\mathbb{C}$ 와 동형이다.

## 기약성 판정

- $\mathbb{Q}[x]$ : Gauss 의 보조정리로 $\mathbb{Z}[x]$ 의 기약성과 동치다. [Eisenstein 판정법](eisenstein-criterion.md), 소수 $p$ 로 환원해 $\mathbb F_p[x]$ 에서 기약성을 보는 방법을 쓴다.
- [유리근 정리](rational-root-theorem.md): 정수계수 다항식의 유리근 $b/c$ 는 $b$ 가 상수항을, $c$ 가 최고차 계수를 나눈다.
- $\mathbb{C}[x]$ : [대수학의 기본정리](fundamental-theorem-of-algebra.md)로 기약다항식은 1차뿐이다. $\mathbb{R}[x]$ 에서는 1차와 판별식이 음인 2차뿐이다.

# 활용

## 체의 구성

기약다항식으로 몫을 취하는 절차가 [체의 확대](field-extensions.md)의 단순 확대이며, [유한체](finite-fields.md)는 $\mathbb F_p[x]$ 를 차수 $n$ 의 기약다항식으로 나눈 몫으로 구성된다. 최소다항식(minimal polynomial)은 확대체 원소를 소멸시키는 일계수 다항식 중 차수가 최소인 것으로, 기약이며 그 원소를 소멸시키는 모든 다항식을 나눈다.

## 선형대수와 이어지는 점

정사각행렬 $A$ 에 대해 특성다항식과 [최소다항식](minimal-polynomial.md)은 $k[x]$ 의 원소이며, $k[x]$ 의 유일분해가 [Jordan 표준형](jordan-canonical-form.md)과 [고윳값](eigenvalues.md) 중복도 이론의 기초를 준다. [선형사상](linear-maps.md)을 $k[x]$ 가군 구조로 보는 관점이 그 형식화다.

[^1]: UC Irvine Math 120B, "Rings of Polynomials". 체 위 다항식환의 나눗셈 알고리즘과 인수 정리를 다룬다. https://www.math.uci.edu/~ndonalds/math120b/2poly.pdf

[^2]: R. Woodroofe, "Polynomial rings and unique factorization domains". 유클리드 정역이 주 아이디얼 정역(principal ideal domain, PID)이고 UFD 라는 것과 k[x] 의 유일분해를 다룬다. https://osebje.famnit.upr.si/~russ.woodroofe/wustl-notes/ufds.pdf

# 연관 문서

## 선수지식

- [환](rings.md)
- [체](fields.md)

## 더 알아보기

### 환론적 성질

- [유일분해정역](unique-factorization-domains.md)
- [Noether 환](noetherian-rings.md)
- [Noether 정규화](noether-normalization.md)
- [Gröbner 기저](groebner-bases.md)
- [Hilbert 함수](hilbert-functions.md)

### 근과 체

- [체의 확대](field-extensions.md)
- [최소다항식](minimal-polynomial.md)
- [대수학의 기본정리](fundamental-theorem-of-algebra.md)
- [판별식](discriminant.md)
- [부분분수 분해](partial-fraction-decomposition.md)
- [Horner 법](horner-method.md)
- [종결식](resultant.md)
- [Schwartz–Zippel 보조정리](schwartz-zippel-lemma.md)
- [조합적 영점 정리](combinatorial-nullstellensatz.md)

### 기하와 조합

- [Laurent 다항식](laurent-polynomials.md)
- [대수다양체](algebraic-varieties.md)
- [대칭함수](symmetric-functions.md)
- [Vandermonde 행렬](vandermonde-matrices.md)
- [다항식 보간](polynomial-interpolation.md)

#ring_theory #algebra #field_theory
