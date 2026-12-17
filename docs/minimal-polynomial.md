# 최소다항식

# 개요

**최소다항식(minimal polynomial)** 은 선형사상 $T$ 를 소멸시키는 최고차 계수 $1$ 의 다항식 가운데 차수가 가장 작은 것이다. 대각 성분이 $2$, 오른쪽 위 성분이 $1$ 인 행렬 $A$ 는 고유벡터가 한 방향뿐이라 대각행렬로 바꿀 수 없어서, $A^{100}$ 을 고윳값의 거듭제곱으로 바로 계산할 수 없다. $A$ 의 최소다항식 $(x-2)^2$ 로 $x^{100}$ 을 나눈 나머지를 구하면 $A^{100}$ 이 $A$ 와 $I$ 의 일차결합으로 계산된다.

# 직관

다음 $A$ 의 $100$ 제곱을 구한다.

$$
A=\begin{pmatrix}2&1\cr 0&2\end{pmatrix}
$$

[행렬](matrices.md) 곱을 $99$ 번 하는 대신 [고윳값](eigenvalues.md)으로 간다. 특성다항식이 $(x-2)^2$ 이므로 고윳값은 $2$ 하나이고, $A-2I$ 의 핵은 $(1,0)$ 이 생성하는 한 방향뿐이다. 고유벡터로 기저를 만들 수 없으니 $A$ 를 대각행렬로 바꿀 수 없고, 거듭제곱을 성분마다 $2^{100}$ 으로 계산하는 길이 막힌다.

대각행렬을 못 만드니 $A$ 의 곱셈만으로 간다. $A^2$ 은 대각 성분이 $4$, 오른쪽 위 성분이 $4$ 이고 이것은 $4A-4I$ 와 같다. 곧 $A^2-4A+4I=0$ 이다. $A^2$ 이 $A$ 와 $I$ 의 조합이면 $A^3=A\cdot A^2$ 도 그렇고, 모든 거듭제곱이 $A$ 와 $I$ 의 조합이다.

$x^{100}$ 을 $x^2-4x+4$ 로 나눈 나머지를 $ax+b$ 라 하면 $A^{100}=aA+bI$ 다. 나머지를 구하려면 $x^{100}=q(x)(x-2)^2+ax+b$ 에 $x=2$ 를 넣어 $2^{100}=2a+b$ 를 얻고, 양변을 미분한 다음 식에 $x=2$ 를 넣어 $a=100\cdot 2^{99}$ 를 얻는다.

$$
100x^{99}=q'(x)(x-2)^2+2q(x)(x-2)+a
$$

그러면 $b=2^{100}-200\cdot 2^{99}=-99\cdot 2^{100}$ 이고, $A^{100}$ 은 다음 행렬이다.

$$
A^{100}=100\cdot 2^{99}A-99\cdot 2^{100}I
=\begin{pmatrix}2^{100}&100\cdot 2^{99}\cr 0&2^{100}\end{pmatrix}
$$

$99$ 번의 행렬 곱이 나눗셈 한 번으로 끝났다. 계산을 줄인 것은 $A$ 를 소멸시키는 다항식 $x^2-4x+4$ 이고, 그중 차수가 가장 작은 것을 최소다항식이라 한다.

# 정의

$V$ 를 체 $k$ 위의 유한차원 [벡터 공간](vector-spaces.md), $T$ 를 $V$ 에서 $V$ 로 가는 [선형사상](linear-maps.md)이라 하자. $T$ 의 **소멸자 아이디얼(annihilator ideal)** 은 $T$ 를 소멸시키는 [다항식](polynomial-rings.md) 전체, 곧 다음 집합이다.

$$
I_T=\lbrace p\in k\lbrack x\rbrack : p(T)=0\rbrace
$$

