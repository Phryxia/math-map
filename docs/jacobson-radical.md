# Jacobson 근기

# 개요

**Jacobson 근기(Jacobson radical)** 는 환에서 모든 단순가군에 $0$ 으로 작용하는 원소들의 모임이다. 실수 계수 위삼각 $2\times 2$ 행렬들의 환은 평면의 $x$ 축을 보존하지만, $x$ 축과 함께 평면을 나누며 보존되는 직선이 없어서 반단순환이 아니다. 오른쪽 위 성분만 남긴 행렬들이 이 어긋남을 만든다.

그 행렬들이 Jacobson 근기이고, 근기로 나눈 몫은 실수 둘의 곱이 되어 반단순환이다. [Artin 환](artinian-rings.md)에서는 근기가 $0$ 인 것과 반단순환인 것이 같다.

# 직관

대각 성분이 $a$, $d$ 이고 오른쪽 위 성분이 $b$ 인 실수 위삼각 행렬들의 환 $T$ 가 평면 $\mathbb R^2$ 에 곱셈으로 작용한다.

$$
\begin{pmatrix}a&b\cr 0&d\end{pmatrix}\begin{pmatrix}x\cr y\end{pmatrix}=\begin{pmatrix}ax+by\cr dy\end{pmatrix}
$$

$x$ 축 $L$ 은 $y=0$ 이 유지되므로 보존된다. $L$ 이 아닌 직선은 어떤 실수 $c$ 에 대해 $(c,1)$ 로 생성되는데, $a=d=0$, $b=1$ 인 행렬 $N$ 이 $(c,1)$ 을 $(1,0)$ 으로 보내므로 보존되지 않는다. 그래서 $L$ 을 보충하는 보존 직선이 없고, $T$ 는 [반단순환](semisimple-rings.md)이 아니다.

막힌 원인은 $N$ 이다. $N$ 은 $L$ 에 $0$ 으로 작용하고, 몫 $\mathbb R^2/L$ 에도 $0$ 으로 작용한다. 두 1차원 가군 $L$ 과 $\mathbb R^2/L$ 은 행렬이 각각 $a$ 와 $d$ 를 곱하는 가군이다.

$b$ 성분은 이 두 가군 어디에도 보이지 않으므로 $b$ 를 버린다. $b$ 만 남긴 행렬들 $J$ 로 나누면 $T/J$ 는 짝 $(a,d)$ 의 환 $\mathbb R\times\mathbb R$ 이고, 이것은 반단순환이다. 이 $J$ 가 $T$ 의 Jacobson 근기다.

# 정의

## Jacobson 근기

단위원을 가진 환 $R$ 의 **Jacobson 근기** $J(R)$ 은 모든 극대 왼쪽 아이디얼의 교집합이다.

$$
J(R)=\bigcap_{\mathfrak m\text{ 극대 왼쪽 아이디얼}}\mathfrak m
$$

$R$ 이 가환이면 극대 아이디얼의 교집합이고, [Nakayama 보조정리](nakayama-lemma.md)의 $\mathrm{rad}(R)$ 과 같다.

직관 절의 $T$ 에서 극대 왼쪽 아이디얼은 $a=0$ 인 행렬들과 $d=0$ 인 행렬들 둘이고, 교집합은 $a=d=0$ 인 행렬들, 곧 $J$ 다.

## 근기가 0 인 환

$J(R)=0$ 이면 $R$ 을 **Jacobson 반단순(Jacobson semisimple)** 이라 한다. 반단순환은 Jacobson 반단순이고, 정수환 $\mathbb Z$ 도 Jacobson 반단순이다. 모든 소수로 나뉘는 정수는 $0$ 뿐이기 때문이다.

# 성질

## 단순가군의 소멸자

$J(R)$ 은 모든 단순 왼쪽 가군에 $0$ 으로 작용하는 원소들의 집합이다.

