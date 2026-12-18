# Dedekind 정역

# 개요

**Dedekind 정역(Dedekind domain)** 은 Noether 이고 정수적으로 닫혀 있으며 0 이 아닌 [소 아이디얼](prime-ideals.md)이 모두 극대인 정역이다. $a+b\sqrt{-5}$ 꼴의 수에서는 $6=2\cdot 3=(1+\sqrt{-5})(1-\sqrt{-5})$ 처럼 소인수분해가 두 가지로 갈린다. Dedekind 정역에서는 분해의 대상을 수에서 [아이디얼](ideals-quotient-rings.md)로 바꾸면 분해가 다시 하나로 정해진다.

# 직관

$\mathbb Z$ 에서 성립하는 소인수분해의 유일성은 정수를 조금만 넓혀도 깨진다. $\mathbb Z[\sqrt{-5}]$ 가 [유일분해정역](unique-factorization-domains.md)이 아니라는 것이 그 예다.

유일분해는 기약원이 소원이 아닐 때 깨진다. $\mathbb Z[\sqrt{-5}]$ 에서 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 로 두 가지 분해가 나오고, $2$ 는 기약이면서 $(1+\sqrt{-5})(1-\sqrt{-5})$ 를 나누되 두 인수 어느 쪽도 나누지 않는다. $2$ 의 절반에 해당하는 원소가 환 안에 없다.

없는 원소를 아이디얼이 대신한다. $\mathfrak p=(2,1+\sqrt{-5})$ 를 잡으면 $\mathfrak p^2=(2)$ 이고 $(1+\sqrt{-5})=\mathfrak p\mathfrak q$, $(1-\sqrt{-5})=\mathfrak p\bar{\mathfrak q}$ 로 쪼개지므로, 두 분해가 같은 소 아이디얼들의 곱 $\mathfrak p^2\mathfrak q\bar{\mathfrak q}$ 로 합쳐진다. Dedekind 가 이런 아이디얼을 이상적인 수라 부른 데서 아이디얼이라는 이름이 나왔다.

# 정의

## Dedekind 정역

정역 $R$ 이 다음 세 조건을 만족하면 **Dedekind 정역(Dedekind domain)** 이다.

- Noether: 모든 아이디얼이 유한생성이다.
- 정수적으로 닫힘: 분수체 $K$ 의 원소가 $R$ 계수 일계수 다항식의 근이면 그 원소가 $R$ 에 있다.
- 차원 1: 0 이 아닌 모든 소 아이디얼이 극대다.

체는 정의상 제외하거나 자명한 경우로 포함한다(문헌마다 다르다).

$\mathbb Z$ 와 직관 절의 $\mathbb Z\lbrack\sqrt{-5}\rbrack$ 는 Dedekind 정역이다. $\mathbb Z\lbrack\sqrt{-3}\rbrack$ 은 분수체의 원소 $(1+\sqrt{-3})/2$ 가 일계수 다항식 $x^2-x+1$ 의 근인데 환에 없으므로 정수적으로 닫혀 있지 않다.

## 이산부값환

극대 아이디얼이 하나뿐인 Dedekind 정역이 [이산부값환](discrete-valuation-rings.md)(discrete valuation ring, DVR)이다. 분수체에 전사인 부값 $v:K^\times\to\mathbb Z$ 가 있어 $R=\lbrace x:v(x)\ge0\rbrace\cup\lbrace 0\rbrace$ 이고, 극대 아이디얼의 생성원 $\pi$ 를 **균등화원(uniformizer)** 이라 한다.

$\mathbb Z_{(p)}$, $p$ 진 정수환 $\mathbb Z_p$, 형식적 [멱급수](power-series.md)환 $k\lbrack\lbrack t\rbrack\rbrack$ 가 표준 예다.

## 분수 아이디얼

$K$ 의 $R$ 부분가군 $I$ 가운데 $dI\subseteq R$ 인 $d\in R\setminus\lbrace 0\rbrace$ 가 존재하는 것을 **분수 아이디얼(fractional ideal)** 이라 한다. 곱은 원소들의 곱이 생성하는 가군이다. $(1/2)\mathbb Z\subset\mathbb Q$ 는 $d=2$ 로 $\mathbb Z$ 의 분수 아이디얼이다.