직관 절의 $A$ 에서 $x^2-4x+4$ 와 그 배수 $(x+1)(x^2-4x+4)$ 는 $I_A$ 에 속한다. 다음 행렬이 $0$ 이 아니므로 $x-2$ 는 $I_A$ 에 속하지 않는다.

$$
A-2I=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}
$$

$T$ 의 **최소다항식(minimal polynomial)** $m_T$ 는 $I_T$ 의 $0$ 아닌 원소 가운데 차수가 가장 작고 최고차 계수가 $1$ 인 다항식이다. $I_A$ 에 일차식이 없으므로 $m_A=(x-2)^2$ 이다. $2I$ 는 $2I-2I=0$ 이므로 $m_{2I}=x-2$ 이고, 특성다항식은 $A$ 와 같은 $(x-2)^2$ 이다.

행렬 $A\in M_n(k)$ 의 최소다항식은 $A$ 가 정하는 선형사상의 최소다항식이고 $m_A$ 로 쓴다.

# 성질

## 소멸자 아이디얼의 생성원

$I_T$ 는 $k\lbrack x\rbrack$ 의 아이디얼이다. 합과 스칼라배에서 닫히고, $p(T)=0$ 이면 $(qp)(T)=q(T)p(T)=0$ 이다. 또 $I_T$ 는 $0$ 아닌 원소를 갖는다. $\dim V=n$ 이면 $\mathrm{End}(V)$ 의 차원이 $n^2$ 이므로 $I,T,\dots,T^{n^2}$ 이 선형종속이고, 그 관계식의 계수가 소멸 다항식을 준다.

$k\lbrack x\rbrack$ 은 주 아이디얼 정역(principal ideal domain, PID)이므로 $I_T$ 는 다항식 하나로 생성되고, 최고차 계수 $1$ 의 생성원은 최소다항식이다. 그래서 최소다항식은 유일하고 $T$ 를 소멸시키는 모든 다항식을 나눈다. 곧 다음 등식이 성립한다.

$$
I_T=(m_T)
$$

기저를 바꾸어도 $p(P^{-1}AP)=P^{-1}p(A)P$ 이므로 $m_A$ 는 달라지지 않는다.

## 나눗셈 판정

*정리.* $p\in k\lbrack x\rbrack$ 에 대해 $p(T)=0$ 인 것과 $m_T\mid p$ 인 것이 동치다.

앞 절에서 $m_T$ 가 $I_T$ 를 생성한다는 사실이 그대로 증명이 된다. 생성원임을 직접 보려면 나눗셈 정리로 $p=qm_T+r$ 로 쓰고 $T$ 를 대입한다. 여기서 $\deg r\lt\deg m_T$ 다. $r(T)=p(T)-q(T)m_T(T)=0$ 이므로 $r$ 이 $m_T$ 보다 차수가 낮은 소멸 다항식이고, 최소성에서 $r=0$ 이다. ∎

차수가 가장 작고 최고차 계수가 $1$ 인 소멸 다항식이 둘 있으면 서로를 나누므로 같다. 최소다항식의 유일성이 이것이다.

## 특성다항식과 맺는 관계

*정리.* $m_T$ 는 특성다항식 $\chi_T$ 를 나눈다. 따라서 $\chi_T(T)=0$ 이고 $\deg m_T\le n$ 이다[^2].

증명은 $x\cdot v=Tv$ 로 $V$ 에 $k\lbrack x\rbrack$ [가군](modules.md) 구조를 주는 데서 시작한다. 그러면 [PID 위의 유한생성 가군](finitely-generated-modules.md) 구조정리가 다음 불변인자 분해를 준다.

$$
\begin{gathered}
V\cong k\lbrack x\rbrack/(d_1)\oplus\cdots\oplus k\lbrack x\rbrack/(d_k) \cr
d_1\mid d_2\mid\cdots\mid d_k
\end{gathered}
$$