단순가군 $S$ 의 $0$ 이 아닌 원소 $s$ 에 대해 $r\mapsto rs$ 는 전사이고 핵은 극대 왼쪽 아이디얼이다. 거꾸로 극대 왼쪽 아이디얼 $\mathfrak m$ 에 대해 $R/\mathfrak m$ 이 단순가군이다. 그래서 단순가군의 원소의 소멸자들과 극대 왼쪽 아이디얼들이 같은 집합족이다. 직관 절에서 $N$ 이 $L$ 과 $\mathbb R^2/L$ 에 $0$ 으로 작용한 것이 이 성질이다.

## 가역성 판정

$r\in J(R)$ 인 것과 모든 $s\in R$ 에 대해 $1-sr$ 이 왼쪽 역원을 갖는 것이 동치다. 이로부터 $J(R)$ 은 양쪽 아이디얼이고, 오른쪽 아이디얼로 정의해도 같은 집합이 나온다.

$1-sr$ 이 왼쪽 역원을 갖지 않으면 $R(1-sr)$ 이 어떤 극대 왼쪽 아이디얼 $\mathfrak m$ 에 들고, $r\in\mathfrak m$ 이면 $1\in\mathfrak m$ 이 되어 모순이다. 직관 절에서 $sN$ 은 오른쪽 위 성분만 있어 $(sN)^2=0$ 이므로 $1-sN$ 의 역원이 $1+sN$ 이다.

## 멱영 아이디얼

모든 원소가 멱영인 왼쪽 아이디얼 $I$ 는 $J(R)$ 에 들어간다. $r\in I$ 와 $s\in R$ 에 대해 $sr\in I$ 이므로 $(sr)^n=0$ 인 $n$ 이 있고, 그러면 $1-sr$ 의 역원은 $sr$ 의 거듭제곱을 $n-1$ 제곱까지 더한 것이다. 직관 절의 $J$ 는 $J^2=0$ 을 만족한다.

$R$ 이 왼쪽 Artin 환(left Artinian ring), 곧 왼쪽 아이디얼의 내림사슬이 유한 번 안에 멈추는 환이면 $J(R)$ 자신이 멱영이다. 내림사슬 $J\supseteq J^2\supseteq\cdots$ 이 $J^n=J^{n+1}$ 에서 멈추고, $J^n\ne 0$ 이면 Nakayama 보조정리의 논법으로 모순이 나온다.

## 반단순성 판정

$R$ 이 반단순환인 것과 $R$ 이 왼쪽 Artin 환이고 $J(R)=0$ 인 것이 동치다. 그리고 $R$ 이 왼쪽 Artin 환이면 $R/J(R)$ 은 반단순환이다.

정수환 $\mathbb Z$ 는 $J(\mathbb Z)=0$ 이지만 Artin 환이 아니고, 반단순환도 아니다. 직관 절의 $T$ 는 실수 위 유한차원이라 Artin 환이고, $T/J\cong\mathbb R\times\mathbb R$ 이 반단순이다.

# 활용

- Nakayama 보조정리. 유한생성 가군 $M$ 에서 $J(R)M=M$ 이면 $M=0$ 이다. 가환 국소환에서의 쓰임은 [Nakayama 보조정리](nakayama-lemma.md)가 다룬다.
- 모듈러 표현. $G$ 가 위수 $p$ 의 거듭제곱인 군이고 $k$ 의 표수가 $p$ 이면 [군환](group-rings.md) $k\lbrack G\rbrack$ 의 Jacobson 근기는 첨가 아이디얼이고, 단순가군은 자명한 표현 하나뿐이다.
- 유한차원 대수. 체 위의 유한차원 대수는 Artin 환이므로 단순가군이 $A/J(A)$ 의 단순가군과 같고, Wedderburn–Artin 정리로 분류된다.

# 연관 문서

## 선수지식

- [반단순환](semisimple-rings.md)
- [Nakayama 보조정리](nakayama-lemma.md)

## 더 알아보기

- [Artin 환](artinian-rings.md)

#ring_theory #algebra