$IJ=R$ 인 $J$ 가 있으면 $I$ 를 **가역(invertible)** 이라 하고, 그때 $J=\lbrace x\in K:xI\subseteq R\rbrace$ 로 유일하다. 직관 절의 $\mathfrak p=(2,1+\sqrt{-5})$ 는 $\mathfrak p^2=(2)$ 이므로 $J=(1/2)\mathfrak p$ 로 가역이다.

## 부값과 지수

Dedekind 정역의 0 이 아닌 각 소 아이디얼 $\mathfrak p$ 에 대해 [국소화](localization-rings.md) $R_{\mathfrak p}$ 가 DVR 이고 그 부값을 $v_{\mathfrak p}$ 로 쓴다. 0 이 아닌 분수 아이디얼 $I$ 에 대해 $v_{\mathfrak p}(I)$ 는 $IR_{\mathfrak p}=\mathfrak p^{k}R_{\mathfrak p}$ 인 $k$ 다. 직관 절의 $\mathfrak p$ 에서 $v_{\mathfrak p}((2))=2$ 이다.

# 성질

## 세 조건의 역할

세 조건은 각각 다른 실패를 막는다. Noether 성이 없으면 무한히 쪼개지는 아이디얼이 생겨 분해가 끝나지 않는다. 정수적으로 닫혀 있지 않으면 환에 정수적 원소가 빠져 있어 아이디얼이 소 아이디얼의 곱으로 쓰이지 않는다. 차원이 $1$ 이 아니면 $k[x,y]$ 의 $(x)\subset(x,y)$ 처럼 극대가 아닌 0 이 아닌 소 아이디얼이 생기고, 소 아이디얼의 곱으로 쓰는 분해가 하나로 정해지지 않는다.

## 동치인 특징들

정역 $R$ 에 대해 다음 네 조건은 서로 동치다.

- $R$ 이 Dedekind 정역이다.
- 0 이 아닌 모든 아이디얼이 소 아이디얼의 곱으로 유일하게 쓰인다.
- 0 이 아닌 모든 분수 아이디얼이 가역이다. 곧 분수 아이디얼 전체가 군을 이룬다.
- $R$ 이 Noether 이고, 0 이 아닌 모든 소 아이디얼 $\mathfrak p$ 에서 국소화 $R_{\mathfrak p}$ 가 DVR 이다.

Dedekind 정역에서는 0 이 아닌 아이디얼이 언제나 원소 두 개로 생성되고, 그 첫 원소는 아이디얼의 0 이 아닌 원소 가운데 아무거나 골라도 된다.

## 유일분해

0 이 아닌 아이디얼 $\mathfrak a$ 는 다음 곱으로 유일하게 분해된다.

$$
\mathfrak a=\prod\mathfrak p^{\thinspace v_{\mathfrak p}(\mathfrak a)}
$$

곱은 0 이 아닌 소 아이디얼 $\mathfrak p$ 에 걸치고, 유한 개의 $\mathfrak p$ 에서만 지수가 0 이 아니다. 분수 아이디얼에서는 지수가 음수일 수 있고, 분수 아이디얼군은 소 아이디얼을 기저로 하는 자유 아벨군 $\bigoplus_{\mathfrak p}\mathbb Z$ 와 동형이다.

포함관계와 나눗셈이 일치한다. $\mathfrak a\subseteq\mathfrak b\iff\mathfrak b\mid\mathfrak a$ 이고, 이 사실을 "포함하는 쪽이 나누는 쪽"이라는 표어로 줄여 말한다.

## 류군

분수 아이디얼군을 $I(R)$, 주 분수 아이디얼이 이루는 부분군을 $P(R)$ 로 쓴다. 류군은 다음 몫군이다.

$$
\mathrm{Cl}(R)=I(R)/P(R)
$$