$p$ 가 $V$ 전체를 소멸시키는 것은 모든 $i$ 에서 $d_i\mid p$ 인 것이고, 나누어짐의 사슬 때문에 이는 $d_k\mid p$ 와 같다. 곧 $m_T=d_k$ 다. [유리 표준형](rational-canonical-form.md)에서 $\chi_T=d_1d_2\cdots d_k$ 이므로 $d_k$ 가 $\chi_T$ 를 나눈다. ∎

$\chi_T(T)=0$ 이 Cayley–Hamilton 정리다. $k=1$ 인 경우, 곧 $m_T=\chi_T$ 인 경우를 순환 사상이라 하고, 이때 $V$ 는 한 벡터와 그 상들로 생성된다.

## 근의 집합

*정리.* $m_T$ 와 $\chi_T$ 는 $k$ 의 확대체에서 같은 근을 갖는다. 곧 $m_T(\lambda)=0$ 인 것과 $\lambda$ 가 $T$ 의 고윳값인 것이 동치다.

증명은 두 방향으로 나뉜다. $m_T\mid\chi_T$ 이므로 $m_T$ 의 근은 $\chi_T$ 의 근이다. 반대로 $Tv=\lambda v$ 이고 $v\neq 0$ 이면 $T^jv=\lambda^jv$ 이므로 $0=m_T(T)v=m_T(\lambda)v$ 이고, $v\neq 0$ 에서 $m_T(\lambda)=0$ 이다. ∎

두 다항식은 근의 중복도에서 갈린다. $\chi_T$ 의 중복도가 대수적 중복도인 반면 $m_T$ 의 중복도는 그 고윳값에서 쌓인 사슬의 길이다.

## 대각화 판정

*정리.* $T$ 가 대각화 가능한 것과 $m_T$ 가 $k$ 안에서 서로 다른 일차식들의 곱인 것이 동치다[^1].

증명은 두 방향으로 나뉜다. 대각화되면 서로 다른 고윳값 $\lambda_1,\dots,\lambda_r$ 에 대해 $T-\lambda_iI$ 들을 모두 곱한 사상이 각 고유벡터를 $0$ 으로 보내므로, 그에 대응하는 다항식이 소멸 다항식이고 앞의 나눗셈 판정으로 $m_T$ 가 그것을 나눈다. 역으로 $m_T$ 가 서로 다른 일차식 $x-\lambda_i$ 들의 곱이면 [중국인의 나머지 정리](chinese-remainder-theorem.md)로 다음 동형이 성립한다.

$$
k\lbrack x\rbrack/(m_T)\cong\bigoplus k\lbrack x\rbrack/(x-\lambda_i)
$$

직합은 $i=1$ 부터 $r$ 까지 걸친다. $V$ 는 $k\lbrack x\rbrack/(m_T)$ 가군이므로 이 분해가 $V$ 를 고유공간 $\ker(T-\lambda_iI)$ 들의 직합으로 쪼개고, 고유공간의 기저를 모으면 대각화하는 기저다. ∎

$k$ 가 대수적으로 닫혀 있지 않으면 $m_T$ 가 일차식으로 분해되지 않아 대각화가 막힌다. $\mathbb Q$ 위에서 첫 행이 $(0,-1)$, 둘째 행이 $(1,0)$ 인 행렬의 최소다항식은 $x^2+1$ 이고 중복인수가 없지만 $\mathbb Q$ 에서 일차식의 곱이 아니다.

## 직합과 제한

$V=W_1\oplus W_2$ 가 $T$ 불변 분해이고 $T_i$ 가 $T$ 를 $W_i$ 로 제한한 것이면 다음 등식이 성립한다.

$$
m_T=\mathrm{lcm}(m_{T_1},m_{T_2})
$$

$p(T)=0$ 인 것이 두 제한을 모두 소멸시키는 것과 같기 때문이다. $T$ 불변 부분공간 $W$ 에 대해 $m_{T\vert W}$ 는 항상 $m_T$ 를 나눈다.

## 멱영 판정