Dedekind 정역 $R$ 에서 $\mathrm{Cl}(R)=1$ 이라는 조건, $R$ 이 주 아이디얼 정역이라는 조건, $R$ 이 유일분해 정역이라는 조건은 서로 동치다. 일반 Noether 정역에서 주 아이디얼 정역은 유일분해 정역보다 강한 조건이지만 Dedekind 정역에서는 두 개념이 일치한다.

$R$ 이 [대수적 수체](algebraic-number-fields.md)의 정수환이면 류군이 유한하다. 일반 Dedekind 정역에서는 그렇지 않고, Claborn 의 정리에 따르면 임의의 아벨군이 어떤 Dedekind 정역의 류군이 된다.

## 예와 비예

Dedekind 정역인 것.

- $\mathbb Z$ 와 체 위의 [다항식환](polynomial-rings.md) $k[t]$ 를 비롯한 모든 주 아이디얼 정역.
- 수체의 정수환 $\mathcal O_K$.
- 체 위의 비특이 아핀 곡선의 좌표환.

아닌 것.

- $\mathbb Z[\sqrt{-3}]$ 은 정수적으로 닫혀 있지 않다. 폐포 $\mathbb Z\lbrack(1+\sqrt{-3})/2\rbrack$ 는 Dedekind 다.
- $k[x,y]$ 는 차원이 2 다. 유일분해 정역이지만 Dedekind 는 아니다.
- $k[x,y]/(y^2-x^3)$ 은 첨점이 있는 곡선이라 특이점에서 정수적으로 닫히지 않는다. 정수적 폐포를 취하는 것이 기하적으로 특이점 해소다.

정수적으로 닫혀 있다는 조건이 곡선이 매끄럽다는 조건에, 아이디얼의 유일분해가 점마다 소멸 차수를 읽는 것에 대응한다.

# 활용

- 수체의 정수환이 Dedekind 정역이라는 정리에서 소수 $p$ 의 분해 $p\mathcal O_K=\mathfrak p_1^{e_1}\cdots\mathfrak p_g^{e_g}$, 등식 $e_1f_1+\cdots+e_gf_g=n$, 분기 소수가 판별식을 나누는 유한 개뿐이라는 사실이 나온다. $\mathbb Z[x]/(f)$ 는 정수적으로 닫혀 있지 않은 경우가 흔해 정수적 폐포 계산이 첫 단계이고, Round 2 나 Pohst–Zassenhaus 알고리즘이 그 일을 한다. 판별식의 제곱인수를 찾는 것이 병목이다.
- 비특이 아핀 곡선의 좌표환이 Dedekind 정역이고 소 아이디얼이 곡선의 점에 대응한다. 부값 $v_{\mathfrak p}(f)$ 는 $f$ 가 점 $\mathfrak p$ 에서 갖는 소멸 차수이고 아이디얼의 유일분해가 인자의 분해에 대응한다. 이때 류군은 [Picard 군](picard-group.md)이며 [타원곡선](elliptic-curves.md)의 군 구조가 그 예다.
- Dedekind 정역 위의 유한생성 가군은 비틀림 부분과 사영 부분의 직합으로 갈리고, 계수 $n$ 인 사영 가군은 $R^{n-1}\oplus I$ 꼴이다. 두 사영 가군이 동형일 필요충분조건은 계수와 아이디얼류가 같다는 것이다. [주 아이디얼 정역 위의 가군 구조 정리](finitely-generated-modules.md)가 류수 1 인 특수한 경우다.
- 아이디얼과 가군의 성질을 모든 국소화에서 확인하는 성질로 환원한다. 같은 사고가 층과 스킴으로 일반화되어 [정칙 국소환](regular-local-rings.md)이 매끄러운 점에, 차원 1 인 경우가 곡선에 대응한다.

# 연관 문서

## 선수지식

- [유일분해정역](unique-factorization-domains.md)
- [이산부값환](discrete-valuation-rings.md)
- [정수론 개관](number-theory-overview.md)

## 더 알아보기

- [대수적 수체](algebraic-number-fields.md)

#ring_theory #algebra #number_theory