$T$ 가 멱영인 것과 $m_T=x^e$ 인 것이 동치이고, 이때 $e$ 는 $T^e=0$ 인 가장 작은 지수다. 특성다항식이 $x^n$ 인 것으로도 멱영을 판정할 수 있으나 $e$ 는 읽히지 않는다.

## 유사 판정의 한계

$m_T$ 와 $\chi_T$ 를 함께 알아도 유사류는 결정되지 않는다. $n=4$ 에서 $J_2(0)\oplus J_2(0)$ 과 $J_2(0)\oplus J_1(0)\oplus J_1(0)$ 은 최소다항식이 둘 다 $x^2$ 이고 특성다항식이 둘 다 $x^4$ 이지만 유사하지 않다. 불변인자 전체 또는 [Jordan 표준형](jordan-canonical-form.md)의 블록 목록이 있어야 분류가 끝난다.

# 활용

- Jordan 표준형에서 $m_T$ 는 고윳값 $\lambda$ 마다 $(x-\lambda)^{e_\lambda}$ 를 모두 곱한 다항식이고, $e_\lambda$ 는 고윳값 $\lambda$ 의 블록 가운데 최대 크기다. 모든 $e_\lambda=1$ 인 것이 위의 대각화 판정이다.
- 유리 표준형에서 $m_T$ 는 마지막 불변인자 $d_k$ 다. 동반행렬 하나로 된 유리 표준형은 $m_T=\chi_T$ 인 경우다.
- $\deg m_T=d$ 이면 $T$ 의 임의의 다항식이 $I,T,\dots,T^{d-1}$ 의 선형결합이다. $T$ 가 가역이면 $m_T$ 의 상수항이 $0$ 이 아니므로 $m_T(T)=0$ 을 $T$ 로 묶어 $T^{-1}$ 을 이 조합으로 적을 수 있다.
- [Krylov 부분공간 방법](krylov-subspace-methods.md)은 초기 잔차 $r_0$ 에 대한 $A$ 의 최소다항식 차수만큼 반복하면 정확한 해에 이른다. 그 차수는 $\deg m_A$ 를 넘지 않는다.
- [체의 확대](field-extensions.md) $k(\alpha)/k$ 에서 $\alpha$ 를 곱하는 사상 $\mu_\alpha$ 는 $k(\alpha)$ 의 선형사상이고, $\mu_\alpha$ 의 최소다항식이 대수적 원소 $\alpha$ 의 최소다항식이다. $k(\alpha)$ 가 정역이므로 이 다항식은 기약이고, 그 차수가 확대의 차수다.
- [군의 표현](group-representations.md)에서 위수 $g$ 인 원소의 표현 행렬은 $x^g-1$ 로 소멸되므로 최소다항식이 $x^g-1$ 을 나눈다. 표수가 $g$ 를 나누지 않는 체에서 $x^g-1$ 은 중복인수가 없고, 따라서 그 행렬이 대각화된다.

[^1]: K. Hoffman, R. Kunze, *Linear Algebra*, 2nd ed., Chapter 6 (Elementary Canonical Forms) — 소멸자 아이디얼, 최소다항식의 유일성, 대각화 판정. https://www.cin.ufpe.br/~jrsl/Books/Linear%20Algebra%20-%20Hoffman%20%26%20Kunze%20.pdf

[^2]: D. S. Dummit, R. M. Foote, *Abstract Algebra*, 3rd ed., Section 12.2 (The Rational Canonical Form) — 불변인자와 최소다항식의 일치, Cayley–Hamilton 정리.

# 연관 문서

## 선수지식

- [다항식환](polynomial-rings.md)
- [고윳값](eigenvalues.md)

## 더 알아보기

- [Jordan 표준형](jordan-canonical-form.md)
- [Wiedemann 알고리즘](wiedemann-algorithm.md)
- [가제어성](controllability.md)

#linear_algebra #algebra #ring_theory
